"use client";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import { designStudies } from "@/lib/design-studies";
import { storyStudies } from "@/lib/story-lab";
export default function StudyDirectory({
  lessons,
  search,
  onOpen,
}: {
  lessons: Lesson[];
  search: string;
  onOpen: (day: number) => void;
}) {
  const [task, setTask] = useState("All");
  const studies = [
    ...storyStudies.map((s) => ({
      ...s,
      task: 6,
      deliverable: s.criteria.join(" "),
    })),
    ...designStudies,
  ];
  const results = studies.filter(
    (s) =>
      lessons.some((l) => l.id === s.lessonId) &&
      (task === "All" || String(s.task) === task) &&
      [s.title, s.deliverable, s.teach, s.adult, s.young]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <section
      className="content-card story-lab"
      aria-label="Advanced practical study directory"
    >
      <h2>Find advanced practical studies</h2>
      <p>
        Search uses the Resource library search field above. These supplemental
        studies live inside existing published lesson views; they do not add
        completed lessons or silently replace database revisions. Open the
        related lesson for the full teaching, exercises, self-check and evidence
        action. Task11’s searchable prompt centre is inside its existing prompt
        lesson.
      </p>
      <label className="form-label">
        Major task for practical studies
        <select value={task} onChange={(e) => setTask(e.target.value)}>
          <option>All</option>
          {[...new Set(studies.map((s) => s.task))]
            .sort((a, b) => a - b)
            .map((n) => (
              <option key={n} value={n}>
                Task {String(n).padStart(2, "0")}
              </option>
            ))}
        </select>
      </label>
      <p role="status">
        {results.length} practical studies match currently published lessons.
      </p>
      <details>
        <summary>Browse matching practical studies</summary>
        {results.map((s) => (
          <article key={s.id}>
            <h3>
              Task {s.task}: {s.title}
            </h3>
            <p>{s.deliverable}</p>
            <button
              className="btn outline"
              onClick={() =>
                onOpen(lessons.find((l) => l.id === s.lessonId)!.day)
              }
            >
              Open study lesson: {s.title}
            </button>
          </article>
        ))}
      </details>
      {!results.length && (
        <p>No practical study matches. Change the search or task filter.</p>
      )}
    </section>
  );
}
