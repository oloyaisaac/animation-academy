"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { Lesson } from "@/lib/curriculum";
export default function OptionalAssistant({
  lessons,
  learner,
}: {
  lessons: Lesson[];
  learner: string;
}) {
  const [lessonId, setLessonId] = useDraftState(
    "assistant:lesson",
    lessons[0].id,
  );
  const [question, setQuestion] = useDraftState("assistant:question", "");
  const [guardian, setGuardian] = useState(false);
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <section className="content-card">
      <h1>Optional learning assistant</h1>
      <p>
        Disabled unless the account owner configures server providers and
        private quotas. No provider subscription, paid activation or key is
        required for lessons, practical work or Test My Brain.
      </p>
      <p>
        Adult guardian operation only. Never include learner names, ages,
        contact details, private histories or sensitive material. Only your
        selected lesson context and short question are sent. Outputs are
        untrusted suggestions, not evidence reviews or certification. A guardian
        must review them before sharing with a younger learner.
      </p>
      {learner !== "adult" ? (
        <p>
          The younger profile does not call AI. Ask your guardian to use the
          adult profile; all deterministic teaching remains available here.
        </p>
      ) : (
        <>
          <label className="form-label">
            Assistant source lesson
            <select
              value={lessonId}
              onChange={(e) => setLessonId(e.target.value)}
            >
              {lessons.map((l) => (
                <option value={l.id} key={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </label>
          <label className="form-label">
            Short teaching or production question
            <textarea
              maxLength={1500}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={guardian}
              onChange={(e) => setGuardian(e.target.checked)}
            />{" "}
            I am the adult owner/guardian operating this request; I checked that
            it contains no personal data.
          </label>
          <p>
            Suitable uses: explain a concept, suggest a tiny exercise, discuss a
            rubric, plan a fictional story or revise an original production
            prompt. The assistant cannot inspect unseen evidence or silently
            modify Studio work.
          </p>
          <button
            className="btn outline"
            disabled={busy || !guardian || question.trim().length < 5}
            onClick={async () => {
              setBusy(true);
              try {
                const r = await fetch("/api/assistant", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ lessonId, question, guardian }),
                });
                const d = await r.json();
                setAnswer(
                  d.text
                    ? `${d.text}\n\n${d.warning}\nProvider: ${d.provider}; model: ${d.model}; fallback: ${d.fallback ? "yes" : "no"}. Reported input/output tokens: ${d.inputTokens ?? "unknown"}/${d.outputTokens ?? "unknown"}.`
                    : d.error ||
                        d.message ||
                        "Assistant unavailable; continue offline.",
                );
              } catch {
                setAnswer(
                  "Assistant connection unavailable. Use the lesson explanation and offline practice instead.",
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            Ask optional assistant
          </button>
        </>
      )}
      <p aria-live="polite" style={{ whiteSpace: "pre-wrap" }}>
        {answer}
      </p>
    </section>
  );
}
