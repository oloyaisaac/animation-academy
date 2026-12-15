"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import StudyAssessment from "./StudyAssessment";
import { timingSummary, type DesignStudy } from "@/lib/design-studies";
export default function DesignStudies({
  studies,
  onTerm,
  lessonId,
  onDraft,
}: {
  lessonId: string;
  studies: import("@/lib/curriculum/supplements").PublishedStudy[];
  onTerm: (term: string) => void;
  onDraft: (
    study: DesignStudy,
    response?: import("./StudyAssessment").StudyResponse,
  ) => void;
}) {
  const [fps, setFps] = useDraftState(`timing:${lessonId}:fps`, "12");
  const [rows, setRows] = useDraftState(
    `timing:${lessonId}:rows`,
    "S01,48\nS02,72\nS03,96\nS04,60\nS05,108\nS06,96",
  );
  let timing = "";
  try {
    const result = timingSummary(
      rows.split("\n").map((row) => {
        const [id, frames, ...extra] = row.split(",");
        return { id, frames: extra.length ? NaN : Number(frames) };
      }),
      Number(fps),
    );
    timing = `${result.frames} frames · ${result.seconds.toFixed(2)} seconds. ${result.inShortRange ? "Within the 30–60 second study target." : "Outside the 30–60 second study target; revise or justify the scope."} Timing is not a quality assessment.`;
  } catch (error) {
    timing = (error as Error).message;
  }

  if (!studies.length) return null;
  return (
    <section
      className="content-card story-lab"
      aria-label="Design and visual production studies"
    >
      <h2>Design and visual production studies</h2>
      <p>
        Supplemental teaching connected to this published lesson; not a
        replacement curriculum revision. Use multiple two-hour sessions where
        needed. Paper and original drawings are valid practice routes; no
        purchase, generation service or younger-learner account is required.
        Saving a draft does not complete a lesson or approve production.
      </p>
      {lessonId === "day-10" && (
        <fieldset>
          <legend>Animatic timing workbench</legend>
          <label className="form-label">
            Whole-number FPS
            <input
              type="number"
              min="1"
              max="120"
              value={fps}
              onChange={(e) => setFps(e.target.value)}
            />
          </label>
          <label className="form-label">
            Shot ID, frames (one per line)
            <textarea
              rows={6}
              value={rows}
              onChange={(e) => setRows(e.target.value)}
            />
          </label>
          <p role="status">{timing}</p>
          <p>
            Scratch calculator only: copy the timing sheet into your evidence
            draft before leaving. It does not render video or save these
            temporary inputs.
          </p>
        </fieldset>
      )}
      {lessonId === "day-22" && (
        <details>
          <summary>Official software study sources · checked2026-12-14</summary>
          <p>
            <a
              href="https://docs.krita.org/en/user_manual/animation.html"
              target="_blank"
              rel="noreferrer"
            >
              Krita documentation: Animation with Krita
            </a>{" "}
            — planning, timeline and short-clip memory sections read; use the
            existing Resources study for observation/exercises. Not every later
            section was reviewed.
          </p>
          <p>
            <a
              href="https://docs.blender.org/manual/en/latest/animation/armatures/introduction.html"
              target="_blank"
              rel="noreferrer"
            >
              Blender Manual: Armatures Introduction
            </a>{" "}
            — full public page retrieved/read: armature/rest state,
            Object/Edit/Pose distinctions. Observe why object transforms differ
            from bone posing. No installed rig/deformation test performed. Start
            with a new test scene rather than replacing existing learner files.
          </p>
          <p>
            Official Blender animation/keyframe and Krita onion-skin studies are
            already in Resources. Current hardware/licence checks remain in
            Before you start; these documentation checks are not proof your
            machine supports a particular version. No paid application or online
            account is required for the paper alternatives.
          </p>
        </details>
      )}
      {lessonId === "day-24" && (
        <details>
          <summary>Publishing verification limits · checked2026-12-14</summary>
          <p>
            <a
              href="https://www.youtube.com/static?template=terms"
              target="_blank"
              rel="noreferrer"
            >
              YouTube Terms of Service
            </a>{" "}
            public page retrieved; opening age/guardian/content sections read.
            The retrieved terms state13+ general use and guardian permission
            under18, with supervised alternatives described. This does not
            verify a specific learner account, regional account terms,
            monetization, sponsorship or release eligibility. The course uses
            adult-managed release planning and requires no younger account.
          </p>
          <p>
            <a
              href="https://www.tiktok.com/legal/page/row/terms-of-service/en"
              target="_blank"
              rel="noreferrer"
            >
              TikTok regional terms
            </a>{" "}
            retrieval failedHTTP400. Current eligibility, regional availability,
            monetization and upload requirements are UNVERIFIED. Do not create
            an account or upload based on this course; adult must inspect
            applicable current terms independently. Festival requirements and
            legal ownership advice also remain recipient/jurisdiction-specific.
          </p>
        </details>
      )}
      {studies.map((s) => (
        <article key={s.id}>
          <div className="eyebrow">TASK {s.task} · PRACTICAL STUDY</div>
          <h3>{s.title}</h3>
          <p>{s.teach}</p>
          <details>
            <summary>Original worked example: {s.title}</summary>
            <p>{s.example}</p>
          </details>
          <p>
            <strong>Adult:</strong> {s.adult}
          </p>
          <p>
            <strong>Younger:</strong> {s.young}
          </p>
          <p>
            <strong>Shared review:</strong> {s.shared}
          </p>
          <h4>Deliverable: {s.deliverable}</h4>
          <ul>
            {s.criteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <details>
            <summary>Self-check: {s.question}</summary>
            <p>{s.answer}</p>
          </details>
          <StudyAssessment
            study={s}
            onTerm={onTerm}
            onSave={(response) => onDraft(s, response)}
          />
          <button className="btn outline" onClick={() => onDraft(s)}>
            Create design evidence: {s.title}
          </button>
        </article>
      ))}
    </section>
  );
}
