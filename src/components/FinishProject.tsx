"use client";
import { useState } from "react";
import { finishRoot as root, finishScope } from "@/lib/finish-project";
export default function FinishProject({ onImport }: { onImport: () => void }) {
  const [message, setMessage] = useState("");
  return (
    <details className="content-card story-lab">
      <summary>
        New worked finish: original 54-second short and actual feature sequence
      </summary>
      <h3>Three Places, One Question</h3>
      <p>
        {finishScope} Original limited-animation artwork, directed cuts,
        dialogue, original sound, credits and separate captions. This supplement
        does not replace the database lesson or its assessments. Older published
        feature-case gap notes below describe the earlier v3 package; this dated
        v1 finish supplies the new narrative/design/workprint artifacts without
        claiming full screenplay lock.
      </p>
      <video
        controls
        preload="none"
        style={{ width: "100%" }}
        poster={root + "episode-board-06.png"}
        src={root + "episode.mp4"}
      >
        <track
          kind="captions"
          src={root + "episode.vtt"}
          srcLang="en"
          label="English dialogue"
        />
      </video>
      <p>
        <a href={root + "episode.mp4"} download>
          Horizontal 960×540
        </a>{" "}
        ·{" "}
        <a href={root + "episode-vertical.mp4"} download>
          Portrait 608×1080 letterbox
        </a>{" "}
        ·{" "}
        <a href={root + "episode.vtt"} download>
          Captions
        </a>
      </p>
      <h4>Actual editorial revision</h4>
      <p>
        Compare the silent two-second rushed cut with the eight-second held
        beat. B gives the reflection and reaction time to read. Neither clip
        alone demonstrates the finished audio mix.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          ["edit-a-rushed.mp4", "A — rushed evidence"],
          ["edit-b-held.mp4", "B — held cause and reaction"],
        ].map(([file, label]) => (
          <div key={file} style={{ flex: "1 1 250px", minWidth: 0 }}>
            <p>{label}</p>
            <video
              aria-label={label}
              controls
              preload="none"
              style={{ width: "100%" }}
              src={root + file}
            />
          </div>
        ))}
      </div>
      <h3>The Shared Signal — actual scenes 13–16</h3>
      <video
        controls
        preload="none"
        style={{ width: "100%" }}
        poster={root + "feature-workprint-board-01.png"}
        src={root + "feature-workprint.mp4"}
      >
        <track
          kind="captions"
          src={root + "feature-workprint.vtt"}
          srcLang="en"
          label="English dialogue"
        />
      </video>
      <p>
        This 84-second sequence is not the older hat proxy: it depicts the
        beacon, reflection, route cards and three-lamp test from the feature
        draft. Its seven-second shot grid is a workprint timing study, not a
        locked feature edit.
      </p>
      <ul>
        <li>
          <a href={root + "shared-signal-source.zip"} download>
            Editable source package: real Blender picture timelines, silent
            shots, separate WAV stems, script, boards, handoff, QA and generator
            sources
          </a>
        </li>
        <li>
          <a href={root + "production-handoff.md"}>
            Shot handoff, design specification, blockers and next batch
          </a>
        </li>
        <li>
          <a href={root + "quality-review.md"}>
            Observed review, actual costume repair and remaining limitations
          </a>
        </li>
        <li>
          <a href={root + "the-shared-signal.fountain"} download>
            Beginning-to-ending 32-scene narrative draft — condensed, NOT a
            feature-length production screenplay
          </a>
        </li>
        <li>
          <a href={root + "native-editor-acceptance.json"}>
            Native editor evidence — picture edit only; external sound
          </a>
        </li>
        <li>
          <a href={root + "manifest.json"}>
            Versioned file inventory and SHA-256 hashes
          </a>
        </li>
      </ul>
      <p>
        Extract the entire ZIP before opening a .blend. This native test build
        has no Audaspace: audio is delivered as separate WAV stems plus a mixed
        export, not falsely claimed embedded sound strips. No paid or
        age-restricted service is required.
      </p>
      <button
        className="btn outline"
        onClick={() => {
          onImport();
          setMessage(
            "Studio example draft import requested. Existing work is preserved; no progress, Passed review or feature approval is awarded.",
          );
        }}
      >
        Add worked finish as Studio drafts
      </button>
      <p role="status">{message}</p>
    </details>
  );
}
