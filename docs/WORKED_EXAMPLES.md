# Original worked examples

This increment supplies inspectable teaching media, not a polished professional short or proof of learner mastery. Open **Worked original visual, animation, audio and editable-source examples** in a supplemented lesson, or inspect `public/examples/`.

## Inspect and compare

- `first-light-horizontal.mp4`: 36 seconds, 12 FPS, 640×360. Six original procedural shots: waiting lamp, courier noticing, arrival of a seed, choice to place it, returning light, shared light. Pause every six seconds and identify the cause/effect chain. Rewrite one shot to improve clarity without captions.
- `first-light-vertical.mp4`: 360×640 re-layout rather than destructive centre crop. Compare action visibility and intentionally small picture area; redesign the composition before calling this a finished vertical deliverable.
- `storyboard.png`: six panels. Match each panel to the timed cut and identify information added by movement/sound.
- `acting-sheet.png`, `acting-keys.gif`: five contrasting facial keys on stable geometric construction. Held keys and slight motion, **not** advanced emotional transitions. Redraw a stronger body-led emotional change.
- `courier-walk.gif`: twelve-frame stylized geometric construction study, not a complete anatomical gait demonstration. Annotate contact/passing and propose a better weight shift.
- `foley-clean.wav`, `foley-clipped-bad.wav`: actual synthesized non-vocal A/B cue. Listen quietly; compare distortion and explain why playback volume cannot undo clipped samples.
- `scene-foley.wav`: complete 36-second cue track used with the animatic. No spoken voice, music or lip-sync is claimed.
- `first-light.vtt`: English descriptive study captions, not a dialogue transcript.
- `courier-layered.ora`: genuine two-layer OpenRaster archive with named background/courier layers and merged preview. Editable interchange, **not native `.kra`**. Krita GUI opening, layer editing and native save/reopen remain unverified. No native `.blend` is supplied.
- `manifest.json`: output sizes and SHA256 hashes for integrity checks.

## Reproduce

From the repository root, with Python 3 and sufficient disk space:

```sh
python3 -m venv .venv
.venv/bin/pip install -r scripts/examples/requirements.txt
.venv/bin/python scripts/examples/build_examples.py
```

The generator uses Pillow, NumPy and the executable distributed with imageio-ffmpeg. No downloaded artwork, music, voice or recognizable franchise character is used. All artwork and non-vocal sound are original procedural educational examples authored for this repository. Dependency/license obligations still apply to redistributed tools; this is not a grant over third-party software. Byte-for-byte outputs can vary with codec/platform versions; inspect generated results as well as hashes.

## Remaining acceptance

Actual spoken conversation/lip-sync, nuanced character acting, intermediate native Krita/Blender projects, target-device editing/reopen and polished final delivery are still open. An attempted local `bpy` import failed because native graphical libraries are absent; package installation is not Blender execution. Do not rename an interchange archive to imply a native application project. These examples supplement, not replace, individual practical evidence and household review.
