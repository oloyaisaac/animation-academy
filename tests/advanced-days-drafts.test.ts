import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import type { Catalog } from "../src/lib/curriculum/catalog";
import { advancedDays, advancedDayLesson } from "../src/lib/advanced-days";
import {
  dailyQuestions,
  createDailyAttempt,
  validateDailyLearning,
} from "../src/lib/daily-learning";
import {
  exerciseBriefs,
  scenarioBrief,
  reflectionPrompts,
  difficultyLevels,
} from "../src/lib/learning-system";
import { validateFormDrafts } from "../src/lib/form-drafts";
import { bespokeDailyCases } from "../src/lib/bespoke-daily-cases";
const course = (
  JSON.parse(readFileSync("content/curriculum-v4.json", "utf8")) as Catalog
).lessons;
test("all 50 advanced studies retain parent IDs with five questions/exercises and scoped attempts", () => {
  const days = advancedDays(course);
  assert.equal(days.length, 50);
  for (const { parent, study } of days) {
    const day = advancedDayLesson(parent, study);
    assert.equal(day.id, parent.id);
    assert.equal(day.detailed, study.teach);
    assert.equal(dailyQuestions(day).length, 5);
    assert.equal(exerciseBriefs(day).length, 5);
    assert.equal(scenarioBrief(day).kind, "scenario");
    const a = createDailyAttempt(
      dailyQuestions(day)[0],
      day.id,
      "Original explanation with evidence.",
      study.id,
    );
    assert.equal(a.studyId, study.id);
    validateDailyLearning({ version: 1, attempts: [a] });
  }
  assert.equal(reflectionPrompts.length, 7);
  assert.equal(difficultyLevels.length, 5);
});
test("eight original cases have distinct faults, repairs, improved examples and valid study links", () => {
  const ids = new Set(advancedDays(course).map((d) => d.study.id));
  assert.equal(bespokeDailyCases.length, 8);
  for (const c of bespokeDailyCases) {
    assert.equal(c.repair.length, 3);
    assert.notEqual(c.evidence, c.improved);
    for (const id of c.studyIds) assert.ok(ids.has(id), id);
  }
});
test("draft JSON roundtrip preserves unrelated scoped inputs, rejects unsafe and oversized data", () => {
  const drafts = {
    "/study:a/response": "unfinished",
    "/study:b/response": "other",
    "/review/ratings": [0, 1, 2],
  };
  validateFormDrafts(drafts);
  assert.deepEqual(JSON.parse(JSON.stringify(drafts)), drafts);
  for (const bad of [
    [],
    { x: NaN },
    { x: new Date() },
    JSON.parse('{"__proto__":{}}'),
    { x: "a".repeat(250001) },
  ])
    assert.throws(() => validateFormDrafts(bad));
});
test("additive SQL draft/study guard preserves old progress and rejects invalid associations", async () => {
  const db = new PGlite();
  try {
    await db.exec(
      "create table learners(id text,progress jsonb);create table lessons(id text,content jsonb);insert into learners values('owner','{\"completed\":[\"day-1\"]}');",
    );
    const { parent, study } = advancedDays(course)[0];
    await db.query("insert into lessons values($1,$2)", [
      parent.id,
      JSON.stringify(parent),
    ]);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140014_advanced_days_and_drafts.sql",
        "utf8",
      ),
    );
    const before = await db.query("select progress from learners");
    assert.deepEqual((before.rows[0] as any).progress.completed, ["day-1"]);
    const write = (studyId: string) =>
      db.query("update learners set progress=$1", [
        JSON.stringify({
          completed: ["day-1"],
          formDrafts: { "/response": "unfinished" },
          dailyLearning: { attempts: [{ lessonId: parent.id, studyId }] },
        }),
      ]);
    await assert.rejects(write("not-real"), /Unknown advanced/);
    await write(study.id);
    await assert.rejects(
      db.exec(
        "update learners set progress=jsonb_set(progress,'{formDrafts}','[]')",
      ),
      /Invalid or oversized/,
    );
  } finally {
    await db.close();
  }
});

test("Brain uses only practiced study sources, retains parent FK and separates identical study fingerprints", async () => {
  const { buildBrainSession } = await import("../src/lib/brain");
  const { brainItemKey } = await import("../src/lib/brain-scheduling");
  const { parent, study } = advancedDays(course)[0];
  const attempt = createDailyAttempt(
    dailyQuestions(advancedDayLesson(parent, study))[0],
    parent.id,
    "Actual study explanation",
    study.id,
  );
  const history = {
    completed: [],
    dailyLearning: { version: 1 as const, attempts: [attempt] },
  };
  const session = buildBrainSession("Mixed", course, history)!;
  assert.equal(session.questions.length, 10);
  assert.ok(
    session.questions.every(
      (q) => q.lessonId === parent.id && q.studyId === study.id,
    ),
  );
  const q = session.questions[0];
  assert.notEqual(
    brainItemKey(q),
    brainItemKey({ ...q, studyId: "another-study" }),
  );
  assert.notEqual(brainItemKey(q), brainItemKey({ ...q, studyId: undefined }));
  assert.equal(
    buildBrainSession("Quick", course, { completed: [] }),
    undefined,
  );
  const legacy = buildBrainSession("Quick", course, {
    completed: [parent.id],
  })!;
  assert.ok(legacy.questions.every((q) => q.studyId === undefined));
});

test("restored malformed form fields cannot reach split/map/input consumers", async () => {
  const { draftMatches } = await import("../src/lib/form-drafts");
  for (const [bad, template] of [
    [null, ""],
    [{}, ""],
    [["text"], {}],
    [{ q: {} }, {}],
    [[{}], [""]],
    [[2], [false]],
    [{ files: "bad" }, { files: [{ reference: "" }] }],
  ])
    assert.equal(draftMatches(bad, template), false);
  assert.equal(draftMatches({ q: "unfinished" }, {}), true);
  assert.equal(
    draftMatches([{ id: "other", text: "" }], [{ id: "fixed", text: "" }]),
    false,
  );
  assert.equal(
    draftMatches(
      { files: [{ reference: "work-v1" }] },
      { files: [{ reference: "" }] },
    ),
    true,
  );
});

test("SQL rejects deep draft trees, prototype keys and unpracticed Brain sources", async () => {
  const db = new PGlite();
  try {
    await db.exec(
      "create table learners(progress jsonb);create table lessons(id text,content jsonb);insert into learners values('{}');",
    );
    const { parent, study } = advancedDays(course)[0];
    await db.query("insert into lessons values($1,$2)", [
      parent.id,
      JSON.stringify(parent),
    ]);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140014_advanced_days_and_drafts.sql",
        "utf8",
      ),
    );
    const put = (p: unknown) =>
      db.query("update learners set progress=$1", [JSON.stringify(p)]);
    await assert.rejects(
      put({ formDrafts: JSON.parse('{"/x":{"constructor":"bad"}}') }),
      /draft tree/,
    );
    let nested: unknown = "x";
    for (let i = 0; i < 20; i++) nested = [nested];
    await assert.rejects(put({ formDrafts: { "/x": nested } }), /draft tree/);
    const brain = {
      sessions: [{ questions: [{ lessonId: parent.id, studyId: study.id }] }],
    };
    await assert.rejects(put({ brain }), /unpracticed/);
    await put({
      brain,
      dailyLearning: { attempts: [{ lessonId: parent.id, studyId: study.id }] },
    });
  } finally {
    await db.close();
  }
});

test("revision provenance resolves back to the study without renaming saved targets", async () => {
  const { workStudyId, emptyLearningSystem } =
    await import("../src/lib/learning-system");
  const data = emptyLearningSystem();
  const first = {
    id: "a",
    kind: "exercise",
    lessonId: "day-1",
    target: "study:causal-concepts:exercise-1",
  } as any;
  const revision = {
    id: "b",
    kind: "revision",
    lessonId: "day-1",
    target: "a",
  } as any;
  data.submissions = [first, revision];
  assert.equal(workStudyId(revision, data), "causal-concepts");
  assert.equal(revision.target, "a");
  assert.equal(
    workStudyId(
      { ...revision, id: "loop", target: "loop" },
      { ...data, submissions: [] },
    ),
    undefined,
  );
});
