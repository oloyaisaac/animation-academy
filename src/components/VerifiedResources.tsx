"use client";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import { resourcesForLessons, type LearningResource } from "@/lib/resources";
import {
  lessonsWithReferences,
  referenceChecked,
  referenceLinks,
  referencesFor,
} from "@/lib/curriculum/references";

/** How many authored lessons attach each further-reading page. */
const referenceUsage = new Map<string, number>();
for (const lessonId of lessonsWithReferences())
  for (const { link } of referencesFor(lessonId))
    referenceUsage.set(link.id, (referenceUsage.get(link.id) ?? 0) + 1);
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
      <details className="lesson-references">
        <summary>
          Further-reading directory: {referenceLinks.length} checked pages used
          inside the lessons
        </summary>
        <p>
          Each lesson links two or three of these pages beside its own
          explanation, with a note saying what that page clarifies there. This
          directory is only an index. A page may move or change after its
          checked date ({referenceChecked}); listing it proves no installation,
          account access, price or reuse permission.
        </p>
        <p role="status">
          {
            referenceLinks.filter((link) =>
              [link.title, link.publisher, link.what, link.kind]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase()),
            ).length
          }{" "}
          pages shown.
        </p>
        {referenceLinks
          .filter((link) =>
            [link.title, link.publisher, link.what, link.kind]
              .join(" ")
              .toLowerCase()
              .includes(search.toLowerCase()),
          )
          .map((link) => (
            <article key={link.id}>
              <h4>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.title}
                </a>
              </h4>
              <p>
                {link.publisher} · {link.kind} · checked {link.verified} ·
                attached to {referenceUsage.get(link.id) ?? 0} lessons
              </p>
              <p>
                <strong>What it contains:</strong> {link.what}
              </p>
              <p className="caption">
                <strong>Check scope:</strong> {link.scope}
              </p>
            </article>
          ))}
      </details>
    </section>
  );
}
