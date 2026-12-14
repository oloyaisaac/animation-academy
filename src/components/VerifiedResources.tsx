"use client";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import { resourcesForLessons, type LearningResource } from "@/lib/resources";
export default function VerifiedResources({
  lessons,
  search,
  bookmarks,
  onBookmarks,
  onOpen,
  onPractice,
}: {
  lessons: Lesson[];
  search: string;
  bookmarks: string[];
  onBookmarks: (ids: string[]) => void;
  onOpen: (day: number) => void;
  onPractice: (r: LearningResource) => void;
}) {
  const [saved, setSaved] = useState(false);
  const [kind, setKind] = useState("All resource types");
  const [lessonId, setLesson] = useState("");
  const resources = resourcesForLessons(lessons).filter(
    (r) =>
      (!saved || bookmarks.includes(r.id)) &&
      (kind === "All resource types" || r.kind === kind) &&
      (!lessonId || r.lessonIds.includes(lessonId)) &&
      [r.title, r.creator, r.purpose, r.observe]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <section
      className="content-card verified-resources"
      aria-label="Verified resource studies"
    >
      <h2>Verified resource studies</h2>
      <p>
        Read with a purpose, make original work and compare results. Public-page
        retrieval does not guarantee local installation, video playback, service
        eligibility or asset reuse rights. No account or purchase is needed for
        the paper alternatives. Reading and saving a resource never awards
        competency.
      </p>
      <label className="form-label">
        Resource type
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          <option>All resource types</option>
          <option>Documentation</option>
          <option>Book reference</option>
          <option>Professional example</option>
        </select>
      </label>
      <label className="form-label">
        Resource lesson
        <select value={lessonId} onChange={(e) => setLesson(e.target.value)}>
          <option value="">All published lessons</option>
          {lessons.map((l) => (
            <option key={l.id} value={l.id}>
              {l.title}
            </option>
          ))}
        </select>
      </label>
      <label className="check-field">
        <input
          type="checkbox"
          checked={saved}
          onChange={(e) => setSaved(e.target.checked)}
        />
        Show saved resources only
      </label>
      <p role="status">{resources.length} verified resource studies shown.</p>
      {resources.map((r) => (
        <article className="content-card" key={r.id}>
          <h3>
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.title}
            </a>
          </h3>
          <p>
            {r.creator} · Verified {r.verified} · {r.kind}
          </p>
          <p>
            <strong>Purpose:</strong> {r.purpose}
          </p>
          <p>
            <strong>Check scope:</strong> {r.scope}
          </p>
          <p>
            <strong>Observe:</strong> {r.observe}
          </p>
          <button
            className="btn outline"
            aria-pressed={bookmarks.includes(r.id)}
            onClick={() =>
              onBookmarks(
                bookmarks.includes(r.id)
                  ? bookmarks.filter((id) => id !== r.id)
                  : [...bookmarks, r.id],
              )
            }
          >
            {bookmarks.includes(r.id) ? "Unsave" : "Save"} resource: {r.title}
          </button>
          <details>
            <summary>Practice & self-check: {r.title}</summary>
            <p>
              <strong>Adult:</strong> {r.adult}
            </p>
            <p>
              <strong>Younger:</strong> {r.young}
            </p>
            <p>
              <strong>Shared:</strong> {r.shared}
            </p>
            <p>{r.question}</p>
            <details>
              <summary>Compare your explanation</summary>
              <p>{r.answer}</p>
            </details>
            <button className="btn outline" onClick={() => onPractice(r)}>
              Create research evidence draft
            </button>
          </details>
          <h4>Related published lessons</h4>
          {r.lessonIds.map((id) => {
            const l = lessons.find((l) => l.id === id)!;
            return (
              <button
                className="text-link"
                key={id}
                onClick={() => onOpen(l.day)}
              >
                {l.title}
              </button>
            );
          })}
          {!r.lessonIds.length && <p>No related lesson currently published.</p>}
        </article>
      ))}
      {!resources.length && (
        <p>No documentation matches the selected filters.</p>
      )}
    </section>
  );
}
