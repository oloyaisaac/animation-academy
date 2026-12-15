"use client";
import { advancedDays } from "@/lib/advanced-days";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import {
  brainAgeBands,
  brainSchedule,
  brainSupport,
  defaultBrainPreferences,
  rateBrainQuestion,
  type BrainAgeBand,
} from "@/lib/brain-scheduling";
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
  learner = "adult",
  progress,
  onChange,
  onLesson,
  onStudy,
}: {
  lessons: Lesson[];
  learner?: string;
  progress: {
    completed: string[];
    dailyLearning?: DailyLearning;
    learningSystem?: LearningSystem;
    brain?: BrainState;
  };
  onChange: (b: BrainState) => void;
  onLesson: (day: number) => void;
  onStudy?: (id: string) => void;
}) {
  const [mode, setMode] = useState<BrainMode>("Quick");
  const [message, setMessage] = useState("");
  const [drafts, setDrafts] = useDraftState<Record<string, string>>(
    "brain:unfinished-responses",
    {},
  );
  const b = progress.brain ?? { version: 1 as const, sessions: [] };
  const preferences = b.preferences ?? defaultBrainPreferences(learner);
  const schedule = Object.values(brainSchedule(b)).sort(
    (a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt),
  );
  const [clock, setClock] = useState(() => new Date());
  const current = b.sessions.at(-1);
  const update = (id: string, response: string, rating: number | null) => {
    if (!current || !response.trim()) return;
    if (rating !== null) {
      try {
        onChange(rateBrainQuestion(b, current.id, id, rating));
        setClock(new Date());
      } catch (error) {
        setMessage((error as Error).message);
      }
      return;
    }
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
        Learning support band
        <select
          aria-label="Learning support band"
          value={preferences.ageBand}
          onChange={(e) =>
            onChange({
              ...b,
              preferences: {
                ...preferences,
                ageBand: e.target.value as BrainAgeBand,
              },
            })
          }
        >
          {brainAgeBands.map((a) => (
            <option key={a} value={a}>
              {a === "child"
                ? "Younger — guardian-supported"
                : a === "teen"
                  ? "Teen — guided independence"
                  : "Adult — independent"}
            </option>
          ))}
        </select>
      </label>
      <label className="form-label">
        Starting difficulty for new items
        <select
          aria-label="Starting difficulty for new items"
          value={preferences.difficulty}
          onChange={(e) =>
            onChange({
              ...b,
              preferences: {
                ...preferences,
                difficulty: Number(e.target.value),
              },
            })
          }
        >
          {[
            "Supported observation",
            "Guided example",
            "Independent explanation",
            "Constrained comparison",
            "Transfer to a new subject",
          ].map((s, i) => (
            <option key={s} value={i + 1}>
              {i + 1} — {s}
            </option>
          ))}
        </select>
      </label>
      <p>
        No birth date is collected. The guardian selects an appropriate support
        band. Younger/teen/adult bands use shorter-to-longer spacing and
        different explanation support; this is a transparent practice heuristic,
        not a validated age assessment. Existing items adapt from their own
        retry history; starting difficulty applies only to unseen items.
      </p>
      <details>
        <summary>Saved item schedule ({schedule.length} items)</summary>
        <button className="btn outline" onClick={() => setClock(new Date())}>
          Refresh due queue
        </button>
        <p>
          {
            schedule.filter((r) => Date.parse(r.dueAt) <= clock.getTime())
              .length
          }{" "}
          due now. Unrated answers do not advance the schedule. Early practice
          and repeated items in the same session do not inflate success spacing.
        </p>
        {schedule.length === 0 && (
          <p>
            No scheduled ratings yet. Older sessions stay unchanged; their
            unknown rating times are not invented.
          </p>
        )}
        {schedule.slice(0, 30).map((r) => (
          <p key={r.itemKey} data-item-key={r.itemKey}>
            {r.itemKey} · attempts {r.attempts} · retries needed {r.failures} ·
            success streak {r.streak} · next difficulty {r.nextDifficulty} · due{" "}
            <time dateTime={r.dueAt}>{new Date(r.dueAt).toLocaleString()}</time>{" "}
            ({Date.parse(r.dueAt) <= clock.getTime() ? "due now" : "scheduled"})
          </p>
        ))}
        {schedule.length > 30 && (
          <p>
            Showing the first 30 by due date; all saved items participate in
            selection.
          </p>
        )}
      </details>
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
          const s = buildBrainSession(mode, lessons, {
            ...progress,
            learner,
            brain: { ...b, preferences },
          });
          if (!s) {
            setMessage(
              "No eligible saved learning history for this mode. Attempt a lesson or submit work first; Weak Areas also needs an actual mistake or low rating. Daily/Weekly modes need recent learning or an item due for review.",
            );
            return;
          }
          onChange({ ...b, preferences, sessions: [...b.sessions, s] });
          setClock(new Date());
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
              <p>
                Source:{" "}
                {q.studyId
                  ? (advancedDays(lessons).find((d) => d.study.id === q.studyId)
                      ?.study.title ?? q.studyId)
                  : lessons.find((l) => l.id === q.lessonId)?.title}{" "}
                · {q.studyId ? `study ${q.studyId}` : q.lessonId}
              </p>
              <p>{q.prompt}</p>
              {q.ageBand && q.difficulty && (
                <p>
                  {brainSupport(q.ageBand, q.difficulty)} Selection:{" "}
                  {q.selectionReason}.{" "}
                  {q.selectionReason === "early-practice"
                    ? "Not due yet: this practice cannot increase the success interval."
                    : ""}
                </p>
              )}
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
                  if (q.studyId && onStudy) {
                    onStudy(q.studyId);
                    return;
                  }
                  const l = lessons.find((l) => l.id === q.lessonId);
                  if (l) onLesson(l.day);
                }}
              >
                {q.studyId
                  ? "Revisit source advanced study"
                  : "Revisit source lesson"}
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
        Selection prioritizes due failed items, due successful reviews, unseen
        items, then clearly labelled early practice. Each concept/term and
        response type has a source-fingerprinted identity: a new curriculum item
        does not inherit another item's score. Successes space to 1/3/7/14/30
        days before support-band scaling; failures retry after 10/20/30 minutes
        for younger/teen/adult support. Two due successes increase difficulty, a
        failure reduces it, and all changes remain recall self-assessments—not
        practical mastery.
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
  const [lessonId, setLessonId] = useDraftState(
    "mistakes:lesson",
    lessons[0].id,
  );
  const [fields, setFields] = useDraftState("mistakes:fields", {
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
