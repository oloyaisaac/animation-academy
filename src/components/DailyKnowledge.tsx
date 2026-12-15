"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
import {
  createDailyAttempt,
  dailyQuestions,
  type DailyAttempt,
  type DailyLearning,
} from "@/lib/daily-learning";

export default function DailyKnowledge({
  lesson,
  studyId,
  lessons,
  saved,
  onAttempt,
  onLesson,
}: {
  lesson: Lesson;
  studyId?: string;
  lessons: Lesson[];
  saved?: DailyLearning;
  onAttempt: (attempt: DailyAttempt) => void;
  onLesson: (day: number) => void;
}) {
  const [responses, setResponses] = useDraftState<Record<string, string>>(
    `knowledge:${studyId ?? lesson.id}:responses`,
    {},
  );
  const [message, setMessage] = useState("");
  const allAttempts = saved?.attempts ?? [];
  const attempts = allAttempts.filter((a) => a.studyId === studyId);
  const previous = [...allAttempts]
    .reverse()
    .find((a) => a.lessonId !== lesson.id || a.studyId !== studyId);
  const previousLesson = lessons.find((l) => l.id === previous?.lessonId);
  return (
    <section className="content-card" aria-label="Daily knowledge practice">
      <h2>Review your actual learning history</h2>
      {previous && previousLesson ? (
        <>
          <button
            className="text-link"
            onClick={() => onLesson(previousLesson.day)}
          >
            Return to {previousLesson.title}
          </button>
          <p>
            Your most recent saved practice from another lesson (
            {new Date(previous.created).toLocaleDateString()}):{" "}
            {previous.response}
          </p>
          <p>
            Recall the idea without looking first. Then return to that lesson
            and compare your explanation.
          </p>
        </>
      ) : (
        <p>
          No earlier daily practice from another lesson is saved yet. Start
          here; no previous achievement is assumed. Legacy completion records
          remain unchanged.
        </p>
      )}
      <h2>Five try-out questions</h2>
      <p>
        Work from memory, then submit each response to reveal explained
        comparison guidance. These are ungraded knowledge attempts—not practical
        evidence, certification or mastery. You can submit a revised answer;
        earlier attempts remain saved.
      </p>
      {dailyQuestions(lesson).map((q, i) => {
        const history = attempts.filter(
          (a) => a.lessonId === lesson.id && a.questionId === q.id,
        );
        const latest = history[history.length - 1];
        return (
          <div className="prerequisite" key={q.id}>
            <h3>
              {i + 1}. {q.kind}
            </h3>
            <p>{q.prompt}</p>
            <label className="form-label">
              Your response to question {i + 1}
              <textarea
                maxLength={5000}
                value={responses[q.id] ?? ""}
                onChange={(e) =>
                  setResponses((r) => ({ ...r, [q.id]: e.target.value }))
                }
              />
            </label>
            <button
              className="btn outline"
              disabled={!responses[q.id]?.trim()}
              onClick={() => {
                try {
                  onAttempt(
                    createDailyAttempt(q, lesson.id, responses[q.id], studyId),
                  );
                  setResponses((r) => ({ ...r, [q.id]: "" }));
                  setMessage(
                    `Question ${i + 1} attempt saved. Compare the guidance below.`,
                  );
                } catch (e) {
                  setMessage(
                    e instanceof Error ? e.message : "Could not save attempt",
                  );
                }
              }}
            >
              Submit question {i + 1}
              {latest ? " revision" : ""}
            </button>
            {latest && (
              <>
                <p>
                  <strong>Your saved response:</strong> {latest.response}
                </p>
                <details>
                  <summary>
                    Explained feedback and model guidance — question {i + 1}
                  </summary>
                  <p>
                    This is comparison guidance, not an automated correctness
                    verdict.
                  </p>
                  <p>{latest.model}</p>
                  <ul>
                    {latest.criteria.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <p>
                    Identify one match and one gap in your answer before
                    revising. Open responses can have several valid solutions.
                  </p>
                </details>
                <details>
                  <summary>
                    Saved attempts ({history.length}) — question {i + 1}
                  </summary>
                  {history.map((a) => (
                    <p key={a.id}>
                      <time dateTime={a.created}>
                        {new Date(a.created).toLocaleString()}
                      </time>
                      : {a.response}
                    </p>
                  ))}
                </details>
              </>
            )}
          </div>
        );
      })}
      <p aria-live="polite">{message}</p>
    </section>
  );
}
