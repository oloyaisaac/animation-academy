import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { lessons } from "../src/lib/curriculum";
import {
  exerciseBriefs,
  emptyLearningSystem,
  submitWork,
  reviewWork,
} from "../src/lib/learning-system";
import { saveRecord } from "../src/lib/studio";
const owner = "11111111-1111-4111-8111-111111111111",
  learner = "22222222-2222-4222-8222-222222222222",
  other = "33333333-3333-4333-8333-333333333333";
test("Postgres projection preserves old progress, references versioned evidence, guards append-only histories and enforces private RLS", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create schema auth; create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      create role anon; create role authenticated; grant usage on schema public,auth to authenticated;
      create table profiles(id uuid primary key); create table learners(id uuid primary key,guardian_id uuid references profiles(id),track text,progress jsonb not null default '{}');
      create table lessons(id text primary key); create table studio_records(id uuid primary key, owner_id uuid,kind text,document jsonb);
      insert into profiles values('${owner}'),('${other}'); insert into learners values('${learner}','${owner}','adult','{"completed":["day-1"]}'); insert into lessons values('day-1');`);
    const before = await db.query("select progress from learners");
    for (const name of [
      "202612140010_daily_knowledge.sql",
      "202612140011_learning_workflows.sql",
    ])
      await db.exec(readFileSync(`supabase/migrations/${name}`, "utf8"));
    assert.deepEqual(await db.query("select progress from learners"), before);
    const record = saveRecord(undefined, {
      kind: "workspace",
      title: "Original frame sample",
      owner: "adult",
      status: "Draft",
    });
    await db.query("insert into studio_records values($1,$2,'workspace',$3)", [
      record.id,
      owner,
      JSON.stringify(record),
    ]);
    const d = emptyLearningSystem();
    d.submissions.push(
      submitWork(
        exerciseBriefs(lessons[0])[0],
        "day-1",
        "I compared the original frame positions and marked the changing gaps.",
        record,
        2,
        "adult",
      ),
    );
    const write = (value: unknown) =>
      db.query(
        "update learners set progress=jsonb_set(progress,'{learningSystem}',$1) where id=$2",
        [JSON.stringify(value), learner],
      );
    await write(d);
    assert.equal(
      (await db.query("select * from learning_submissions")).rows.length,
      1,
    );
    await assert.rejects(write(emptyLearningSystem()), /append-only/);
    const bad = structuredClone(d);
    bad.submissions.push({
      ...d.submissions[0],
      id: crypto.randomUUID(),
      evidenceVersion: 999,
    });
    await assert.rejects(write(bad), /evidence version/);
    d.reviews.push(
      reviewWork(
        d.submissions[0],
        [0, 1, 2],
        [
          "No gap annotation visible",
          "Partial comparison recorded",
          "Output is inspectable",
        ],
        "Guardian",
      ),
    );
    await write(d);
    assert.equal(
      (await db.query("select * from learning_work_reviews")).rows.length,
      1,
    );
    const malformed = structuredClone(d);
    malformed.reviews.push({
      ...d.reviews[0],
      id: crypto.randomUUID(),
      ratings: [3, 2, 2],
    });
    await assert.rejects(write(malformed), /rubric observation/);
    await db.exec(
      `set role authenticated; select set_config('request.jwt.claim.sub','${other}',false)`,
    );
    assert.equal(
      (await db.query("select * from learning_submissions")).rows.length,
      0,
    );
    await assert.rejects(
      db.exec("delete from learning_submissions"),
      /permission denied/,
    );
    await db.exec(
      `select set_config('request.jwt.claim.sub','${owner}',false)`,
    );
    assert.equal(
      (await db.query("select * from learning_submissions")).rows.length,
      1,
    );
  } finally {
    await db.close();
  }
});
test("Postgres optional AI is disabled by default, quotas reserve atomically and private owners cannot alter limits or another owner's receipt", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create schema auth; create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      create role anon; create role authenticated; grant usage on schema public,auth to authenticated;
      create table profiles(id uuid primary key); insert into profiles values('${owner}'),('${other}');`);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140012_optional_assistant.sql",
        "utf8",
      ),
    );
    await db.exec(
      `select set_config('request.jwt.claim.sub','${owner}',false)`,
    );
    await assert.rejects(
      db.query("select reserve_assistant_request(100,'gemini','test-model')"),
      /disabled/,
    );
    await db.exec(
      `insert into assistant_settings(owner_id,enabled,daily_requests,monthly_requests,request_tokens,daily_tokens,monthly_tokens) values('${owner}',true,1,2,200,400,400); set role authenticated`,
    );
    const reservation = await db.query<{ id: string }>(
      "select reserve_assistant_request(100,'gemini','test-model') as id",
    );
    assert.ok(reservation.rows[0].id);
    await assert.rejects(
      db.query("select reserve_assistant_request(100,'gemini','test-model')"),
      /quota/,
    );
    await assert.rejects(
      db.exec("update assistant_settings set daily_requests=100"),
      /permission denied/,
    );
    await db.exec(
      `select set_config('request.jwt.claim.sub','${other}',false)`,
    );
    assert.equal(
      (await db.query("select * from assistant_requests")).rows.length,
      0,
    );
    await assert.rejects(
      db.query(
        "select finish_assistant_request($1,'gemini','test-model',false,10,5,null)",
        [reservation.rows[0].id],
      ),
      /Unknown/,
    );
    await db.exec(
      `select set_config('request.jwt.claim.sub','${owner}',false)`,
    );
    await db.query(
      "select finish_assistant_request($1,'gemini','test-model',false,10,5,null)",
      [reservation.rows[0].id],
    );
    const usage = await db.query<{ reserved_tokens: number }>(
      "select reserved_tokens from assistant_requests",
    );
    assert.equal(usage.rows[0].reserved_tokens, 200);
  } finally {
    await db.close();
  }
});
