"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { PublishedStudy } from "@/lib/curriculum/supplements";
export type StudyResponse = {
  artifact: string;
  explanation: string;
  ratings: number[];
  review: "household-self-assessment";
};
export default function StudyAssessment({
  study,
  onTerm,
  onSave,
}: {
  study: PublishedStudy;
  onTerm: (term: string) => void;
  onSave: (response: StudyResponse) => void;
}) {
  const [artifact, setArtifact] = useDraftState(
    `study:${study.id}:artifact`,
    "",
  );
  const [explanation, setExplanation] = useDraftState(
    `study:${study.id}:explanation`,
    "",
  );
  const [ratings, setRatings] = useDraftState(
    `study:${study.id}:ratings`,
    [0, 0, 0],
  );
  const [message, setMessage] = useState("");
  return (
    <details>
      <summary>
        Evidence assessment and linked references: {study.title}
      </summary>
      <p>{study.assessment.transfer}</p>
      <ul>
        {study.assessment.anchors.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      {study.criteria.map((c, i) => (
        <label className="form-label" key={c}>
          {c}
          <select
            aria-label={`${study.id} criterion ${i + 1}`}
            value={ratings[i]}
            onChange={(e) =>
              setRatings((r) =>
                r.map((v, j) => (i === j ? Number(e.target.value) : v)),
              )
            }
          >
            <option value="0">0 — Missing</option>
            <option value="1">1 — Attempt</option>
            <option value="2">2 — Revised evidence</option>
          </select>
        </label>
      ))}
      <label className="form-label">
        Artifact/version reference for {study.id}
        <input
          value={artifact}
          onChange={(e) => setArtifact(e.target.value)}
          maxLength={2000}
        />
      </label>
      <label className="form-label">
        Transfer explanation and observed revision for {study.id}
        <textarea
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          maxLength={5000}
        />
      </label>
      <details>
        <summary>Compare with assessment guidance</summary>
        <p>{study.assessment.guidance}</p>
      </details>
      <button
        className="btn outline"
        onClick={() => {
          if (!artifact.trim() || explanation.trim().length < 40) {
            setMessage(
              "Add an inspectable artifact/version and an explanation of at least 40 characters.",
            );
            return;
          }
          onSave({
            artifact,
            explanation,
            ratings,
            review: "household-self-assessment",
          });
          setMessage(
            "Assessment draft save requested. Answers are retained in workspace evidence; these are self-ratings, not certification.",
          );
        }}
      >
        Save assessment response: {study.title}
      </button>
      <p role="status">{message}</p>
      <h4>Linked glossary</h4>
      {study.glossaryTerms.map((t) => (
        <button key={t} className="text-link" onClick={() => onTerm(t)}>
          {t}
        </button>
      ))}
      <h4>Verified related reading</h4>
      {study.sources.map((r) => (
        <p key={r.id}>
          <a href={r.url} target="_blank" rel="noreferrer">
            {r.title}
          </a>{" "}
          — {r.creator}, checked {r.verified}. {r.scope}
        </p>
      ))}
      {!study.sources.length && (
        <p>
          No topic-specific source verified in this revision; use Resources and
          check applicability rather than assuming a general guide covers this
          topic.
        </p>
      )}
    </details>
  );
}
