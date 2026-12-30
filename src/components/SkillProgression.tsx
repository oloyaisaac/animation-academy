"use client";
import { useState } from "react";
import type { EvidenceReview } from "@/lib/learning-review";
import type { Lesson } from "@/lib/curriculum";
import { skillProgression } from "@/lib/skill-progression";

/**
 * A read-only view of rubric evidence that already exists.
 *
 * It answers "where am I actually stuck?" instead of adding another score:
 * repeated failed criteria, version history and the next action recorded by the
 * last household review. No mastery, badge, streak or comparison between
 * learners is produced.
 */
export default function SkillProgression({
  lessons,
  reviews,
  learner,
}: {
  lessons: Lesson[];
  learner: string;
  reviews: EvidenceReview[];
}) {
  const [onlyFailures, setOnlyFailures] = useState(false);
  const [copied, setCopied] = useState("");
  const data = skillProgression(lessons, reviews, learner);
  const rows = onlyFailures
    ? data.rows.filter((row) => row.latestOutcome === "Needs improvement")
    : data.rows;
  const report = [
    `Rubric progression (${learner}) — derived from saved household reviews only`,
    `Reviews: ${data.reviews} · lessons with a review: ${data.lessonsReviewed}/${data.lessonsAvailable} · criteria observations: ${data.criteriaObserved}`,
    `Full-pass reviews: ${data.fullPassReviews}${data.passRate === null ? "" : ` (${data.passRate}%)`}`,
    "",
    ...data.rows.map(
      (row) =>
        `${row.lessonId} | ${row.title} | reviews ${row.reviews} | versions ${row.versions.join(", ") || "none"} | last: ${row.latestOutcome} | criteria ${row.passedCriteria}/${row.totalCriteria}${row.nextAction ? ` | next: ${row.nextAction}` : ""}`,
    ),
    "",
    "This report is household self-assessment. It is not independent certification and does not prove mastery.",
  ].join("\n");

  return (
    <section
      className="content-card skill-progression"
      aria-label="Rubric progression from saved reviews"
    >
      <h2>Rubric progression</h2>
      <p>
        Built only from reviews you or your household already saved. It shows
        where the same criterion keeps failing so the next session has a target
        instead of a general feeling of progress. Nothing here is graded,
        compared with another learner, or awarded automatically.
      </p>
      {data.reviews === 0 ? (
        <p>
          No household review is saved for this track yet. Submit workspace
          evidence and record one review in Assessments; this view stays empty
          until real evidence exists rather than showing invented progress.
        </p>
      ) : (
        <>
          <dl className="status-grid">
            <div>
              <dt>Reviews recorded</dt>
              <dd>{data.reviews}</dd>
            </div>
            <div>
              <dt>Lessons with evidence</dt>
              <dd>
                {data.lessonsReviewed}/{data.lessonsAvailable}
              </dd>
            </div>
            <div>
              <dt>Criterion observations</dt>
              <dd>{data.criteriaObserved}</dd>
            </div>
            <div>
              <dt>All criteria passed</dt>
              <dd>
                {data.fullPassReviews}
                {data.passRate === null ? "" : ` (${data.passRate}%)`}
              </dd>
            </div>
          </dl>
          <h3>Most repeated failures</h3>
          {data.failures.filter((failure) => failure.failed > 0).length ? (
            <ul>
              {data.failures
                .filter((failure) => failure.failed > 0)
                .slice(0, 6)
                .map((failure) => (
                  <li key={failure.text}>
                    {failure.text} — failed in {failure.failed} of{" "}
                    {failure.seen} observations
                  </li>
                ))}
            </ul>
          ) : (
            <p>No criterion has failed in the saved reviews.</p>
          )}
          <h3>Stage coverage</h3>
          <ul>
            {data.stages
              .filter((stage) => stage.reviewed > 0)
              .map((stage) => (
                <li key={stage.stage}>
                  Stage {stage.stage}: {stage.reviewed} of {stage.total} days
                  reviewed, {stage.passed} currently passed
                </li>
              ))}
          </ul>
          <label className="check-field">
            <input
              type="checkbox"
              checked={onlyFailures}
              onChange={(event) => setOnlyFailures(event.target.checked)}
            />
            Show only days whose latest review needs improvement
          </label>
          <table>
            <caption>
              One row per reviewed day. Versions are the saved workspace
              versions that were actually inspected.
            </caption>
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Reviews</th>
                <th scope="col">Versions</th>
                <th scope="col">Latest</th>
                <th scope="col">Criteria</th>
                <th scope="col">Repeated failure</th>
                <th scope="col">Next action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.lessonId}>
                  <th scope="row">
                    {row.day}. {row.title}
                  </th>
                  <td>{row.reviews}</td>
                  <td>{row.versions.join(", ")}</td>
                  <td>{row.latestOutcome}</td>
                  <td>
                    {row.passedCriteria}/{row.totalCriteria}
                  </td>
                  <td>{row.repeatedFailures[0] ?? "—"}</td>
                  <td>{row.nextAction || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <p>No day matches this filter.</p>}
          <button
            className="btn outline"
            onClick={() =>
              void navigator.clipboard?.writeText(report).then(
                () => setCopied("Copied as text."),
                () => setCopied("Copy failed; your data is unchanged."),
              )
            }
          >
            Copy this progression as text
          </button>
          {copied && <p role="status">{copied}</p>}
          <p className="caption">
            A passed review means an adult or partner accepted the evidence for
            that version against the published criteria. It is not independent
            assessment, professional certification or a guarantee of transfer to
            a new project.
          </p>
        </>
      )}
    </section>
  );
}
