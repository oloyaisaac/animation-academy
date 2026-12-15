"use client";
import { useState } from "react";
import { finishRoot as root, finishScope } from "@/lib/finish-project";
export default function FinishProject({ onImport }: { onImport: () => void }) {
  const [message, setMessage] = useState("");
  return (
    <details className="content-card story-lab">
      <summary>
        New worked finish: final short and full feature-development revision 2
      </summary>
      <h3>Three Places, One Question</h3>
      <p>
        {finishScope} Fine cut2 adds controlled anticipation/settle, directed
        eyes/brows, motivated question/reaction framing, antialiased puppets and
        a resolved return-answer ending. Authored acceptance is for an original
        limited-animation teaching brief, not human performer realism, outside
        professional approval or learner mastery.
      </p>
      <video
        controls
        preload="none"
        style={{ width: "100%" }}
        poster={root + "episode-board-04.png"}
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
          Horizontal 960×540 /54s
        </a>{" "}
        ·{" "}
        <a href={root + "episode-vertical.mp4"} download>
          Designed portrait 608×1080 /54s
        </a>{" "}
        ·{" "}
        <a href={root + "episode.vtt"} download>
          Captions
        </a>{" "}
        · <a href={root + "short-script.md"}>Actual fine-cut script</a>
      </p>
      <h4>Actual performance/edit revision</h4>
      <p>
        Compare the original8second workshop beat and the new9second
        question/reaction staging. These comparison extracts are silent; watch
        the complete film for the actual measured stereo master. Local synthetic
        speech remains disclosed, not a claimed human performance.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {[
          ["performance-before.mp4", "Before — broad staging"],
          ["performance-after.mp4", "After — directed reaction"],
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
      <h3>The Shared Signal — full development screenplay</h3>
      <p>
        Revision2 contains64written scenes /15,241words /48naturally typeset
        pages and an ending. Real new subplots give the gardener a concrete
        collection stake, Pip a promise/capacity conflict and Neri a
        record-keeping flaw of her own. No repeated generated filler or empty
        holds are used to manufacture length. The67minute sequence budget is
        estimated, not a measured film runtime. Actual synthetic full-text
        reading includes stage directions and is not a human table read or proof
        of screen length.
      </p>
      <p>
        <a href={root + "the-shared-signal-revision-2.pdf"} download>
          Read complete screenplay PDF
        </a>{" "}
        ·{" "}
        <a href={root + "the-shared-signal-revision-2.fountain"} download>
          Edit Fountain source
        </a>{" "}
        ·{" "}
        <a href={root + "development-review.md"}>
          Structural review and production handoff
        </a>
      </p>
      <details>
        <summary>Neri turnaround and expression references</summary>
        <img
          src={root + "neri-turnaround.png"}
          alt="Neri front, three-quarter, narrow profile and back with apron ties and no face"
          style={{ width: "100%" }}
        />
        <img
          src={root + "neri-expressions.png"}
          alt="Neri eight same-model expression states"
          style={{ width: "100%" }}
        />
        <p>
          <a href={root + "archive-layered.ora"} download>
            Actual layered archive OpenRaster source
          </a>
        </p>
      </details>
      <h4>Actual representative sequence — draft1 adaptation</h4>
      <video
        controls
        preload="none"
        style={{ width: "100%" }}
        poster="/examples/finish/feature-workprint-board-01.png"
        src="/examples/finish/feature-workprint.mp4"
      >
        <track
          kind="captions"
          src="/examples/finish/feature-workprint.vtt"
          srcLang="en"
          label="English dialogue"
        />
      </video>
      <p>
        84seconds,12shots and timed boards. This is real feature-specific
        workprint footage, not the old hat proxy. It remains a compressed draft1
        adaptation, not silently relabelled revision2 or full-film coverage. The
        handoff identifies the location/dialogue/return-card retakes needed
        before literal revision2 production.
      </p>
      <ul>
        <li>
          <a href={root + "final-source.zip"} download>
            Editable source package: final short, native picture edit, lossless
            audio stems, screenplay, designs and QA
          </a>
        </li>
        <li>
          <a href="/examples/finish/shared-signal-source.zip" download>
            Preserved draft1 representative workprint/boards/source
          </a>
        </li>
        <li>
          <a href={root + "final-quality-review.md"}>
            Final authored quality review and acceptance boundary
          </a>
        </li>
        <li>
          <a href={root + "technical-acceptance.json"}>
            Actual decode, frames, loudness and source checks
          </a>{" "}
          ·{" "}
          <a href={root + "restore-acceptance.json"}>
            Independent source extraction/native relink/render evidence
          </a>
        </li>
        <li>
          <a href={root + "manifest.json"}>Versioned SHA-256 inventory</a>
        </li>
      </ul>
      <p>
        Extract the whole ZIP before opening the .blend. Native test is
        picture-only: this bpy build lacks Audaspace. Separate48kHz stereo
        lossless FLAC stems and the mastered mix are supplied, not imaginary
        native sound strips. Original v3 gap notes below remain historical; this
        revision supplies the completed course handoff without changing
        historical documents. Full-film performance/production lock and release
        are still real future gates.
      </p>
      <button
        className="btn outline"
        onClick={() => {
          onImport();
          setMessage(
            "Studio example draft import requested. Separate short/feature drafts preserve v1 and your work; no progress, Passed review or film approval is awarded.",
          );
        }}
      >
        Add worked finish as Studio drafts
      </button>
      <p role="status">{message}</p>
    </details>
  );
}
