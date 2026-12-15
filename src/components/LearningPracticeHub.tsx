"use client";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import {
  brainModes,
  buildBrainSession,
  type BrainState,
  type BrainMode,
} from "@/lib/brain";
import type { DailyLearning } from "@/lib/daily-learning";
import {
  emptyLearningSystem,
  workStatus,
  type LearningSystem,
} from "@/lib/learning-system";

export function TestMyBrain({
  lessons,
  progress,
  onChange,
  onLesson,
}: {
  lessons: Lesson[];
  progress: {
    completed: string[];
    dailyLearning?: DailyLearning;
    learningSystem?: LearningSystem;
    brain?: BrainState;
  };
  onChange: (b: BrainState) => void;
  onLesson: (day: number) => void;
}) {
  const [mode, setMode] = useState<BrainMode>("Quick");
  const [message, setMessage] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const b = progress.brain ?? { version: 1 as const, sessions: [] };
  const current = b.sessions.at(-1);
  const update = (id: string, response: string, rating: number | null) => {
    if (!current || !response.trim()) return;
    onChange({
      ...b,
      sessions: b.sessions.map((s) =>
        s.id === current.id
          ? {
              ...s,
              questions: s.questions.map((q) =>
                q.id === id ? { ...q, response, rating } : q,
              ),
            }
          : s,
      ),
    });
  };
  return (
    <section className="content-card">
      <h1>Test My Brain</h1>
      <p>
        Ten memory and thinking prompts grounded only in completed lessons,
        saved attempts and submitted work. Models are comparison guidance.
        Ratings are your honest recall check, not automatic grading or practical
        mastery. Small histories intentionally revisit the same taught material
        from different angles.
      </p>
      <label className="form-label">
        Practice mode
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as BrainMode)}
        >
          {brainModes.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <button
        className="btn primary"
        onClick={() => {
          const s = buildBrainSession(mode, lessons, progress);
          if (!s) {
            setMessage(
              "No eligible saved learning history for this mode. Attempt a lesson or submit work first; Weak Areas also needs an actual mistake or low rating. Daily/Weekly modes need recent attempts.",
            );
            return;
          }
          onChange({ ...b, sessions: [...b.sessions, s] });
          setDrafts({});
          setMessage("Session saved. Responses resume after reload.");
        }}
      >
        Start ten-question session
      </button>
      <p aria-live="polite">{message}</p>
      {current && (
        <>
          <h2>{current.mode} session</h2>
          {current.questions.map((q, i) => (
            <div className="prerequisite" key={q.id}>
              <h3>
                {i + 1}. {q.kind}
              </h3>
              <p>{q.prompt}</p>
              <label className="form-label">
                Brain response {i + 1}
                <textarea
                  maxLength={5000}
                  value={drafts[q.id] ?? q.response}
                  onChange={(e) =>
                    setDrafts((d) => ({ ...d, [q.id]: e.target.value }))
                  }
                />
              </label>
              <button
                className="btn outline"
                disabled={!!q.response || !drafts[q.id]?.trim()}
                onClick={() => update(q.id, drafts[q.id], null)}
              >
                Save answer {i + 1}
              </button>
              {q.response && (
                <>
                  <details>
                    <summary>Compare model {i + 1}</summary>
                    <p>{q.model}</p>
                  </details>
                  <p>Your saved answer: {q.response}</p>
                  <label className="form-label">
                    Recall check {i + 1}
                    <select
                      disabled={q.rating !== null}
                      value={q.rating ?? ""}
                      onChange={(e) => {
                        if (e.target.value !== "")
                          update(q.id, q.response, Number(e.target.value));
                      }}
                    >
                      <option value="">Compare first, then rate</option>
                      <option value="0">
                        Needs revision — retry this idea
                      </option>
                      <option value="1">
                        Recalled and explained accurately
                      </option>
                    </select>
                  </label>
                </>
              )}
              <button
                className="text-link"
                onClick={() => {
                  const l = lessons.find((l) => l.id === q.lessonId);
                  if (l) onLesson(l.day);
                }}
              >
                Revisit source lesson
              </button>
            </div>
          ))}
        </>
      )}
      <h2>Session history and revision recommendation</h2>
      {b.sessions.length === 0 ? (
        <p>No sessions saved. No score or learning history is invented.</p>
      ) : (
        [...b.sessions].reverse().map((s) => {
          const rated = s.questions.filter((q) => q.rating !== null);
          const score = rated.filter((q) => q.rating === 1).length;
          return (
            <p key={s.id}>
              {new Date(s.created).toLocaleDateString()} · {s.mode} ·{" "}
              {rated.length}/10 rated · recall {score}/{rated.length || "—"}.{" "}
              {s.questions.some((q) => q.rating === 0)
                ? "Revisit the low-rated source lessons and retry Weak Areas next session."
                : rated.length === 10
                  ? "Try again after a day; then space successful recall to a week."
                  : "Finish the unrated questions before interpreting this result."}
            </p>
          );
        })
      )}
      <p>
        Selection prioritizes recorded weaknesses and less recently practiced
        lessons, rotates topics between sessions and avoids untaught topics.
        Changing difficulty is supported in the practical classroom; these
        memory prompts are not age-certified adaptive testing.
      </p>
    </section>
  );
}
export function MistakeLibrary({
  lessons,
  saved,
  onChange,
  onLesson,
}: {
  lessons: Lesson[];
  saved?: LearningSystem;
  onChange: (d: LearningSystem) => void;
  onLesson: (day: number) => void;
}) {
  const [search, setSearch] = useState("");
  const [lessonId, setLessonId] = useState(lessons[0].id);
  const [fields, setFields] = useState({
    problem: "",
    cause: "",
    detection: "",
    correction: "",
    before: "",
    after: "",
  });
  const [message, setMessage] = useState("");
  const d = saved ?? emptyLearningSystem();
  const items = lessons.map((l) => ({
    id: `reference-${l.id}`,
    lessonId: l.id,
    problem: `Claiming success in “${l.assignment}” without checking the objective`,
    cause: `Judging appearance alone instead of “${l.objectives[0]}”.`,
    detection: `Compare the evidence with “${l.criteria[0]}”.`,
    correction: `Run a small test: ${l.steps[0]} Save the observed difference and a corrected version.`,
    before: `“It looks good, so ${l.terms[0].term} must be correct.” (unsupported claim)`,
    after: `“${l.terms[0].definition} I checked the example against the objective and recorded the result in version B.” (include actual evidence before claiming success)`,
    created: "2026-12-14",
    reference: true,
  }));
  const all = [
    ...d.mistakes.map((m) => ({ ...m, reference: false })),
    ...items,
  ].filter((m) =>
    Object.values(m).join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <section className="content-card">
      <h1>Mistake library</h1>
      <p>
        Reference pitfalls are teaching examples, not claims about your work.
        Personal entries retain dates and history. Revision recommendations use
        actual submitted reviews or your recorded mistakes.
      </p>
      <label className="form-label">
        Search mistakes
        <input value={search} onChange={(e) => setSearch(e.target.value)} />
      </label>
      <details>
        <summary>Record a personal mistake and correction</summary>
        <label className="form-label">
          Source lesson
          <select
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
          >
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>
        </label>
        {Object.keys(fields).map((k) => (
          <label className="form-label" key={k}>
            {k}
            <textarea
              maxLength={2000}
              value={fields[k as keyof typeof fields]}
              onChange={(e) =>
                setFields((f) => ({ ...f, [k]: e.target.value }))
              }
            />
          </label>
        ))}
        <button
          className="btn outline"
          onClick={() => {
            if (Object.values(fields).some((s) => !s.trim())) {
              setMessage(
                "Complete the problem, cause, detection, correction and before/after examples.",
              );
              return;
            }
            onChange({
              ...d,
              mistakes: [
                ...d.mistakes,
                {
                  ...fields,
                  id: crypto.randomUUID(),
                  lessonId,
                  created: new Date().toISOString(),
                },
              ],
            });
            setMessage(
              "Personal mistake saved; use the linked lesson to plan a correction.",
            );
          }}
        >
          Save personal mistake
        </button>
        <p aria-live="polite">{message}</p>
      </details>
      {all.map((m) => (
        <details className="prerequisite" key={m.id}>
          <summary>
            {m.reference ? "Reference pitfall" : "Personal mistake"}:{" "}
            {m.problem}
          </summary>
          <p>{m.created}</p>
          <p>Cause: {m.cause}</p>
          <p>Detect: {m.detection}</p>
          <p>Correct: {m.correction}</p>
          <p>Incorrect: {m.before}</p>
          <p>Improved: {m.after}</p>
          <button
            className="text-link"
            onClick={() => {
              const l = lessons.find((l) => l.id === m.lessonId);
              if (l) onLesson(l.day);
            }}
          >
            Revisit lesson and revise this idea
          </button>
        </details>
      ))}
      <h2>Actual reviewed weaknesses</h2>
      {d.submissions
        .filter((s) => workStatus(s, d.reviews) === "needs-improvement")
        .map((s) => (
          <p key={s.id}>
            {s.response} — revisit its source lesson and use the planned
            revision card.
          </p>
        ))}
    </section>
  );
}
