"use client";
import { useState } from "react";
import {
  timingSummary,
  designStudies,
  type DesignStudy,
} from "@/lib/design-studies";
export default function DesignStudies({
  lessonId,
  onDraft,
}: {
  lessonId: string;
  onDraft: (study: DesignStudy) => void;
}) {
  const [fps, setFps] = useState("12");
  const [rows, setRows] = useState(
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
  const studies = designStudies.filter((s) => s.lessonId === lessonId);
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
          <button className="btn outline" onClick={() => onDraft(s)}>
            Create design evidence: {s.title}
          </button>
        </article>
      ))}
    </section>
  );
}
