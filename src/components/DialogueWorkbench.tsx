"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import { mouthShapes, parseDialogueCues } from "@/lib/dialogue-cues";
export default function DialogueWorkbench({
  initial,
  onSave,
  onProfile,
}: {
  initial?: { text: string; fps: number };
  onSave: (text: string, fps: number) => void;
  onProfile: (name: string) => void;
}) {
  const [text, setText] = useDraftState(
    "dialogue:text",
    initial?.text ??
      "0 | Tavi | Rest | Listening before speaking\n6 | Tavi | Closed M/B/P | Hypothesized M closure; verify against recorded line\n9 | Tavi | Open vowel | Stressed vowel; adjust after listening\n24 | Oto | Rest | Listener reaction",
  );
  const [fps, setFps] = useDraftState(
    "dialogue:fps",
    String(initial?.fps ?? 12),
  );
  const [shape, setShape] = useDraftState<(typeof mouthShapes)[number]>(
    "dialogue:shape",
    "Rest",
  );
  const [message, setMessage] = useState("");
  let cues: ReturnType<typeof parseDialogueCues> = [];
  let error = "";
  try {
    cues = parseDialogueCues(text, Number(fps));
  } catch (e) {
    error = (e as Error).message;
  }
  return (
    <section
      className="content-card story-lab"
      aria-label="Dialogue and mouth timing workbench"
    >
      <h2>Dialogue and mouth timing workbench</h2>
      <p>
        Manual cue planner, not audio analysis, recording or automatic lip-sync.
        Example timings are hypothetical. Use the actual approved performance.
        Save a workspace cue sheet before leaving; Studio Voice & audio retains
        uploaded recordings and voice profiles.
      </p>
      <details>
        <summary>Verified recording references · 2026-12-14</summary>
        <p>
          <a
            href="https://support.audacityteam.org/basics/recording-your-voice-and-microphone"
            target="_blank"
            rel="noreferrer"
          >
            Audacity Team: Recording your voice with a microphone
          </a>{" "}
          — official public guide retrieved/read. Observe device selection,
          mono/stereo choice, monitoring and test playback. The older manual
          tutorial now points here.
        </p>
        <p>
          <a
            href="https://support.audacityteam.org/basics/recording-your-voice-and-microphone/setting-recording-levels-and-playback-levels"
            target="_blank"
            rel="noreferrer"
          >
            Audacity Team: Setting recording and playback levels
          </a>{" "}
          — official public guide retrieved/read. Recording gain and playback
          volume do different jobs; test input to avoid clipping. These checks
          verify page content, not local installation, microphone access,
          regional downloads or any cloud-service terms. Use existing offline
          equipment or a live read-through; no purchase required.
        </p>
      </details>
      <h3>Create original voice-profile drafts</h3>
      {["Tavi", "Oto", "Pip"].map((name) => (
        <button
          className="btn outline"
          key={name}
          onClick={() => onProfile(name)}
        >
          Create voice profile draft: {name}
        </button>
      ))}
      <p>
        Names are original teaching examples. Rename and write your own
        performance directions in Studio. No voice is cloned, generated,
        recorded or approved by this action.
      </p>
      <label className="form-label">
        Mouth chart shape
        <select
          value={shape}
          onChange={(e) => setShape(e.target.value as typeof shape)}
        >
          {mouthShapes.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <svg
        viewBox="0 0 220 120"
        role="img"
        aria-label={`Schematic mouth: ${shape}`}
        style={{ width: "100%", maxWidth: 300 }}
      >
        <ellipse
          cx="110"
          cy="60"
          rx="80"
          ry="50"
          fill="none"
          stroke="currentColor"
        />
        <circle cx="80" cy="38" r="4" fill="currentColor" />
        <circle cx="140" cy="38" r="4" fill="currentColor" />
        {shape === "Closed M/B/P" || shape === "Rest" ? (
          <path
            d="M80 77Q110 82 140 77"
            fill="none"
            stroke="currentColor"
            strokeWidth={shape === "Rest" ? 2 : 5}
          />
        ) : (
          <ellipse
            cx="110"
            cy="78"
            rx={shape === "Rounded" ? 10 : shape === "Narrow vowel" ? 20 : 28}
            ry={shape === "Open vowel" ? 20 : shape === "Rounded" ? 15 : 7}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        )}
        {shape === "F/V contact" && (
          <path d="M88 72H132L124 81H96Z" fill="currentColor" />
        )}
      </svg>
      <p>
        Original symbolic drawings only. Adapt construction to the character and
        language; a viseme may serve multiple sounds.
      </p>
      <label className="form-label">
        Dialogue FPS
        <input
          value={fps}
          type="number"
          min="1"
          max="120"
          step="any"
          onChange={(e) => {
            setFps(e.target.value);
            setMessage("Unsaved changes.");
          }}
        />
      </label>
      <label className="form-label">
        Cue rows: frame | speaker | shape | listening note
        <textarea
          rows={8}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setMessage("Unsaved changes.");
          }}
        />
      </label>
      <p role="status">
        {error ||
          `${cues.length} cues valid. Last cue at ${cues.at(-1)?.seconds.toFixed(3)} seconds. Times are cue positions, not total scene duration.`}
      </p>
      <ol>
        {cues.map((c) => (
          <li key={`${c.frame}-${c.speaker}`}>
            {c.frame}f · {c.seconds.toFixed(3)}s · {c.speaker}: {c.shape} —{" "}
            {c.note}
          </li>
        ))}
      </ol>
      <button
        className="btn outline"
        disabled={!!error}
        onClick={() => {
          onSave(text, Number(fps));
          setMessage(
            "Cue sheet save requested. Check local/cloud save status; not synchronized video.",
          );
        }}
      >
        Save dialogue cue sheet
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
