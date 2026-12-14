"use client";
import type { Lesson } from "@/lib/curriculum";
import type { RecordData } from "@/lib/studio";
import {
  lessonLearningStatus,
  type ProgressInput,
} from "@/lib/learning-status";
export default function LearningStatus({
  lessons,
  records,
  progress,
  learner,
  onOpen,
}: {
  lessons: Lesson[];
  records: RecordData[];
  progress: ProgressInput;
  learner: string;
  onOpen: (day: number) => void;
}) {
  const rows = lessons.map((l) => ({
    lesson: l,
    ...lessonLearningStatus(l, progress, records, learner),
  }));
  const active = rows.filter(
    (r) =>
      r.work.length ||
      r.lessonCompleted ||
      r.knowledge !== "Not started" ||
      r.missingEvidence,
  );
  return (
    <section
      className="content-card"
      aria-label="Learning evidence and development"
    >
      <h2>Learning evidence & next improvements</h2>
      <p>
        Lesson completion, a correct self-check, submitted practice and
        demonstrated competency are different things. Workspace review labels
        are recorded by your household; they are not independent grading or
        professional certification.
      </p>
      <p>
        <strong>Competency needs reviewed practical evidence.</strong> A passed
        knowledge self-check plus a passed, version-linked household review of
        every current lesson criterion can record “Competency demonstrated”.
        This is household assessment, not independent certification; completion
        or viewing alone never qualifies.
      </p>
      {!active.length ? (
        <p role="status">
          No assessment or practice evidence yet. Save a workspace study linked
          to a lesson to begin.
        </p>
      ) : (
        active.map((r) => (
          <article className="content-card" key={r.lessonId}>
            <h3>{r.lesson.title}</h3>
            <dl className="terms-list">
              <div>
                <dt>Knowledge self-check</dt>
                <dd>{r.knowledge}</dd>
              </div>
              <div>
                <dt>Practical workspace state</dt>
                <dd>{r.practice}</dd>
              </div>
              <div>
                <dt>Lesson completion</dt>
                <dd>
                  {r.lessonCompleted
                    ? "Completed (self-assessed)"
                    : "Not completed"}
                </dd>
              </div>
              <div>
                <dt>Competency review</dt>
                <dd>
                  {r.competency}
                  {r.demonstrated
                    ? " (household assessment of saved evidence)"
                    : " — pass the self-check and review every lesson criterion against saved work"}
                </dd>
              </div>
            </dl>
            {r.evidence && (
              <p>
                Linked evidence: {r.evidence.recordTitle} · v
                {r.evidence.recordVersion} · self-assessed
              </p>
            )}
            {r.missingEvidence && (
              <p className="error">
                The linked evidence version is unavailable. Restore the original
                record/history; your lesson completion has not been deleted.
              </p>
            )}
            {r.needsImprovement.map((w) => (
              <p key={w.id}>
                <strong>Needs improvement: {w.title}.</strong>{" "}
                {String(
                  w.feedback ||
                    "Review the lesson rubric and ask your partner for one specific revision.",
                )}
              </p>
            ))}
            {r.shared.length > 0 && (
              <p>
                Shared practical work: {r.shared.map((w) => w.title).join(", ")}
                . Shared evidence does not automatically complete either
                learner’s lesson.
              </p>
            )}
            <button
              className="btn outline"
              onClick={() => onOpen(r.lesson.day)}
            >
              Review lesson and rubric
            </button>
          </article>
        ))
      )}
      <h3>Stage practice checkpoints</h3>
      <p>
        These are activity counts, not passed project milestones or certified
        skills.
      </p>
      {Array.from(new Set(lessons.map((l) => l.stage))).map((stage) => {
        const group = rows.filter((r) => r.lesson.stage === stage);
        return (
          <p key={stage}>
            Stage {stage}: {group.filter((r) => r.work.length > 0).length}{" "}
            lessons with workspace practice;{" "}
            {group.filter((r) => r.evidence).length} with linked version
            evidence.
          </p>
        );
      })}
    </section>
  );
}
