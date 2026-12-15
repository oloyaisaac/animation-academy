import type { DesignStudy } from "./design-studies";
export const finishingStudies: DesignStudy[] = [
  {
    id: "video-plan",
    task: 22,
    lessonId: "day-15",
    title: "Choose a video workflow and budget a small test",
    teach:
      "Text-to-video begins from a written scene; image-to-video begins from an image; reference-guided video uses supported visual guidance. First-frame, last-frame, camera, duration and seed controls are separate features, not implied by a service label. Verify the current selected model and interface before planning a shot around them. Adult checks age, region, rights, privacy, price/credit use, export restrictions and watermark rules before use; the younger learner directs an offline animatic. Plan one subject action and one camera instruction, retain identity invariants and define a usable end state. Budget failed attempts as well as successful ones: record actual quoted units and set a stop limit rather than guessing a universal dollar price. A manual sequence is an equally valid production route; generation is not required for learning or approval.",
    example:
      "A locked-camera greeting can use a drawn start pose and four-key paper sequence. If an eligible service supports an input image, an adult may compare that route, but a request for a precise ending pose remains unsupported until the interface is verified. Stop after the planned test budget and use the drawn fallback if identity drifts.",
    adult:
      "Create a capability/eligibility check record for one optional service at actual use time, plus a three-shot test plan with duration targets, identity/camera controls, cost-unit estimate and a stop rule. Produce or draw one small test before scaling.",
    young:
      "Direct three shots with numbered paper frames, start/end poses and camera notes. Compare your plan to the brief without entering a restricted service.",
    shared:
      "Check whether each required control is documented, uncertain or unsupported. Replace any unsupported dependency with a manual plan before spending.",
    question:
      "Does image-to-video support prove that a precise last-frame control is available?",
    answer:
      "No. Each control must be checked in the actual selected service/model/interface.",
    criteria: [
      "Workflow controls and eligibility/rights are verified at use time or explicitly unknown.",
      "Test budget includes retries and a stop rule without fabricated prices.",
      "Shot plan has an original/manual alternative with measurable start/end requirements.",
    ],
    deliverable: "Video capability/budget checklist and controlled shot test",
  },
  {
    id: "video-selection",
    task: 22,
    lessonId: "day-16",
    title: "Select and organize a usable multi-shot sequence",
    teach:
      "Review files, not just thumbnails. Inspect the actual duration, resolution, aspect ratio and frame rate, then watch normal playback and sample first/middle/last frames for identity, contacts, camera and environment drift. Keep experimental, rejected and approved-for-this-use states separate. Record selection reasons against the shot brief and preserve failures; do not approve a clip merely because it is technically sharp. Plan handles around intended cuts so a performance can be trimmed without losing anticipation or settle. Combining clips requires entry/exit pose, prop state, screen direction and light continuity. A beautiful clip that changes the story’s object may be less useful than a simple drawn shot. If the source rate differs from the timeline, decide deliberately how the external editor interprets it and test playback rather than renaming metadata.",
    example:
      "Shot02 has a clean first frame but the lamp vanishes halfway through. Mark it Revise/Reject with a timestamp; do not select it on the thumbnail. A drawn replacement with a consistent grip can cut between Shot01 and Shot03 while preserving the story and meeting the same sequence requirement.",
    adult:
      "Organize three-to-five generated or age-safe equivalent shots into a scene manifest with source IDs, measured properties, selection reasons and edit order. Include rejected attempts, continuity notes and one repaired or manually replaced shot.",
    young:
      "Number paper-shot strips and choose the clearest order. Check the same character and prop state at each cut; label the result as a paper sequence unless a real video is exported.",
    shared:
      "Watch or rehearse the whole sequence without explanation. Mark the first discontinuity and test a shorter action, different cut or manual replacement.",
    question:
      "Can a clean thumbnail establish that a clip is production-usable?",
    answer:
      "No. Review temporal consistency, actual file properties and continuity in the intended sequence.",
    criteria: [
      "Scene manifest includes actual file properties or honestly labeled paper equivalents.",
      "Selection reasons and timestamped rejection/repair evidence match the brief.",
      "Three-to-five shots form a coherent scene with tracked cut continuity.",
    ],
    deliverable:
      "Organized multi-shot scene, clip manifest and selection/rejection log",
  },
  {
    id: "editing-assembly",
    task: 23,
    lessonId: "day-19",
    title: "Build a causal rough cut and refine its rhythm",
    teach:
      "Create an external-editor project with deliberate frame size and time base before importing approved media. Organize bins and relinkable folders, preserve originals and save versioned native projects. Put dialogue, picture, effects and music on separate tracks. Trim changes source in/out points; split divides a timeline item; ripple edits can close time and shift later sync, so inspect downstream cues. Begin with cuts and clear action order. A match cut connects a visual or action relationship; montage compresses selected events; neither substitutes for a missing causal beat. In a J-cut the next shot’s audio begins before its picture; in an L-cut the previous audio continues after the picture changes. Use them for attention and reaction, not to hide unintelligible words. Review pauses and eyelines before adding decorative transitions.",
    example:
      "Tavi hears Oto call before the edit reveals Oto (J-cut), then Oto’s reply continues over Tavi’s reaction (L-cut). A ripple trim that removes two seconds also moves the lamp sound cue; the editor checks and repairs it instead of assuming sync survived.",
    adult:
      "Assemble a complete original 30–60 second rough episode in an external editor. Keep an edit decision list, demonstrate trim/split and one motivated J/L or match cut, then compare a revised pacing pass against viewer feedback.",
    young:
      "Make a numbered paper timeline with separate dialogue/effect strips. Move one cut to reveal a reaction earlier; adult operates the editor if available. Keep rendered export explicitly outstanding if only paper is possible.",
    shared:
      "Watch without sound for visual causality, then listen without picture for dialogue logic. Record a timestamp and revise the cut responsible for confusion.",
    question: "What distinguishes a J-cut from an L-cut?",
    answer:
      "A J-cut starts the next shot’s audio before its picture; an L-cut lets the previous shot’s audio continue after the picture changes.",
    criteria: [
      "Complete30–60second assembly preserves source organization and declared project settings.",
      "Motivated cuts/trims and a documented pacing revision retain sync and causality.",
      "Native project plus actual review export are present or missing outputs are explicitly listed.",
    ],
    deliverable:
      "Versioned rough/fine cut, edit decision list and viewer revision log",
  },
  {
    id: "editing-finish",
    task: 23,
    lessonId: "day-20",
    title: "Finish picture, sound, captions and a review export",
    teach:
      "Correct exposure and white balance between adjacent shots before applying a creative grade. Do not use colour effects to hide identity or geometry defects. Compositing combines layers; a mask selects an area; chroma key removes a chosen colour but needs clean edges, spill control and suitable source lighting. Test edges in motion, not only on a still. Add only effects that serve the story and retain editable sources. Titles and credits need readable duration, safe placement and accurate attribution. Captions must reflect the actual spoken words, speaker context where necessary and timed display; automatic text requires correction. Rendering creates playable media, while the project file stores edit instructions. Export a review copy, watch the entire file, and inspect beginning/end, audio, sync, captions, edge artifacts and compression. A successful render progress bar is not a quality review.",
    example:
      "A keyed lamp glow has a green fringe around the character. Tightening the mask removes the fringe but cuts off a hand, so the repair is rejected. A softer manual matte works for this shot. Final captions are repositioned after the vertical reframe instead of assuming horizontal placement is safe.",
    adult:
      "Finish the episode with consistent shot colour, a justified layer/mask or clean no-VFX decision, balanced audio, corrected captions and credits. Export a playable review file and log full-file defects before a new version.",
    young:
      "Proofread dialogue captions and draw safe title/credit placement. Compare two adjacent frame colours and report a visible mismatch; no complicated effect is required.",
    shared:
      "Review the actual exported file, not only the timeline. One checks picture/edges, the other captions/audio; swap and retain a correction log.",
    question: "Does a saved editor project equal a playable exported episode?",
    answer:
      "No. The project needs source media and an actual render/export; review that exported file.",
    criteria: [
      "Colour/audio/captions/credits are reviewed against the actual episode.",
      "Masks/keying/effects are justified and checked in motion or intentionally omitted.",
      "Playable export and full-file QA identify repairs and preserve editable sources.",
    ],
    deliverable:
      "Polished30–60second review export, native project and finishing QA",
  },
  {
    id: "delivery-reframe",
    task: 24,
    lessonId: "day-20",
    title: "Reframe horizontal and vertical versions deliberately",
    teach:
      "Duplicate the edit before creating another aspect ratio. A horizontal1920×1080 and vertical1080×1920 canvas have the same pixel count but different framing needs; blindly centre-cropping can remove the listener, a prop or a caption. Recompose shot by shot, move text and consider a different cut where a wide two-shot cannot survive. Keep aspect ratio distinct from resolution and frame rate. Preserve a deliberate timeline rate rather than assuming a higher FPS creates better animation. Check line/text readability at the actual small-screen viewing size. Thumbnail design has its own frame and should truthfully represent the original film without copying famous characters or misleading scenes. Platform UI overlays and accepted codecs/sizes can change; verify the actual destination’s current specification at delivery time, not a remembered universal rule.",
    example:
      "A wide workshop shot places Tavi left and Oto right. The vertical version cuts to medium singles with matching eyelines instead of cropping both halfway. Captions move above the intended safe lower area and are tested on a phone-size display. The key lamp remains visible in both versions.",
    adult:
      "Create separate horizontal and vertical exports with measured resolution/FPS/duration and shot-by-shot reframe notes. Produce one original thumbnail per format and test captions and key actions at small size.",
    young:
      "Draw wide/tall frames around the same story panel. Redesign rather than crop off a face or prop; move the caption cards and compare readability with a partner.",
    shared:
      "Watch both versions and retell the same story. Identify any meaning lost by reframing and revise framing or cut order.",
    question:
      "Does matching pixel count make two aspect-ratio versions compositionally interchangeable?",
    answer:
      "No. Different shapes require shot-by-shot reframing, caption placement and sometimes different cuts.",
    criteria: [
      "Both actual exports preserve key actions, eyelines and readable text.",
      "Measured dimensions/FPS/duration and small-screen QA are recorded.",
      "Original thumbnails and destination-specific requirement check are retained without implying platform approval.",
    ],
    deliverable:
      "Horizontal/vertical episode pair with reframe and thumbnail notes",
  },
  {
    id: "delivery-package",
    task: 24,
    lessonId: "day-20",
    title: "Package, inspect and hand off the final files",
    teach:
      "A delivery package includes playable files, captions, thumbnails, credits/rights information, version notes and enough project/source references to reproduce the export. Name versions consistently and distinguish approved-for-review from published. Container and codec are different: MP4 is a container while H.264 is a video codec; a filename extension does not prove the stream settings. Compression reduces size with possible artifacts, especially on text, gradients and fast movement. Compare actual encodes at delivery size; do not treat a large file as automatically high quality. Check full-file duration, dropped/frozen frames, start/end trims, audio channels, caption timing and spelling on more than one playback device where possible. The planning form below validates entered metadata and missing QA declarations only; it does not inspect a file, clear rights or certify platform compliance. Adult controls any external upload and reviews privacy for the younger learner.",
    example:
      "courier_ep01_horizontal_v003.mp4 and courier_ep01_vertical_v003.mp4 share a version note but have separate measured dimensions and QA observations. A native editor file and raw assets are archived separately. A wrong codec discovered in media inspection triggers a new export even though the extension looks correct.",
    adult:
      "Build the two-format package and archive a reproducible project/source manifest. Compare two compression settings, inspect actual stream metadata and complete full playback/rights/caption QA before a human release decision.",
    young:
      "Make a paper package checklist and proof filenames, captions and credits with an adult. No public upload is required; private playback is enough for the exercise.",
    shared:
      "Pretend to receive the package without explanation. Open every promised item, note missing sources or confusing versions and request a specific correction before approval.",
    question:
      "Can the .mp4 filename alone prove which codec the file contains?",
    answer:
      "No. Inspect the actual media streams; extension and container do not establish the codec or export quality.",
    criteria: [
      "Two-format package includes actual files, captions/thumbnails/credits and version/source manifest.",
      "Full playback and metadata/compression checks identify evidence and corrections.",
      "Rights/privacy and release decision remain explicit human checks, not form-generated approval.",
    ],
    deliverable:
      "Versioned two-format delivery package, archive manifest and final QA log",
  },
];
