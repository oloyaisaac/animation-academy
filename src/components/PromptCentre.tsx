"use client";
import { useState } from "react";
import { type PromptTemplate } from "@/lib/prompt-centre";
export default function PromptCentre({
  course,
  templates,
  onDraft,
  onLesson,
}: {
  course: typeof import("@/lib/prompt-centre").promptLessons;
  templates: PromptTemplate[];
  onDraft: (t: PromptTemplate) => void;
  onLesson: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const results = templates.filter(
    (t) =>
      (category === "All" || t.category === category) &&
      [t.title, t.purpose, t.template, t.checks]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <section
      className="content-card story-lab"
      aria-label="Prompt engineering centre"
    >
      <h2>Prompt engineering centre</h2>
      <p>
        Explained reference and offline practice, not verified model presets.
        Read before testing templates. No tool purchase or account is required
        for paper/acting alternatives; younger learners must not operate
        age-ineligible services.
      </p>
      {course.map((l) => (
        <article key={l.title}>
          <h3>{l.title}</h3>
          <p>{l.text}</p>
          <p>
            <strong>Adult:</strong> {l.adult}
          </p>
          <p>
            <strong>Younger:</strong> {l.young}
          </p>
          <p>
            <strong>Shared:</strong> {l.shared}
          </p>
        </article>
      ))}
      <label className="form-label">
        Search explained prompt templates
        <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <label className="form-label">
        Template category
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {[...new Set(templates.map((t) => t.category))].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <p role="status">{results.length} prompt templates shown.</p>
      {results.map((t) => (
        <article key={t.id}>
          <h3>{t.title}</h3>
          <p>{t.purpose}</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{t.template}</p>
          <p>
            <strong>Evaluate:</strong> {t.checks}
          </p>
          <button className="btn outline" onClick={() => onDraft(t)}>
            Save untested Studio template: {t.title}
          </button>
          <button className="text-link" onClick={() => onLesson(t.lessonId)}>
            Open related published lesson
          </button>
        </article>
      ))}
      {!results.length && (
        <p>No template matches. Change the query or category.</p>
      )}
    </section>
  );
}
