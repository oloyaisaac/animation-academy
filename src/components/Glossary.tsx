"use client";
import { useMemo, useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import { buildGlossary, glossaryCategories } from "@/lib/glossary";
export default function Glossary({
  lessons,
  search,
  onSearch,
  bookmarks,
  onBookmarks,
  onOpen,
}: {
  lessons: Lesson[];
  search: string;
  onSearch: (s: string) => void;
  bookmarks: string[];
  onBookmarks: (ids: string[]) => void;
  onOpen: (day: number) => void;
}) {
  const [category, setCategory] = useState("All categories");
  const [savedOnly, setSaved] = useState(false);
  const entries = useMemo(() => buildGlossary(lessons), [lessons]);
  const exact = entries.find(
    (e) => e.term.toLowerCase() === search.trim().toLowerCase(),
  );
  const filtered = entries.filter(
    (e) =>
      (!exact || e.id === exact.id) &&
      (category === "All categories" || category === e.category) &&
      (!savedOnly || bookmarks.includes(e.id)) &&
      [
        e.term,
        e.simple,
        ...e.senses.map((s) => s.definition),
        e.detail,
        e.example,
        e.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <section aria-label="Animation glossary">
      <div className="page-heading">
        <div>
          <div className="eyebrow">THE LANGUAGE OF ANIMATION</div>
          <h1>Big ideas, simply explained.</h1>
          <p>
            Your original lesson vocabulary, expanded with practical
            explanations. Saved terms are study reminders, not skill awards.
          </p>
        </div>
      </div>
      <div className="content-card">
        <label className="form-label">
          Find a term
          <input
            placeholder="Search a term…"
            aria-label="Search a term…"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>
        <label className="form-label">
          Glossary category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All categories</option>
            {glossaryCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="check-field">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(e) => setSaved(e.target.checked)}
          />
          Show saved terms only
        </label>
        <p role="status">
          {filtered.length} terms shown.{" "}
          {entries.filter((e) => e.authoredDetail).length} entries have new
          term-specific detail.{" "}
          {entries.some((e) => !e.authoredDetail)
            ? "Some entries retain their original definition with labelled lesson context while awaiting editorial expansion."
            : "Every current entry has a detailed explanation and original example; future vocabulary will be reviewed separately."}
        </p>
      </div>
      {!filtered.length && (
        <p className="content-card">
          No terms match these filters. Try all categories or turn off
          saved-only.
        </p>
      )}
      <div className="glossary-grid">
        {filtered.map((e) => (
          <article className="glossary-item" key={e.id}>
            <p className="caption">{e.category}</p>
            <h3>{e.term}</h3>
            <p>{e.simple}</p>
            {e.senses.length > 1 && (
              <details>
                <summary>Other lesson meanings</summary>
                {e.senses
                  .filter((s) => s.definition !== e.simple)
                  .map((s) => (
                    <p key={s.definition}>
                      {s.definition} (
                      {s.lessonIds
                        .map((id) => lessons.find((l) => l.id === id)?.title)
                        .filter(Boolean)
                        .join(", ")}
                      )
                    </p>
                  ))}
              </details>
            )}
            <button
              className="btn outline"
              aria-pressed={bookmarks.includes(e.id)}
              onClick={() =>
                onBookmarks(
                  bookmarks.includes(e.id)
                    ? bookmarks.filter((id) => id !== e.id)
                    : [...bookmarks, e.id],
                )
              }
            >
              {bookmarks.includes(e.id) ? "Unsave" : "Save"} {e.term}
            </button>
            <details>
              <summary>
                {e.authoredDetail
                  ? "Detailed explanation & example"
                  : "Lesson context & practice"}
              </summary>
              <p>{e.detail}</p>
              <p>
                <strong>Example / practice:</strong> {e.example}
              </p>
              <h4>Related lessons</h4>
              {e.lessonIds.map((id) => {
                const l = lessons.find((l) => l.id === id);
                return l ? (
                  <button
                    className="text-link"
                    key={id}
                    onClick={() => onOpen(l.day)}
                  >
                    {l.title}
                  </button>
                ) : null;
              })}
              {!e.lessonIds.length && (
                <p>
                  No currently published related lesson. This vocabulary does
                  not imply an advanced lesson is complete.
                </p>
              )}
              <h4>Related terms</h4>
              {e.related.map((id) => {
                const related = entries.find((t) => t.id === id)!;
                return (
                  <button
                    className="text-link"
                    key={id}
                    onClick={() => {
                      setCategory("All categories");
                      setSaved(false);
                      onSearch(related.term);
                    }}
                  >
                    {related.term}
                  </button>
                );
              })}
              {!e.related.length && <p>No related term published yet.</p>}
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
