# Shared Signal / finish package v1 — 14 December 2026

## Scope and dependency boundary

Original short **Three Places, One Question**: 54 seconds including title and credits. Original feature **The Shared Signal**: 84-second representative workprint of scenes 13–16, twelve shots. This is actual sequence-specific footage, not the earlier hat-film proxy. Neither export is a finished feature film. The Fountain file contains action/dialogue from beginning to ending across 32 scenes but is a **condensed narrative draft**, not a 70–85-minute production screenplay. Scene count is not runtime. Read-through, structural expansion/revision and production lock remain open. Do not use empty holds to manufacture feature length.

## Source of truth

- `episode-timeline.json` and `feature-workprint-timeline.json`: actual shot order, in/out timing, dialogue keys, boards, source script revision and prop state.
- `shots/*.mp4`: actual silent shot sources, 960×540, H.264, 24fps (12 original drawings/sec exposed on twos).
- `*-edit.blend`: real native Blender 4.2 picture timelines. Extract whole archive; paths are relative. The tested bpy build lacks Audaspace: native sound strips are NOT supplied. `*-dialogue.wav`, `*-effects.wav`, `*-music.wav` remain separate, full-duration mono 22050Hz PCM16 stems; `*-mix.wav` is actual mix. Full Blender desktop can import stems at frame1. No tested Kdenlive/Resolve project is claimed.
- `build_finish.py` generates original puppets, movement, voices, shots and actual mixed exports. `build_finish_editor.py` creates/reopens native picture edits. `requirements-native.txt` pins dependencies. Scripts assume repository layout and system DejaVu fonts; use source in repo to regenerate, not an unsupported one-click ZIP claim.
- `voice-takes.json` and `take-*.wav`: actual non-cloned eSpeak robot speech, settings and transcripts. No performer or performance consent is fabricated. Separate software licensing from export ownership; source software remains under its own licences.

## New design specifications

NERI v1: broad rounded rectangular silhouette; lavender apron #a89dd1, dark lavender hat #6e668b, cream face #eddbb7; visible folder when listening. No Mira diagonal strap or Pip circular body. `neri-model.png` supplies neutral/offer/consider poses, not an anatomical four-view turnaround. Maintain hat, apron and folder identity; no face or costume mirroring when looking left. Original synthetic voice uses pitch62, rate148; this is not nuanced human acting. A full turnaround and independent design approval remain future work.

ARCHIVE v1: static 960×540 original plate, drying bench screen-left, reeds obstructing the working path, slate/teal distance, warm ground. `archive-background.png`, `archive-midground.png`, `archive-foreground.png` are real separable PNG sources; master is not falsely labelled native Krita. No arbitrary 3D camera orbit. Overhead route-card insert is a separate controlled graphic, not a camera move inside this 2D plate.

MIRA/PIP: reuse course geometry/palettes. Mira teal, angular; Pip ochre, round. Strap descends screen-left shoulder to screen-right hip in these front views; badge stays on screen-left. Do not horizontally mirror costume artwork to change eye-line.

## Executed shot handoff

|Batch|Shots and workprint timing|Inputs/action|Review gate|
|---|---|---|---|
|A|13A–C /0–21s|Landing, raised beacon, Mira/Neri. Test from beacon versus actual work position.|Beacon remains one prepared lamp; no magic seed duplication.|
|B|14A–B /21–35s|Workshop, animated glare, Pip asks which reflection to answer; Mira admits the test was easier than the job.|Hold cause/reaction; actual A/B cut samples provided. Costume mirror bug found and repaired.|
|C|15A–C /35–56s|Overhead cards: different work circles; move one graphic rather than pretending the river moves.|Labels readable, geography and line continuity maintained.|
|D|16A–D /56–84s|Archive, three separately prepared community lamps; sequential light reveal; Neri's maintenance question.|Three local stations, not three copies of the seed. Final question intentionally unresolved in this representative sequence.|

The short uses a separate 8-shot schedule, not every 7-second workprint beat. Read the JSON before reusing timing. Caption times follow the actual audio takes, not estimated script durations.

## Manageable continuation, not a quick-feature promise

1. Duplicate this package; preserve v1 and record your new source revision in Studio. Do not overwrite supplied originals.
2. In a 3-shot batch, improve hand gestures and intentional eyelines. Record actual artist minutes separately from machine render seconds. Review contact, silhouette, costume, prop count, sound and captions.
3. Re-time two workprint shots in native picture editor. Import external stems if your installed desktop supports audio. Re-export, review A/B and revise captions after timing changes.
4. Before S17 production, finish/review the full-length screenplay, Neri turnaround, measured read-through, complete sequence boards and maintenance logic. Assign owner/reviewer/dependency per shot using existing Studio records.
5. Replace budget assumptions with observed artist effort across several difficulty classes. `generation-time.json` measures machine operation only; it cannot justify a feature deadline, artist rate or completion at two hours/day.
6. Full-film assembly/release stays HOLD. Require whole-film watch/listen, native edit relinking, credits/rights checks and exact chosen platform/age/region verification.

## Hardware and safe workflow

This package uses local open-source tools, not mandatory paid/cloud services. The course's `docs/EDITOR_HARDWARE_VERIFICATION.md` records official version-bounded Kdenlive and Resolve Studio21.2.1 requirements; it does not certify a particular learner device or exact21.2.2 installer. Start with proxies/reduced preview and a 3-shot test. Do not install an unverified binary or send a younger learner to an age-ineligible service.
