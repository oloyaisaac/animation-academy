import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../src/lib/curriculum";
import {
  buildBrainSession,
  validateBrain,
  validateBrainTransition,
  type BrainState,
  type BrainQuestion,
} from "../src/lib/brain";
import {
  brainItemKey,
  brainSchedule,
  defaultBrainPreferences,
  brainSupport,
  rateBrainQuestion,
  type BrainAgeBand,
} from "../src/lib/brain-scheduling";
const start = new Date("2026-12-14T10:00:00.000Z");
function initial(ageBand: BrainAgeBand = "adult", difficulty = 3): BrainState {
  const preferences = { ageBand, difficulty };
  const session = buildBrainSession(
    "Mixed",
    [lessons[0]],
    {
      completed: [lessons[0].id],
      brain: { version: 1, sessions: [], preferences },
    },
    start,
  )!;
  return { version: 1, preferences, sessions: [session] };
}
function rate(b: BrainState, index = 0, rating = 1, now = start) {
  const next = structuredClone(b),
    session = next.sessions.at(-1)!;
  session.questions[index].response =
    "My saved original explanation and observation.";
  return rateBrainQuestion(
    next,
    session.id,
    session.questions[index].id,
    rating,
    now,
  );
}
function retry(b: BrainState, q: BrainQuestion, now: Date): BrainState {
  const state = brainSchedule(b)[q.itemKey!];
  const questions = b.sessions[0].questions.map((source, i) => ({
    ...source,
    id: crypto.randomUUID(),
    response: "",
    rating: null,
    ...(i === 0
      ? {
          ...q,
          id: crypto.randomUUID(),
          response: "",
          rating: null,
          difficulty: state?.nextDifficulty ?? q.difficulty,
        }
      : {}),
  }));
  return {
    ...b,
    sessions: [
      ...b.sessions,
      {
        id: crypto.randomUUID(),
        mode: "Mixed",
        created: now.toISOString(),
        questions,
      },
    ],
  };
}

test("new items have stable source identities across age/difficulty/mode and different terms have different keys", () => {
  const a = initial("child", 1),
    b = initial("adult", 5);
  assert.deepEqual(
    a.sessions[0].questions.map((q) => q.itemKey),
    b.sessions[0].questions.map((q) => q.itemKey),
  );
  assert.ok(
    a.sessions[0].questions.every(
      (q) => q.ageBand === "child" && q.difficulty === 1,
    ),
  );
  const vocabulary = buildBrainSession(
    "Vocabulary",
    [lessons[0]],
    { completed: [lessons[0].id] },
    start,
  )!;
  assert.equal(
    new Set(vocabulary.questions.map((q) => q.itemKey)).size,
    lessons[0].terms.length * 2,
  );
  const q = a.sessions[0].questions[0];
  assert.notEqual(
    brainItemKey(q),
    brainItemKey({ ...q, model: q.model + " revised source" }),
  );
  assert.deepEqual(defaultBrainPreferences("young"), {
    ageBand: "child",
    difficulty: 1,
  });
  assert.match(brainSupport("child", 1), /guardian/);
  assert.match(brainSupport("adult", 5), /unfamiliar original subject/);
});

test("age bands persist distinct successful intervals and failed retry delays, independent of other items in the lesson", () => {
  for (const [age, success, failure] of [
    ["child", 720, 10],
    ["teen", 1080, 20],
    ["adult", 1440, 30],
  ] as const) {
    const b = initial(age),
      q = b.sessions[0].questions[0];
    const succeeded = rate(b),
      failed = rate(b, 0, 0);
    const s = brainSchedule(succeeded)[q.itemKey!],
      f = brainSchedule(failed)[q.itemKey!];
    assert.equal(s.intervalMinutes, success);
    assert.equal(f.intervalMinutes, failure);
    assert.equal(s.dueAt, new Date(+start + success * 60000).toISOString());
    assert.equal(f.nextDifficulty, 2);
    assert.equal(f.failures, 1);
    assert.equal(Object.keys(brainSchedule(succeeded)).length, 1);
    validateBrain(succeeded);
    validateBrain(failed);
  }
});

test("due successes expand spacing and difficulty; a later lapse resets streak and reduces level, retaining every attempt", () => {
  let b = initial();
  const q = b.sessions[0].questions[0];
  b = rate(b);
  let state = brainSchedule(b)[q.itemKey!];
  const second = new Date(state.dueAt);
  b = rate(retry(b, q, second), 0, 1, second);
  state = brainSchedule(b)[q.itemKey!];
  assert.equal(state.streak, 2);
  assert.equal(state.intervalMinutes, 4320);
  assert.equal(state.nextDifficulty, 4);
  const third = new Date(state.dueAt);
  b = rate(retry(b, q, third), 0, 0, third);
  state = brainSchedule(b)[q.itemKey!];
  assert.equal(state.streak, 0);
  assert.equal(state.nextDifficulty, 3);
  assert.equal(state.attempts, 3);
  assert.equal(state.failures, 1);
  assert.equal(state.intervalMinutes, 30);
  assert.equal(b.repetitions!.length, 3);
  validateBrain(b);
});

test("early practice and duplicate items in one small session cannot inflate successful spacing", () => {
  let b = rate(initial());
  const q = b.sessions[0].questions[0];
  const first = brainSchedule(b)[q.itemKey!];
  const early = new Date(+start + 60000);
  b = rate(retry(b, q, early), 0, 1, early);
  const after = brainSchedule(b)[q.itemKey!];
  assert.equal(after.streak, 1);
  assert.equal(after.dueAt, first.dueAt);
  assert.equal(after.attempts, 2);
  let small: BrainState = {
    version: 1,
    sessions: [
      buildBrainSession(
        "Vocabulary",
        [lessons[0]],
        { completed: [lessons[0].id] },
        start,
      )!,
    ],
  };
  for (let i = 0; i < 10; i++) small = rate(small, i, 1);
  assert.ok(
    Object.values(brainSchedule(small)).every(
      (r) => r.streak === 1 && r.nextDifficulty === 3,
    ),
  );
  validateBrain(small);
});

test("due failed items outrank unseen items, successful retries leave Weak Areas, and Daily Memory admits old taught items when due", () => {
  const failed = rate(initial(), 0, 0),
    q = failed.sessions[0].questions[0];
  const due = new Date(brainSchedule(failed)[q.itemKey!].dueAt);
  const next = buildBrainSession(
    "Mixed",
    lessons,
    { completed: [lessons[0].id], brain: failed },
    due,
  )!;
  assert.equal(next.questions[0].itemKey, q.itemKey);
  assert.equal(next.questions[0].selectionReason, "due-retry");
  assert.equal(next.questions[0].difficulty, 2);
  const daily = buildBrainSession(
    "Daily Memory",
    lessons,
    { completed: [lessons[0].id], brain: failed },
    due,
  )!;
  assert.ok(daily.questions.every((x) => x.itemKey === q.itemKey));
  let repaired = { ...failed, sessions: [...failed.sessions, next] };
  repaired = rate(repaired, 0, 1, due);
  assert.equal(
    buildBrainSession(
      "Weak Areas",
      lessons,
      { completed: [lessons[0].id], brain: repaired },
      due,
    ),
    undefined,
  );
  assert.ok(next.questions.every((x) => x.lessonId === lessons[0].id));
});

test("repetition receipts and preferences survive JSONB-style key reordering/export without altering legacy sessions", () => {
  const b = rate(initial("teen", 2));
  const reordered = JSON.parse(JSON.stringify(b), (_key, value) =>
    value && typeof value === "object" && !Array.isArray(value)
      ? Object.fromEntries(Object.entries(value).reverse())
      : value,
  );
  validateBrain(reordered);
  assert.deepEqual(brainSchedule(reordered), brainSchedule(b));
  const legacy = initial().sessions[0];
  for (const q of legacy.questions) {
    delete q.itemKey;
    delete q.ageBand;
    delete q.difficulty;
    delete q.selectionReason;
  }
  legacy.questions[0].response = "Earlier saved answer.";
  legacy.questions[0].rating = 0;
  const old: BrainState = { version: 1, sessions: [legacy] },
    saved = {
      ...old,
      preferences: { ageBand: "child" as const, difficulty: 1 },
    };
  validateBrainTransition(old, saved);
  assert.deepEqual(saved.sessions, old.sessions);
  assert.deepEqual(brainSchedule(saved), {});
});

test("invalid preferences, forged due dates, missing/duplicated receipts, rewrites and backwards review clocks are rejected", () => {
  const old = initial(),
    b = rate(old);
  validateBrainTransition(old, b);
  const tampered = structuredClone(b);
  tampered.repetitions![0].dueAt = start.toISOString();
  assert.throws(() => validateBrain(tampered));
  assert.throws(() =>
    validateBrain({ ...b, preferences: { ageBand: "unknown", difficulty: 1 } }),
  );
  assert.throws(() =>
    validateBrain({ ...b, preferences: { ageBand: "child", difficulty: 1.5 } }),
  );
  assert.throws(() => validateBrain({ ...b, repetitions: [] }));
  assert.throws(() =>
    validateBrain({
      ...b,
      repetitions: [b.repetitions![0], b.repetitions![0]],
    }),
  );
  assert.throws(() => validateBrainTransition(b, old));
  assert.throws(() => rate(old, 0, 1, new Date(+start - 1000)));
  assert.throws(() =>
    rateBrainQuestion(b, b.sessions[0].id, b.sessions[0].questions[0].id, 1),
  );
});

test("difficulty stays within1–5 and success intervals cap at30days before band scaling", () => {
  let b = initial("adult", 5);
  const q = b.sessions[0].questions[0];
  b = rate(b);
  for (let i = 0; i < 7; i++) {
    const due = new Date(brainSchedule(b)[q.itemKey!].dueAt);
    b = rate(retry(b, q, due), 0, 1, due);
    assert.equal(brainSchedule(b)[q.itemKey!].nextDifficulty, 5);
  }
  assert.equal(brainSchedule(b)[q.itemKey!].intervalMinutes, 43200);
  assert.equal(
    brainSchedule(rate(initial("child", 1), 0, 0))[q.itemKey!].nextDifficulty,
    1,
  );
  validateBrain(b);
});
