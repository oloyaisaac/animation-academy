"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import type { RecordData } from "@/lib/studio";
import {
  competencyStatus,
  dailyTiming,
  timingLabels,
  difficultyLevels,
  reflectionPrompts,
  emptyLearningSystem,
  exerciseBriefs,
  scenarioBrief,
  canRevealWorkModel,
  sharedBrief,
  weeklyBrief,
  submitWork,
  validateLearningTransition,
  reviewWork,
  workStatus,
  revisionTargets,
  workStudyId,
  revisionBrief,
  type WorkBrief,
  type LearningSystem,
  type LearningSubmission,
  type WorkReview,
} from "@/lib/learning-system";

function ReviewForm({
  submission,
  onSave,
}: {
  submission: LearningSubmission;
  onSave: (r: WorkReview) => void;
}) {
  const [ratings, setRatings] = useDraftState(
    `review:${submission.id}:ratings`,
    [0, 0, 0],
  );
  const [observations, setObservations] = useDraftState(
    `review:${submission.id}:observations`,
    ["", "", ""],
  );
  const [reviewer, setReviewer] = useDraftState(
    `review:${submission.id}:reviewer`,
    "",
  );
  const [error, setError] = useState("");
  return (
    <details>
      <summary>Evaluate this submitted attempt</summary>
      <p>
        Household observation, not independent certification. 0 = missing, 1 =
        partial, 2 = clearly evidenced. No mastery is awarded.
      </p>
      {submission.criteria.map((c, i) => (
        <div key={c}>
          <p>{c}</p>
          <label className="form-label">
            Criterion {i + 1} rating
            <select
              value={ratings[i]}
              onChange={(e) =>
                setRatings((r) =>
                  r.map((v, j) => (j === i ? Number(e.target.value) : v)),
                )
              }
            >
              {[0, 1, 2].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="form-label">
            Criterion {i + 1} observation
            <textarea
              maxLength={2000}
              value={observations[i]}
              onChange={(e) =>
                setObservations((r) =>
                  r.map((v, j) => (j === i ? e.target.value : v)),
                )
              }
            />
          </label>
        </div>
      ))}
      <label className="form-label">
        Reviewer name or household role
        <input
          maxLength={120}
          value={reviewer}
          onChange={(e) => setReviewer(e.target.value)}
        />
      </label>
      <button
        className="btn outline"
        onClick={() => {
          try {
            onSave(reviewWork(submission, ratings, observations, reviewer));
            setError("Review saved; earlier reviews are retained.");
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        Save rubric review
      </button>
      <p aria-live="polite">{error}</p>
    </details>
  );
}
export function WorkCard({
  brief,
  lessonId,
  learner,
  level,
  records,
  data,
  onChange,
}: {
  brief: WorkBrief;
  lessonId: string;
  learner: string;
  level: number;
  records: RecordData[];
  data: LearningSystem;
  onChange: (d: LearningSystem) => void;
}) {
  const [response, setResponse] = useDraftState(
    `work:${lessonId}:${brief.kind}:${brief.target}:response`,
    "",
  );
  const [evidence, setEvidence] = useDraftState(
    `work:${lessonId}:${brief.kind}:${brief.target}:evidence`,
    "",
  );
  const [error, setError] = useState("");
  const history = data.submissions.filter(
    (s) =>
      s.lessonId === lessonId &&
      s.kind === brief.kind &&
      s.target === brief.target,
  );
  const latest = history.at(-1);
  const options = records.filter(
    (r) =>
      r.kind === "workspace" && [learner, "shared"].includes(String(r.owner)),
  );
  return (
    <details className="prerequisite">
      <summary>
        {brief.title} · {brief.minutes} min · {workStatus(latest, data.reviews)}
      </summary>
      <p>{brief.prompt}</p>
      <p>
        <strong>Save:</strong> {brief.output}
      </p>
      <ol>
        {brief.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <h4>Submission checklist and rubric</h4>
      <ul>
        {brief.criteria.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p>
        {difficultyLevels[level].instruction} Explorer adaptation: use drawings,
        a short recorded explanation or guardian-scribed notes; keep your own
        creative decision visible.
      </p>
      <label className="form-label">
        Output, observation and contribution
        <textarea
          maxLength={5000}
          value={response}
          onChange={(e) => setResponse(e.target.value)}
        />
      </label>
      <label className="form-label">
        Saved workspace evidence
        <select value={evidence} onChange={(e) => setEvidence(e.target.value)}>
          <option value="">Choose a saved record</option>
          {options.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title} · version {r.version}
            </option>
          ))}
        </select>
      </label>
      <p>
        Save a record in My workspace first. Paper work may be photographed or
        documented with detailed inspectable notes. Submission captures its
        version; revisions never overwrite approved Studio assets.
      </p>
      <button
        className="btn outline"
        onClick={() => {
          try {
            const s = submitWork(
              brief,
              lessonId,
              response,
              options.find((r) => r.id === evidence),
              level,
              learner,
            );
            const next = { ...data, submissions: [...data.submissions, s] };
            validateLearningTransition(data, next, learner, records);
            onChange(next);
            setResponse("");
            setError("Attempt saved. Review the evidence against the rubric.");
          } catch (e) {
            setError((e as Error).message);
          }
        }}
      >
        Submit {brief.kind} attempt
      </button>
      <p aria-live="polite">{error}</p>
      {latest && (
        <>
          {canRevealWorkModel(brief, history) ? (
            <details>
              <summary>Model approach — available after submission</summary>
              <p>{brief.model}</p>
              <p>
                Compare the approach with your own evidence; this is not an
                automatic mark.
              </p>
            </details>
          ) : (
            <p>
              The saved attempt belongs to an earlier brief. It remains in your
              history; submit reasoning for this current problem before opening
              its model approach.
            </p>
          )}
          <p>
            <strong>Latest submission:</strong> {latest.response} · Evidence
            version {latest.evidenceVersion}
          </p>
          <ReviewForm
            key={latest.id}
            submission={latest}
            onSave={(r) => onChange({ ...data, reviews: [...data.reviews, r] })}
          />
          <details>
            <summary>
              Attempts and scored review history ({history.length})
            </summary>
            {history.map((s) => (
              <div key={s.id}>
                <p>
                  {new Date(s.created).toLocaleString()} · {s.response}
                </p>
                {data.reviews
                  .filter((r) => r.submissionId === s.id)
                  .map((r) => (
                    <p key={r.id}>
                      {r.reviewer}: {r.ratings.reduce((a, b) => a + b, 0)}/6 ·{" "}
                      {r.observations.join("; ")}
                    </p>
                  ))}
              </div>
            ))}
          </details>
        </>
      )}
    </details>
  );
}
export default function DailyWorkflows({
  lesson,
  unitId,
  order,
  learner,
  records,
  saved,
  onChange,
}: {
  lesson: Lesson;
  unitId?: string;
  order: Lesson[];
  learner: string;
  records: RecordData[];
  saved?: LearningSystem;
  onChange: (d: LearningSystem) => void;
}) {
  const d = saved ?? emptyLearningSystem();
  const planKey = unitId ?? lesson.id;
  const scope = (b: WorkBrief): WorkBrief =>
    unitId ? { ...b, target: `${unitId}:${b.target}` } : b;
  const plan = d.plans[planKey] ?? {
    level: learner === "young" ? 0 : 2,
    timing: [...dailyTiming],
    checklist: [],
    reflection: Array(7).fill(""),
    draft: "",
  };
  const updatePlan = (p: typeof plan) =>
    onChange({ ...d, plans: { ...d.plans, [planKey]: p } });
  const props = {
    lessonId: lesson.id,
    learner,
    level: plan.level,
    records,
    data: d,
    onChange,
  };
  const exercises = exerciseBriefs(lesson).map(scope);
  const inUnit = (s: LearningSubmission) =>
    s.lessonId === lesson.id &&
    (unitId ? `study:${workStudyId(s, d)}` === unitId : !workStudyId(s, d));
  const revisions = revisionTargets(d).filter(inUnit);
  const counts = (kind: string) =>
    d.submissions.filter((s) => inUnit(s) && s.kind === kind).length;
  return (
    <section className="content-card" aria-label="Daily practical classroom">
      <h2>Your daily practical classroom</h2>
      <p>
        Knowledge practice, practical evidence and household-reviewed
        demonstration are separate. Checklists track your session, not
        competency. Spill unfinished work into a later session.
      </p>
      <label className="form-label">
        Difficulty level
        <select
          value={plan.level}
          onChange={(e) =>
            updatePlan({ ...plan, level: Number(e.target.value) })
          }
        >
          {difficultyLevels.map((l, i) => (
            <option key={l.name} value={i}>
              {i + 1} — {l.name}
            </option>
          ))}
        </select>
      </label>
      <p>{difficultyLevels[plan.level].instruction}</p>
      <details>
        <summary>
          Session timing, checklist and resume ·{" "}
          {plan.timing.reduce((a, b) => a + b, 0)} min
        </summary>
        {timingLabels.map((label, i) => (
          <div key={label}>
            <label className="form-label">
              {label} minutes
              <input
                type="number"
                min={0}
                max={240}
                value={plan.timing[i]}
                onChange={(e) =>
                  updatePlan({
                    ...plan,
                    timing: plan.timing.map((v, j) =>
                      j === i
                        ? Math.max(
                            0,
                            Math.min(240, Number(e.target.value) || 0),
                          )
                        : v,
                    ),
                  })
                }
              />
            </label>
            <label>
              <input
                type="checkbox"
                checked={plan.checklist.includes(label)}
                onChange={(e) =>
                  updatePlan({
                    ...plan,
                    checklist: e.target.checked
                      ? [...plan.checklist, label]
                      : plan.checklist.filter((x) => x !== label),
                  })
                }
              />{" "}
              {label} session step done (not mastery)
            </label>
          </div>
        ))}
        <label className="form-label">
          Resume note or unfinished draft
          <textarea
            maxLength={5000}
            value={plan.draft}
            onChange={(e) => updatePlan({ ...plan, draft: e.target.value })}
          />
        </label>
      </details>
      <h3>Evidence and competency overview</h3>
      <p>
        Lesson competency: {competencyStatus(d, lesson.id)} (household evidence,
        not independent certification). Mastery needs demonstrated work on at
        least three distinct days and three evidence versions, including a
        transfer-level attempt. Legacy completion and session checkboxes do not
        contribute.
      </p>
      <h3>Five progressive exercises · 35 minutes</h3>
      {exercises.map((b) => (
        <WorkCard key={b.target} brief={b} {...props} />
      ))}
      {learner === "adult" && (
        <>
          <h3>One independent adult scenario</h3>
          <WorkCard brief={scope(scenarioBrief(lesson))} {...props} />
        </>
      )}
      <h3>Shared creative task</h3>
      <WorkCard brief={scope(sharedBrief(lesson))} {...props} />
      <h3>Weekly project · planned multi-session work</h3>
      <WorkCard brief={scope(weeklyBrief(lesson, order))} {...props} />
      <h3>Planned revision day</h3>
      <p>
        Use a later session to correct actual reviewed weaknesses. No major new
        topic is introduced.
      </p>
      {revisions.length === 0 ? (
        <p>
          No unresolved low-rated submissions are saved. Submit evidence and
          obtain an honest rubric review first; no weakness is invented.
        </p>
      ) : (
        revisions.map((s) => (
          <div key={s.id}>
            {d.reviews
              .filter((r) => r.submissionId === s.id)
              .map((r) => (
                <p key={r.id}>Review: {r.observations.join("; ")}</p>
              ))}
            <WorkCard
              brief={revisionBrief(s, lesson, d.reviews)}
              {...props}
              lessonId={s.lessonId}
            />
          </div>
        ))
      )}
      <h3>Seven reflection prompts</h3>
      {reflectionPrompts.map((p, i) => (
        <label className="form-label" key={p}>
          {p}
          <textarea
            maxLength={2000}
            value={plan.reflection[i]}
            onChange={(e) =>
              updatePlan({
                ...plan,
                reflection: plan.reflection.map((s, j) =>
                  j === i ? e.target.value : s,
                ),
              })
            }
          />
        </label>
      ))}
      <p>
        Saved submission totals for this lesson: practical {counts("exercise")},
        scenario {counts("scenario")}, shared {counts("shared")}, weekly{" "}
        {counts("weekly")}. These are attempts, not completed tasks or mastered
        competencies.
      </p>
    </section>
  );
}
