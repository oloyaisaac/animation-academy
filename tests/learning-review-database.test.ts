import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

test("Postgres trigger enforces rubric, evidence, append-only history and learner isolation for direct writes", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create table public.learners(id uuid primary key,guardian_id uuid,track text,progress jsonb not null default '{}');
 create table public.studio_records(id uuid primary key,owner_id uuid,kind text,document jsonb);
 create table public.lessons(id text primary key,published boolean,content jsonb,title text);
 create table public.learning_stages(id integer primary key);
 create role anon; create role authenticated; grant usage on schema public to authenticated; grant select,insert,update,delete on all tables in schema public to authenticated;
 insert into public.learning_stages values(1);
 insert into public.lessons values('day-1',true,'{"day":1,"criteria":["Show clear spacing"]}','Frames');`);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140006_household_reviews.sql",
        "utf8",
      ),
    );
    const owner = "11111111-1111-4111-8111-111111111111";
    const id = "22222222-2222-4222-8222-222222222222";
    const doc = {
      id,
      kind: "workspace",
      title: "Flipbook",
      owner: "adult",
      status: "Submitted",
      version: 1,
      lessonId: "day-1",
    };
    await db.query("insert into public.studio_records values ($1,$2,$3,$4)", [
      id,
      owner,
      "workspace",
      JSON.stringify(doc),
    ]);
    await db.query(
      "insert into public.learners(id,guardian_id,track) values($1,$2,$3)",
      [id, owner, "adult"],
    );
    const review = {
      id: "review-1",
      target: "lesson:day-1",
      learner: "adult",
      recordId: id,
      recordVersion: 1,
      recordTitle: "Flipbook",
      reviewer: "Household partner",
      criteria: [
        {
          text: "Show clear spacing",
          passed: true,
          observation: "The gaps increase on the second half.",
        },
      ],
      outcome: "Passed",
      feedback: "Readable acceleration",
      nextAction: "Try a heavier ball",
      created: "2026-12-14T12:00:00Z",
      basis: "household-review",
    };
    const write = async (reviews: unknown[]) =>
      db.query("update public.learners set progress=$1 where id=$2", [
        JSON.stringify({ completed: [], evidenceReviews: reviews }),
        id,
      ]);
    await db.exec("set role authenticated");
    for (const patch of [
      { criteria: [] },
      {
        criteria: [{ text: "Wrong rubric", passed: true, observation: "Seen" }],
      },
      { learner: "young" },
      { recordVersion: 2 },
      {
        criteria: [
          {
            text: "Show clear spacing",
            passed: false,
            observation: "Even gaps",
          },
        ],
      },
      { reviewer: "" },
      { basis: "independent-certification" },
    ])
      await assert.rejects(write([{ ...review, ...patch }]));
    await write([review]);
    await assert.rejects(write([]), /append-only/);
    await assert.rejects(
      write([{ ...review, feedback: "Rewritten" }]),
      /append-only/,
    );
    await assert.rejects(
      db.query("delete from public.learners where id=$1", [id]),
      /cannot be deleted/,
    );
    await db.query("update public.studio_records set document=$1 where id=$2", [
      JSON.stringify({ ...doc, status: "Draft", version: 2 }),
      id,
    ]);
    // Old reviews remain readable and stable even when current work is revised.
    await write([review]);
    await assert.rejects(
      write([review, { ...review, id: "review-2", recordVersion: 2 }]),
      /submitted/,
    );
    await db.query("update public.studio_records set document=$1 where id=$2", [
      JSON.stringify({
        ...doc,
        status: "Submitted",
        version: 2,
        owner: "shared",
      }),
      id,
    ]);
    await write([review, { ...review, id: "review-2", recordVersion: 2 }]);
    const result = await db.query<{ progress: { evidenceReviews: unknown[] } }>(
      "select progress from public.learners where id=$1",
      [id],
    );
    assert.equal(result.rows[0].progress.evidenceReviews.length, 2);
  } finally {
    await db.close();
  }
});
