"use client";
import { storyStudies, type StoryStudy } from "@/lib/story-lab";
export default function StoryLab({
  lessonId,
  onDraft,
}: {
  lessonId: string;
  onDraft: (s: StoryStudy, episode: boolean) => void;
}) {
  const studies = storyStudies.filter((s) => s.lessonId === lessonId);
  if (!studies.length) return null;
  return (
    <section aria-label="Advanced story laboratory" className="content-card story-lab">
      <h2>Advanced story laboratory</h2>
      <p>
        Supplemental practice connected to this lesson, not a replacement
        published lesson revision. Work over multiple two-hour sessions as
        needed; reading these studies does not award progress or certify
        screenwriting skill. Use original characters and offline paper or text
        tools; no account or purchase required.
      </p>
      {studies.map((s) => (
        <article key={s.id}>
          <h3>{s.title}</h3>
          <p>{s.teach}</p>
          <details>
            <summary>Original teaching example: {s.title}</summary>
            <p style={{ whiteSpace: "pre-wrap" }}>{s.example}</p>
          </details>
          <p>
            <strong>Adult:</strong> {s.adult}
          </p>
          <p>
            <strong>Younger:</strong> {s.young}
          </p>
          <p>
            <strong>Shared:</strong> {s.shared}
          </p>
          <h4>Evidence review</h4>
          <ul>
            {s.criteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <details>
            <summary>Self-check: {s.question}</summary>
            <p>{s.answer}</p>
          </details>
          <button className="btn outline" onClick={() => onDraft(s, false)}>
            Create evidence draft: {s.title}
          </button>
          {s.id === "pilot-draft" && (
            <button className="btn outline" onClick={() => onDraft(s, true)}>
              Create Studio pilot script draft
            </button>
          )}
        </article>
      ))}
    </section>
  );
}
