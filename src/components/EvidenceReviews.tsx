"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import type { RecordData } from "@/lib/studio";
import {
  createReview,
  latestReview,
  reviewEvidenceState,
  type EvidenceReview,
} from "@/lib/learning-review";
export default function EvidenceReviews({
  lessons,
  stages,
  records,
  learner,
  reviews,
  onSave,
}: {
  lessons: Lesson[];
  stages: { id: number; project: string }[];
  records: RecordData[];
  learner: string;
  reviews: EvidenceReview[];
  onSave: (review: EvidenceReview) => void;
}) {
  const [target, setTarget] = useDraftState("evidence-review:target", "");
  const [recordId, setRecord] = useDraftState(
    `evidence-review:${target}:record`,
    "",
  );
  const [reviewer, setReviewer] = useDraftState(
    `evidence-review:${target}:${recordId}:reviewer`,
    "",
  );
  const [observations, setObservations] = useDraftState<string[]>(
    `evidence-review:${target}:${recordId}:observations`,
    ["", "", ""],
  );
  const [passed, setPassed] = useDraftState<boolean[]>(
    `evidence-review:${target}:${recordId}:passed`,
    [false, false, false],
  );
  const [feedback, setFeedback] = useDraftState(
    `evidence-review:${target}:${recordId}:feedback`,
    "",
  );
  const [nextAction, setNext] = useDraftState(
    `evidence-review:${target}:${recordId}:next`,
    "",
  );
  const [message, setMessage] = useState("");
  const targets = [
    ...lessons.map((l) => ({
      id: `lesson:${l.id}`,
      title: l.title,
      criteria: l.criteria,
    })),
    ...Array.from(new Set(lessons.map((l) => l.stage))).map((stage) => ({
      id: `stage:${stage}`,
      title: `Stage ${stage} project checkpoint`,
      criteria: [
        `The project delivers the stage brief: ${stages.find((s) => s.id === stage)?.project ?? "original practical stage work"}.`,
        "The evidence includes an initial attempt, a revised attempt and an explanation of what changed.",
        "The final work meets its stated purpose; remaining limitations and the next practice goal are documented.",
      ],
    })),
  ];
  const selected = targets.find((t) => t.id === target);
  const lesson = lessons.find((l) => target === `lesson:${l.id}`);
  const eligible = records.filter(
    (r) =>
      r.kind === "workspace" &&
      [learner, "shared"].includes(String(r.owner)) &&
      ["Submitted", "Reviewed", "Needs revision"].includes(r.status) &&
      (!lesson ||
        r.lessonId === lesson.id ||
        r.lesson === `Day ${lesson.day}: ${lesson.title}`),
  );
  const record = eligible.find((r) => r.id === recordId);
  function reset(value: string) {
    setTarget(value);
    setMessage("");
  }
  return (
    <section
      className="content-card evidence-reviews"
      aria-label="Household evidence reviews"
    >
      <h2>Practical reviews & project checkpoints</h2>
      <p>
        Review an actual saved version, not a video view. Each learner needs
        their own review, including for shared projects. Name who inspected the
        work and describe what they observed for every criterion. Adult and
        younger practice use the lesson’s differentiated assignments; review the
        relevant output, not drawing polish or expensive tools.
      </p>
      <p>
        <strong>Household assessment only.</strong> These records are
        self-reported, not independently verified competency or professional
        certification. Browser learner switches are not reviewer permissions. A
        passed checkpoint does not complete lessons or approve Studio production
        assets.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          try {
            if (!selected || !record)
              throw new Error("Choose a target and submitted evidence.");
            const review = createReview(
              {
                target,
                learner: learner as "adult" | "young",
                recordId,
                reviewer,
                criteria: selected.criteria.map((text, i) => ({
                  text,
                  passed: passed[i] ?? false,
                  observation: observations[i] ?? "",
                })),
                outcome: selected.criteria.every((_, i) => passed[i])
                  ? "Passed"
                  : "Needs improvement",
                feedback,
                nextAction,
              },
              records,
              record.version,
            );
            onSave(review);
            setMessage(
              "Household review saved. Earlier reviews and lesson completion are unchanged.",
            );
          } catch (error) {
            setMessage(
              error instanceof Error
                ? error.message
                : "Review could not be saved.",
            );
          }
        }}
      >
        <label>
          Review target
          <select
            value={target}
            onChange={(e) => reset(e.target.value)}
            required
          >
            <option value="">Choose lesson or project checkpoint</option>
            {targets.map((t) => (
              <option value={t.id} key={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
        {selected && (
          <>
            <label>
              Submitted workspace evidence
              <select
                value={recordId}
                onChange={(e) => setRecord(e.target.value)}
                required
              >
                <option value="">Select a saved version</option>
                {eligible.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title} · v{r.version} · {String(r.owner)}
                  </option>
                ))}
              </select>
            </label>
            {!eligible.length && (
              <p role="status">
                No eligible evidence. Save and submit a workspace project for
                this learner (or shared); lesson reviews require that lesson’s
                link.
              </p>
            )}
            <label>
              Reviewer name or household role
              <input
                value={reviewer}
                onChange={(e) => setReviewer(e.target.value)}
                maxLength={120}
                required
              />
            </label>
            {selected.criteria.map((criterion, i) => (
              <fieldset key={`${target}:${i}`}>
                <legend>{criterion}</legend>
                <label>
                  Observation for criterion {i + 1}
                  <textarea
                    required
                    maxLength={4000}
                    value={observations[i] ?? ""}
                    onChange={(e) =>
                      setObservations((a) => {
                        const b = [...a];
                        b[i] = e.target.value;
                        return b;
                      })
                    }
                  />
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={passed[i] ?? false}
                    onChange={(e) =>
                      setPassed((a) => {
                        const b = [...a];
                        b[i] = e.target.checked;
                        return b;
                      })
                    }
                  />{" "}
                  Criterion {i + 1} demonstrated in this evidence version
                </label>
              </fieldset>
            ))}
            <label>
              Review feedback
              <textarea
                required
                maxLength={4000}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </label>
            <label>
              Next practice action
              <textarea
                required
                maxLength={4000}
                value={nextAction}
                onChange={(e) => setNext(e.target.value)}
              />
            </label>
            <button className="btn primary" type="submit" disabled={!record}>
              Save household review
            </button>
          </>
        )}
      </form>
      {message && <p role="status">{message}</p>}
      <h3>Review and checkpoint history</h3>
      {!reviews.length ? (
        <p>
          No household reviews yet. Your existing completion records are
          unchanged.
        </p>
      ) : (
        <>
          <p>
            {
              targets.filter(
                (t) =>
                  t.id.startsWith("stage:") &&
                  latestReview(reviews, t.id)?.outcome === "Passed" &&
                  reviewEvidenceState(latestReview(reviews, t.id)!, records) !==
                    "missing",
              ).length
            }{" "}
            project checkpoints recorded Passed (household assessment).
          </p>
          {[...reviews].reverse().map((r) => (
            <article className="content-card" key={r.id}>
              <h4>
                {targets.find((t) => t.id === r.target)?.title ?? r.target} —{" "}
                {r.outcome}
              </h4>
              <p>
                {r.recordTitle} · v{r.recordVersion} · {r.reviewer} ·{" "}
                {new Date(r.created).toLocaleDateString()} ·{" "}
                {reviewEvidenceState(r, records)} evidence
              </p>
              <p>{r.feedback}</p>
              <p>Next action: {r.nextAction}</p>
              <details>
                <summary>Saved rubric observations</summary>
                <ul>
                  {r.criteria.map((c, i) => (
                    <li key={i}>
                      {c.text} — {c.passed ? "Passed" : "Needs improvement"}:{" "}
                      {c.observation}
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </>
      )}
    </section>
  );
}
