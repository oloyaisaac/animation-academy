import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { lessons } from "../src/lib/curriculum";
import type { Catalog } from "../src/lib/curriculum/catalog";
import {
  createDailyAttempt,
  dailyQuestions,
  validateDailyLearning,
  validateDailyTransition,
} from "../src/lib/daily-learning";

test("all 30 stable bundled and hosted-v4 lessons produce exactly five distinct source-grounded questions", () => {
  const hosted = JSON.parse(
    readFileSync("content/curriculum-v4.json", "utf8"),
  ) as Catalog;
  for (const course of [lessons, hosted.lessons]) {
    assert.equal(course.length, 30);
    for (const lesson of course) {
      const questions = dailyQuestions(lesson);
      assert.equal(questions.length, 5);
      assert.equal(new Set(questions.map((q) => q.id)).size, 5);
      assert.equal(new Set(questions.map((q) => q.kind)).size, 5);
      assert.equal(questions[0].prompt, lesson.question);
      assert.ok(questions[0].model.includes(lesson.answer));
      assert.ok(questions[1].model.includes(lesson.terms[0].definition));
      assert.ok(
        questions.every(
          (q) => q.criteria.length === 2 && !q.model.includes("undefined"),
        ),
      );
    }
  }
});
test("daily practice rejects empty answers and malformed/imported history; revisions preserve earlier attempts", () => {
  const q = dailyQuestions(lessons[0])[0];
  assert.throws(() => createDailyAttempt(q, lessons[0].id, " "));
  assert.throws(() => createDailyAttempt(q, lessons[0].id, "a".repeat(5001)));
  const a = createDailyAttempt(
    q,
    lessons[0].id,
    "Two seconds, since 24 divided by 12 equals 2.",
  );
  const first = { version: 1 as const, attempts: [a] };
  const second = {
    version: 1 as const,
    attempts: [
      a,
      createDailyAttempt(
        q,
        lessons[0].id,
        "Revised explanation with playback evidence.",
      ),
    ],
  };
  validateDailyLearning(undefined);
  validateDailyLearning(first);
  validateDailyTransition(first, second);
  assert.throws(() => validateDailyLearning({ ...first, attempts: [a, a] }));
  assert.throws(() =>
    validateDailyLearning({
      ...first,
      attempts: [{ ...a, basis: "mastered" }],
    }),
  );
  assert.throws(() => validateDailyTransition(first, undefined));
  assert.throws(() =>
    validateDailyTransition(first, {
      ...first,
      attempts: [{ ...a, response: "replacement" }],
    }),
  );
  assert.equal("score" in a, false);
  assert.equal("completed" in a, false);
});
test("additive Postgres guard preserves legacy records, validates new attempts and blocks direct history/identity rewrites", async () => {
  const db = new PGlite();
  try {
    await db.exec(`create table public.learners(id text primary key, guardian_id text, track text, progress jsonb not null default '{}');
      create table public.lessons(id text primary key);
      insert into public.lessons values ('day-1');
      insert into public.learners values ('learner','owner','adult','{"completed":["day-1"],"answers":{"day-1":"2"}}');`);
    const before = await db.query("select progress from learners");
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140010_daily_knowledge.sql",
        "utf8",
      ),
    );
    assert.deepEqual(await db.query("select progress from learners"), before);
    const a = createDailyAttempt(
      dailyQuestions(lessons[0])[0],
      "day-1",
      "Two seconds.",
    );
    const write = (attempts: unknown[]) =>
      db.query(
        "update learners set progress=jsonb_set(progress,'{dailyLearning}',$1)",
        [JSON.stringify({ version: 1, attempts })],
      );
    await write([a]);
    await assert.rejects(write([]), /append-only/);
    await assert.rejects(
      write([{ ...a, response: "replacement" }]),
      /append-only/,
    );
    await assert.rejects(write([a, a]), /Duplicate/);
    await assert.rejects(
      write([a, { ...a, id: "new", lessonId: "invented" }]),
      /Unknown/,
    );
    await assert.rejects(
      write([a, { ...a, id: "new", response: "" }]),
      /Invalid/,
    );
    await assert.rejects(
      db.exec("update learners set guardian_id='other'"),
      /identity/,
    );
    await assert.rejects(db.exec("delete from learners"), /cannot be deleted/);
    await write([
      a,
      { ...a, id: "revision", response: "I corrected the explanation." },
    ]);
    const result = await db.query<{
      progress: { completed: string[]; dailyLearning: { attempts: unknown[] } };
    }>("select progress from learners");
    assert.deepEqual(result.rows[0].progress.completed, ["day-1"]);
    assert.equal(result.rows[0].progress.dailyLearning.attempts.length, 2);
  } finally {
    await db.close();
  }
});
