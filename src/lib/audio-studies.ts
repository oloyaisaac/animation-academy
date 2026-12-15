import type { DesignStudy } from "./design-studies";
export const audioStudies: DesignStudy[] = [
  {
    id: "voice-profiles",
    task: 19,
    lessonId: "day-18",
    title: "Three original voice identities and performance directions",
    teach:
      "Design a voice from the character’s intention, relationship and speaking habits rather than imitating a celebrity, accent stereotype or recognizable private person. Describe comfortable pitch range qualitatively, resonance, pace, articulation, pause pattern and emotional range; do not force a performer into strain. A profile is a starting agreement, not a rigid filter that erases acting. Dialogue is addressed to someone for a purpose: asking, reassuring or concealing a mistake changes delivery. Narration guides attention differently from conversation and should not merely describe every visible action. Record the same neutral and emotional test lines for each character to compare distinctiveness and consistency. No generated voice or cloned identity is required. Consent to record is separate from permission to upload, clone, publish or commercially reuse; obtain explicit scope and respect withdrawal arrangements before production.",
    example:
      "Original cast: Tavi speaks warmly but rushes when worried; Oto uses measured phrases with a pause before offering help; Pip uses short precise sentences and a curious rising question. All say “The lamp is ready” while reassuring a friend, then while admitting uncertainty. Differences come from tactics and rhythm, not copying an actor.",
    adult:
      "Create three original voice profiles with performance ranges, pronunciation notes, consent/use boundaries and two test lines each. Record consenting adult performances or direct offline read-throughs; compare takes and preserve raw originals.",
    young:
      "Invent three fictional speaking styles and read them comfortably without shouting or strain. Adult supervises any recording; do not upload a minor’s voice to a service. Written direction and live read-through are valid alternatives.",
    shared:
      "Listen without seeing character labels and describe the intention and distinguishing rhythm. Revise a profile that relies only on pitch or stereotypes.",
    question:
      "Does permission to record a voice automatically include permission to clone or publish it?",
    answer:
      "No. Recording, upload, cloning, publication and commercial use require appropriately scoped consent and rights.",
    criteria: [
      "Three original profiles describe distinct habits, intentions and comfortable performance ranges.",
      "Test lines/takes or explicitly labeled read-through evidence demonstrate the differences.",
      "Consent, attribution, permitted uses and revision notes are recorded without impersonation.",
    ],
    deliverable:
      "Three original voice profiles and consent-aware performance comparisons",
  },
  {
    id: "voice-recording",
    task: 19,
    lessonId: "day-18",
    title: "Record, select and edit consistent dialogue takes",
    teach:
      "Prepare a quiet space with soft surfaces and remove controllable noise before recording; software cannot reliably rescue every echo or clipped take. Use a consistent comfortable microphone position and test normal speech plus the loudest planned line. Monitor recording input levels and leave headroom. Lowering speaker playback volume does not repair an overloaded recording or change export gain. Record a little room tone and silence around each take, then slate character, line and take number. Compare intelligibility, performance, mouth noise and consistency, not just loudness. Trim conservatively, use short fades at edit boundaries when needed and preserve breaths that support acting. Keep raw takes, edited dialogue and mix exports separate. Generated speech is optional: adult must verify the specific service’s current eligibility, region, costs, consent and output terms; no claim here verifies a service or guarantees emotional control.",
    example:
      "A take with convincing emotion but audible digital clipping is marked for rerecording, not “fixed” by reducing playback volume. Tavi_line02_take03.wav stays untouched; a separate edited version removes an accidental chair squeak between phrases while preserving the actor’s intentional pause.",
    adult:
      "Record three takes per character test line, choose one with a written reason, and make an edited dialogue track with raw-file references and settings. Document microphone/distance/room changes and compare on headphones and a small speaker.",
    young:
      "With adult permission, listen to two comfortable read-throughs and choose the clearer one. Mark pauses on paper; a recording is optional and private by default.",
    shared:
      "Act as director and performer in turn. Give actionable feedback such as “pause before the request” rather than “be better”, then compare the new take.",
    question:
      "Does turning down playback volume remove clipping already recorded in the source?",
    answer:
      "No. It only changes monitoring loudness; rerecord a clipped source where possible.",
    criteria: [
      "Take log and source/edit versions preserve raw performances.",
      "Selection considers intention, clarity, clipping and consistency with profile.",
      "A repeatable recording setup and specific direction/retest are documented.",
    ],
    deliverable:
      "Versioned dialogue take log, selected performances and edited track",
  },
  {
    id: "lip-sync-chart",
    task: 20,
    lessonId: "day-18",
    title: "Build a listening-led mouth chart and exposure sheet",
    teach:
      "A phoneme is a speech sound category; a viseme is a visible mouth configuration that may correspond to several sounds. Mouth drawings do not map one-to-one to spelling or every phoneme. Begin with neutral/rest, closed lips for M/B/P, a broad open vowel, a narrower vowel, rounded lips and an F/V contact option, adapted to your character and language. Listen to the actual approved performance, mark phrase starts, stressed vowels, closures and pauses, then assign visible shapes around those events. Coarticulation blends neighbouring sounds; changing a mouth on every letter creates chatter. Keep jaw attachment and face landmarks stable, and let brows, gaze and head acting support the line rather than turning the face into a mechanical sound meter. Frame positions come from the chosen time base; a millisecond estimate rounded to a frame needs playback review.",
    example:
      "Original line “Mira, bring my blue lamp” contains several visible closures. The spelling is not the timing chart: locate them in the actual recording. In a simplified practice chart, a closed pose at frame 6 and an open stressed vowel at frame 9 are hypotheses to test, not universal timings for that sentence.",
    adult:
      "Create six original mouth shapes and a frame-numbered exposure sheet for a consenting two-line recording. Mark audible closures, vowel holds and rests; compare listening-only timing with the first picture pass.",
    young:
      "Draw six mouth cards for an original character. Say a short line comfortably and point to closed/open/rounded cards; adult helps map selected moments to numbered paper frames.",
    shared:
      "Watch the same mouth pass at normal speed, then compare key closures while listening. Keep the recording fixed while revising the drawing timing.",
    question:
      "Should lip-sync change to a new mouth drawing for every written letter?",
    answer:
      "No. Listen to speech timing and group visible shapes; spelling is not a frame-by-frame mouth chart.",
    criteria: [
      "Original mouth chart retains construction and distinguishes phoneme from viseme.",
      "Exposure sheet is tied to actual audio or clearly labeled live timing rehearsal.",
      "Closures, stressed vowels and pauses are tested in playback, not inferred only from spelling.",
    ],
    deliverable:
      "Original mouth chart, dialogue exposure sheet and first sync pass",
  },
  {
    id: "lip-sync-repair",
    task: 20,
    lessonId: "day-18",
    title: "Correct a two-character conversation by listening and watching",
    teach:
      "Keep approved dialogue fixed while correcting picture timing; moving audio casually can break the edit and partner reaction. Review lip-sync at normal speed first, then step around a closure or emphasized vowel. If the mouth is early, compare the audible event and planned frame before shifting drawings; if all events drift progressively, inspect mismatched frame/sample rates or timeline settings rather than offsetting each word. A permanently open mouth, random flutter, missing rests and changing teeth are different problems. Automated sync may provide a rough pass only when an eligible tool actually supports the source language, character style and intended use; manual correction and rights checks remain necessary. In a two-character exchange, include listening reactions, eye lines, turn-taking and a stable mouth for the silent character. Do not animate every syllable equally or erase emotional acting while chasing technical alignment.",
    example:
      "Tavi asks “May I borrow the lamp?” and Oto replies “Bring it back by dusk.” The first pass makes Oto talk during Tavi’s line. Repair the speaker assignment, then inspect the B closure in “Bring” and the silent listening pose. Preserve the original audio and save the corrected picture as a new version.",
    adult:
      "Produce a two-character synchronized exchange with at least two lines each. Save rough and corrected passes, timestamp three defects and record whether each correction changes drawing, exposure, speaker assignment or timeline settings.",
    young:
      "Use paper mouth cards or a simple flip sequence for two original characters taking turns. Keep the listener’s mouth at rest; adult records or performs the lines privately.",
    shared:
      "Watch without labels and identify who speaks, whether closures align and whether the partner reacts believably. Record one technical and one acting revision.",
    question:
      "What should you check if lip-sync becomes progressively farther out of time?",
    answer:
      "Check time-base or rate mismatches and source interpretation, not just a constant mouth offset.",
    criteria: [
      "Two-character exchange preserves correct speaker assignment and listener reactions.",
      "A/B sync passes document three timestamped defects and justified repairs.",
      "Actual playback or clearly labeled paper rehearsal is retained; automatic output is not assumed correct.",
    ],
    deliverable:
      "Two-character synchronized conversation and manual-correction log",
  },
  {
    id: "sound-palette",
    task: 21,
    lessonId: "day-18",
    title: "Design the scene through sound, silence and safe foley",
    teach:
      "Make a cue sheet before collecting audio: dialogue carries words, foley follows performed actions, sound effects communicate events, ambience establishes space and music shapes emphasis. Silence or reduced background can make a small action important. Choose perspective deliberately: a near lamp switch should not sound like a distant explosion. Record only safe ordinary objects with permission; never stage dangerous impacts, falls or electrical experiments. Layering is useful when each layer has a job, not when more sounds simply mask the scene. A library labelled “free” is not a licence: record source, creator, exact asset licence/version, attribution, commercial/adaptation limits and retrieval date. Unknown rights mean replace or seek permission, not approve. Original self-recorded sound also requires rights and consent for people or protected material captured in the background.",
    example:
      "The original workshop scene uses a soft paper rustle for the parcel, a safe wooden tap for a latch, quiet room ambience and a short original hummed-free instrumental note played with owned materials or omitted. A copyrighted song audible from a nearby radio invalidates an otherwise original foley recording until replaced.",
    adult:
      "Build a complete cue sheet for a 30–60 second scene. Record or legally source dialogue, three safe foley/effects, ambience and optional music; keep source/licence evidence and explain the purpose and timing of each cue.",
    young:
      "Choose three safe household objects with adult approval and describe imagined sounds on paper or record privately. Match each to an on-screen action without dangerous demonstrations.",
    shared:
      "Listen without picture and describe the space and events. Remove a redundant cue or use silence to clarify the main action.",
    question:
      "Does a “free download” label prove commercial reuse is permitted?",
    answer:
      "No. The specific asset licence and all applicable rights must be checked and recorded.",
    criteria: [
      "Cue sheet covers dialogue/effects/ambience and optional music with intentional silence.",
      "Safe sources and asset-specific rights/attribution are documented.",
      "Sound perspective and timing support the scene rather than overwhelm it.",
    ],
    deliverable: "Complete scene sound palette, cue sheet and rights ledger",
  },
  {
    id: "sound-mix",
    task: 21,
    lessonId: "day-18",
    title: "Mix for clarity, sync and reliable playback",
    teach:
      "Organize dialogue, effects, ambience and music on separate tracks. Balance around intelligible dialogue, then add the minimum supporting sound. Clip gain adjusts a source before other processing; track automation changes level over time; fades can prevent abrupt edits but cannot restore clipped samples. Noise reduction trades noise for possible metallic artifacts, so test gently against the raw source. Avoid normalizing every source to the same peak: perceived loudness, spectrum and role differ. Watch for overload at each stage and listen at safe levels on headphones and a small speaker. Sample rate describes audio sampling, while video FPS describes image timing; do not confuse them. Keep a lossless source/mix master when practical and create a separate delivery encode in the destination’s required format. Loudness/true-peak limits depend on the actual destination; no universal numeric target is asserted here. Final mastering includes full-file listening and sync checks, not merely a loud waveform.",
    example:
      "A lamp latch effect masks the word “bring”. Reduce and retime that effect rather than raising all dialogue until it clips. A short ambience crossfade hides an edit boundary; a comparison against the raw voice reveals over-aggressive denoising, so the cleaner-sounding but metallic version is rejected.",
    adult:
      "Mix the complete scene with separate tracks, automate one masking cue and compare raw/processed dialogue. Save lossless and delivery copies, document actual rates/formats, and review full playback for sync, overload and transitions.",
    young:
      "Use a paper track map and take turns performing dialogue/effects quietly. Mark where a sound is too loud or late and retest; adult operates editing software if available.",
    shared:
      "Do blind A/B listening on two playback devices at comfortable volume. Log the exact timestamp of an unclear word, abrupt transition or sync error and repair it.",
    question:
      "Should every audio source be normalized to the same peak regardless of role?",
    answer:
      "No. Balance for intelligibility and intended role; equal peaks do not imply equal perceived loudness or a good mix.",
    criteria: [
      "Separate sources and automation preserve dialogue clarity without overload.",
      "Raw/processed comparisons and transition/sync repairs are documented.",
      "Complete exported mix is checked on two devices with format/rate and remaining issues recorded.",
    ],
    deliverable: "Complete scene sound mix, source tracks and playback QA log",
  },
];
