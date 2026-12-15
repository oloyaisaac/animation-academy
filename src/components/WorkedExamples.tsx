export default function WorkedExamples() {
  return (
    <details className="content-card story-lab">
      <summary>
        Worked original visual, animation, audio and editable-source examples
      </summary>
      <h3>First Light — a complete 36-second worked animatic</h3>
      <p>
        Original procedural geometric courier artwork and synthesized non-vocal
        foley, authored for this course. Six shots have a beginning, discovery,
        choice and resolution. This is an actual playable animatic, not a
        polished professional short or a feature. No copyrighted character
        references, cloned voices or purchased assets used.
      </p>
      <video
        controls
        preload="metadata"
        style={{ width: "100%" }}
        src="/examples/first-light-horizontal.mp4"
      >
        <track
          kind="captions"
          src="/examples/first-light.vtt"
          srcLang="en"
          label="English descriptive study captions"
        />
      </video>
      <p>
        <a href="/examples/first-light-horizontal.mp4" download>
          Download horizontal 640×360, 12 FPS
        </a>{" "}
        ·{" "}
        <a href="/examples/first-light-vertical.mp4" download>
          Download vertically re-laid-out 360×640 version
        </a>
      </p>
      <p>
        Compare shot transitions at 6, 12, 18, 24 and 30 seconds. Identify the
        cause of the light returning. The vertical version preserves the full
        action through re-layout, not a centre crop; assess its intentionally
        small study-picture area rather than assuming it is final delivery
        composition.
      </p>
      <img
        src="/examples/storyboard.png"
        alt="Six original First Light storyboard panels: lamp waits, courier notices, seed rolls in, seed is placed, lamp glows, light is shared"
        style={{ width: "100%" }}
      />
      <h3>Original character construction and acting studies</h3>
      <img
        src="/examples/acting-sheet.png"
        alt="Original courier with neutral, happy, sad, worried and surprised facial keys on matching body construction"
        style={{ width: "100%" }}
      />
      <img
        src="/examples/courier-walk.gif"
        alt="Twelve-frame stylized geometric courier walk construction study"
        style={{ maxWidth: "100%" }}
      />
      <img
        src="/examples/acting-keys.gif"
        alt="Five emotion keys with small held-pose movement; not nuanced completed emotional acting"
        style={{ maxWidth: "100%" }}
      />
      <p>
        These deliberately simple examples expose stable head/body construction
        and contrasting mouths/brows. They do not replace full anatomical gait,
        expression-transition or advanced acting demonstrations. Sketch a
        stronger weight shift and compare.
      </p>
      <h3>Actual audio A/B defect study</h3>
      <p>Clean procedural foley cue:</p>
      <audio controls preload="metadata" src="/examples/foley-clean.wav" />
      <p>Intentionally clipped/distorted comparison (listen quietly):</p>
      <audio
        controls
        preload="metadata"
        src="/examples/foley-clipped-bad.wav"
      />
      <p>Complete 36-second cue track:</p>
      <audio controls preload="metadata" src="/examples/scene-foley.wav" />
      <p>
        Compare transient shape and audible distortion at comfortable volume.
        The bad file is not repaired by turning down playback. These files
        contain no spoken dialogue, actor performance or music; they do not
        fulfill a synchronized spoken-conversation example.
      </p>
      <h3>Spoken two-character lip-sync study</h3>
      <p>
        Mira and Pip speak an original eight-second exchange using clearly
        synthetic eSpeak NG robot voices with two pitch settings. No real
        performer is cloned. Mouth drawings follow synthesizer phoneme onsets at
        24 FPS, using five coarse shapes. This is inspectable sound-to-mouth
        timing, not naturalistic acting or proof that automatic visemes need no
        correction.
      </p>
      <video
        controls
        preload="metadata"
        style={{ width: "100%" }}
        src="/examples/spoken-lipsync.mp4"
      >
        <track
          kind="captions"
          src="/examples/spoken-dialogue.vtt"
          srcLang="en"
          label="Mira and Pip dialogue"
          default
        />
      </video>
      <p>
        <strong>Mira:</strong> Pip, move the blue seed by the lamp.
        <br />
        <strong>Pip:</strong> The blue seed? Fine. Now the lamp can glow.
      </p>
      <p>
        <a href="/examples/spoken-dialogue.wav" download>
          Download isolated speech
        </a>
        {" · "}
        <a href="/examples/dialogue-cues.json" download>
          Download phoneme/viseme cue sheet
        </a>
        {" · "}
        <a href="/examples/spoken-lipsync.mp4" download>
          Download synchronized study
        </a>
      </p>
      <p>
        Pause on “Pip”, “move”, “blue” and “Fine”: compare MBP closures, FV
        tooth/lip contact and round vowels. Re-time three cues by one or two
        frames in your editor and explain which version reads more clearly. The
        displayed frame count and downloadable onset times permit an actual A/B
        timing test. Robot speech is not a substitute for directing an actor.
      </p>
      <h3>Native project exercises</h3>
      <p>
        <a href="/examples/first-light-bounce.blend" download>
          Download native Blender bounce project
        </a>
        {" — "}original meshes, materials, lights, camera, six animated channels
        and labeled release/impact/apex markers. Saved and reopened in Blender
        4.2; impact frame 12 rendered with CPU Cycles. Open the embedded READ
        ME, adjust the impact spacing in the Graph Editor and render a
        comparison. This is a procedural bounce study, not a finished character
        rig.
      </p>
      <img
        src="/examples/blender-impact-preview.png"
        alt="CPU-rendered native Blender scene: original golden seed squashes on the floor beside a simple teal courier"
        style={{ width: "100%" }}
      />
      <p>
        <a href="/examples/first-light-keys.kra" download>
          Download native Krita three-key project
        </a>
        {" — "}native tiled paint layers and timeline keys 0, 6 and 12 at 12
        FPS, with a locked background and original courier artwork. This is not
        a renamed OpenRaster archive. Actual Krita CI checks loaded, saved and
        reopened the native file, preserved both editable layers and all three
        keys, and pixel-compared the rendered image. Onion skins are disabled
        for a clean export; enable them deliberately while drawing in-betweens.
        This is application/format validation under a virtual display, not
        manual tablet or target-device acceptance.{" "}
        <a
          href="https://github.com/oloyaisaac/animation-academy/actions/runs/49502190567"
          target="_blank"
          rel="noreferrer"
        >
          View native Krita acceptance run
        </a>
      </p>
      <h3>Editable source and reproducibility</h3>
      <p>
        <a href="/examples/courier-layered.ora" download>
          Download layered OpenRaster source
        </a>{" "}
        — genuine two-layer interchange file with named courier/background
        layers and merged preview, supported by Krita. It is not mislabeled as a
        native.kra file; local Krita open/save acceptance remains unverified.{" "}
        <a href="/examples/manifest.json" download>
          Download sizes/SHA256 manifest
        </a>
        . Reproduction source is scripts/examples/build_examples.py in the
        repository; dependencies and limitations are recorded in
        docs/WORKED_EXAMPLES.md.
      </p>
    </details>
  );
}
