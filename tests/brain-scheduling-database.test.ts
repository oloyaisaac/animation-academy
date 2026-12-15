import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { lessons } from "../src/lib/curriculum";
import {
  buildBrainSession,
  validateBrain,
  type BrainState,
} from "../src/lib/brain";
import { rateBrainQuestion, brainSchedule } from "../src/lib/brain-scheduling";

test("Postgres scheduling guard preserves legacy scores and validates item receipts, preferences, immutable retries and due calculations", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create schema auth; create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
      create role anon; create role authenticated;
      create table profiles(id uuid primary key); create table learners(id uuid primary key,guardian_id uuid references profiles(id),track text,progress jsonb not null default '{}');
      create table lessons(id text primary key); create table studio_records(id uuid primary key,owner_id uuid,kind text,document jsonb);
      insert into profiles values ('11111111-1111-4111-8111-111111111111');
      insert into learners values ('22222222-2222-4222-8222-222222222222','11111111-1111-4111-8111-111111111111','adult','{"completed":["day-1"]}'); insert into lessons values('day-1');`);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140011_learning_workflows.sql",
        "utf8",
      ),
    );
    const time = new Date("2026-12-14T10:00:00Z");
    const legacy = buildBrainSession(
      "Mixed",
      [lessons[0]],
      { completed: [lessons[0].id] },
      time,
    )!;
    for (const q of legacy.questions) {
      delete q.itemKey;
      delete q.ageBand;
      delete q.difficulty;
      delete q.selectionReason;
    }
    legacy.questions[0].response = "Previous learner work";
    legacy.questions[0].rating = 1;
    const write = (brain: BrainState) =>
      db.query(
        "update learners set progress=jsonb_set(progress,'{brain}',$1)",
        [JSON.stringify(brain)],
      );
    await write({ version: 1, sessions: [legacy] });
    const old = await db.query("select progress from learners");
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140013_brain_item_scheduling.sql",
        "utf8",
      ),
    );
    assert.deepEqual(await db.query("select progress from learners"), old);
    const b: BrainState = {
      version: 1,
      sessions: [legacy],
      preferences: { ageBand: "child", difficulty: 2 },
    };
    const session = buildBrainSession(
      "Vocabulary",
      [lessons[0]],
      { completed: [lessons[0].id], brain: b },
      time,
    )!;
    b.sessions.push(session);
    await write(b);
    session.questions[0].response = "My saved original definition and example.";
    const rated = rateBrainQuestion(
      b,
      session.id,
      session.questions[0].id,
      1,
      time,
    );
    await write(rated);
    const saved = await db.query<{ progress: { brain: BrainState } }>(
      "select progress from learners",
    );
    validateBrain(saved.rows[0].progress.brain);
    assert.equal(
      brainSchedule(saved.rows[0].progress.brain)[session.questions[0].itemKey!]
        .intervalMinutes,
      720,
    );
    const altered = structuredClone(rated);
    altered.repetitions![0].dueAt = time.toISOString();
    await assert.rejects(write(altered), /append-only|schedule must match/);
    const missing = structuredClone(rated);
    missing.repetitions = [];
    await assert.rejects(write(missing), /history/);
    const invalid = structuredClone(rated);
    invalid.preferences!.difficulty = 6;
    await assert.rejects(write(invalid), /difficulty/);
    const forgery = structuredClone(b);
    forgery.sessions.at(-1)!.questions[0].rating = 1;
    // Saved receipt cannot be removed by rewriting an already rated question.
    await assert.rejects(write(forgery), /history|receipt/);
    const continued = structuredClone(rated);
    for (let i = 1; i < 10; i++) {
      const q = continued.sessions.at(-1)!.questions[i];
      q.response = "Another actual saved answer before rating.";
    }
    let final = continued;
    for (let i = 1; i < 10; i++)
      final = rateBrainQuestion(
        final,
        session.id,
        session.questions[i].id,
        1,
        time,
      );
    await write(final);
    validateBrain(final);
    assert.ok(Object.values(brainSchedule(final)).every((r) => r.streak === 1));
    const changed = {
      ...final,
      preferences: { ageBand: "teen" as const, difficulty: 4 },
    };
    await write(changed);
    assert.deepEqual(changed.sessions[0], legacy);
  } finally {
    await db.close();
  }
});
