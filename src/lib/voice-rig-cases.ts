import type { WorkedCase } from "./worked-cases";
export const voiceRigCases: WorkedCase[] = [
  {
    id: "original-voice-profiles",
    title:
      "Three original character voices: profiles, recordings and honest performance limits",
    lessonIds: ["day-18"],
    overview:
      "Three actual non-cloned local synthetic voice samples make the existing voice-direction lessons inspectable: Mira, Pip and Neri have original text and different pitch/pace settings. The profiles distinguish intended performance from the robot speech actually produced. Listen, compare with the two-character synchronized conversation, then record or draw your own safe alternative. No commercial service, real-person cloning or actor-quality claim is involved.",
    artifacts: [
      {
        title: "Three complete voice profiles and sample comparison",
        body: `MIRA: quick clauses, high attention to completion, then a softened request for shared help. Text: “One seed. One route. Before the bell. Will you take the other side?” Local synthetic settings: English voice, pitch48,160words/minute. PIP: measured practical offers, not a moralising lecture. Text: “Room for two and a small light. We can leave when you are ready.” Settings:pitch32,130words/minute. NERI: precise curious questions that expose a practical cost. Text: “We can test the beacon from here. Who keeps this lamp working when you are away?” Settings:pitch62,145words/minute.

All are original characters and locally synthesized, not performer impersonations. Different settings distinguish the examples but do not guarantee nuanced intention. Listen to the first/last clause, pause length, intelligibility and whether pace conceals a word. The samples sound robotic; use them as timing/consistency controls, not a promise of natural acting. A real directed take may need retakes and edited silence even when the generator reads every word correctly.

Narration versus character: a narrator can describe information the camera does not show; these samples are character dialogue with an objective. Do not cover every visual action with redundant narration. Compare the existing8.56second synchronized Mira/Pip conversation against these isolated samples: same identity goal, different sentence intention. Preserve source audio and recording settings when assembling a new scene rather than attempting to clone a favourite actor.`,
      },
      {
        title: "Recording, editing, consent and review experiment",
        body: `For a human alternative, adult sets up an eligible offline recorder and obtains explicit permission for recording, editing, storage, audience, reuse duration and whether any AI processing is allowed. Default no voice cloning; a general performance permission is not cloning consent. A younger collaborator may use paper timing/viseme cards, private adult-supervised recording with permission, or listen to the supplied synthetic samples without an account. Never require a child to register for an age-ineligible voice service.

Record a short room sample and two takes at a comfortable distance, monitor for clipping and background noise, keep input gain distinct from playback volume. Save the unprocessed take and a new edited version. Trim unwanted silence without chopping consonants; compare noise reduction against metallic artifacts. Place dialogue/SFX/music on separate tracks, leave headroom and listen on speaker/headphones. Normalising a clipped recording does not repair the flattened peaks. Existing clean/clipped foley is an actual waveform comparison for that principle, not a reason to clip a learner's voice.

Worked evidence: profiles.json records actual WAV durations/sample rate/settings/digests and original text, not imaginary human approvals. Save your review with one timestamped observation, intended change and exact take/version. If a target request for a softer final clause is not realised by the synthetic robot, report that failure and use a new human/manual timing take or a different eligible workflow; do not relabel the intended direction as achieved performance.`,
      },
    ],
    media: [
      ...["mira", "pip", "neri"].map((name) => ({
        src: `/examples/voice-profiles/${name}-sample.wav`,
        kind: "audio" as const,
        title: `${name} original synthetic voice sample`,
        caption:
          "Original text, local non-cloned synthetic robot speech; transcript and intended direction are in the profile.",
      })),
      {
        src: "/examples/voice-profiles/profiles.json",
        kind: "download",
        title: "Three voice profiles with transcripts/settings/hashes",
        caption:
          "Actual sample metadata, consent scope and performance limitations.",
      },
    ],
    adult:
      "Record or direct two consented takes of an original line, compare with the synthetic timing control, and retain raw/edited/mixed versions plus one timestamped performance and one technical review.",
    young:
      "Listen to the supplied original robot voices, point to a word that needs a pause, and create paper mouth/gesture timing cards. Optional private recording only with adult setup/permission; no account or cloning required.",
    shared:
      "Read each intended direction, then listen without assuming it was achieved. Record one actual difference between intention and output and agree on a bounded retake/re-timing test.",
    criteria: [
      "Three original profiles link actual audio, transcript, settings and distinct intended character objectives.",
      "Performance review distinguishes observed robot limitations from the requested acting direction.",
      "Source/consent/edit/mix versions and a practical repair are explicit, with no real-person cloning or child-account requirement.",
    ],
    transfer:
      "If Pip speaks quickly because the boat is about to depart, which aspects of voice identity should remain and which tempo choices can change? Produce two short takes or a marked paper performance score and justify a pause.",
  },
  {
    id: "blender-rig-deformation",
    title: "Native Blender lamp and actual two-bone deformation test",
    lessonIds: ["day-22"],
    overview:
      "A real editable Blender4.2 project progresses from original lamp primitives/materials through camera/light rendering to a two-bone weighted ribbon. The source was saved and reopened in actual Blender Python, and evaluated vertex movement plus rest/bent renders were checked. This modest rig demonstrates rest/pose/weight concepts; it is not a full anatomical character rig or learner GPU/desktop compatibility certification.",
    artifacts: [
      {
        title: "From interface and primitives to rest, pose and deformation",
        body: `Start with viewport navigation, selection and the Outliner; identify the lamp base/stem/shade, camera, area light, rig and mesh by name. In Object Mode move/rotate/scale an object and undo. Editing mesh vertices in Edit Mode changes the shape, not merely the object's placement. Lamp primitives are separate original cylinders/cone with teal/ochre materials. Frame the actual camera and render; a viewport preview is not the finished light/material result.

The two bones, Base and connected Tip, are created in Armature Edit Mode with a shared hinge. Pose Mode rotates Tip while preserving the rest structure. Frames1/12/24 are rest/bend/rest; the saved action contains three rotation channels. Object Mode moves the entire rig and must not be confused with a local bone pose. Select the segmented ribbon mesh and inspect its actual Armature modifier and Base/Tip vertex groups. Hinge rows blend weights across0.85..1.15height; points near the top follow Tip. Skinning is not proven merely because a bone animates.

Actual acceptance evaluates an original mesh vertex at frame1and12after modifiers: displacement must exceed0.5units. The first executed test rotated the bone on its own length axis, producing a twist and only0.16unit movement rather than the intended bend. The unchanged displacement assertion correctly failed. Correction: rotate around the bending Xaxis; regenerate/save/reopen/evaluate/render. Current native artifact passes with roughly1unit of displacement. This is a real observed troubleshooting case, not an invented successful first run.`,
      },
      {
        title: "Progressive exercise, native handoff and limits",
        body: `Exercise1: reproduce a lamp from primitives, name objects, assign materials and render one camera still. Exercise2: key a lamp/object transform and compare timing in Dope Sheet/Graph Editor; existing native First Light bounce also exposes location/squash channels. Exercise3: duplicate this two-bone ribbon and deliberately assign hinge vertices rigidly to Base, compare the resulting kink/limited deformation, then restore blended weights in a new version. Exercise4: pose the native ribbon in a new short scene with the cleared layered background as reference/texture only after checking UV/scale/material use; importing an image does not turn it into a3Dworld.

Keep native .blend, source script, rest/bent PNGs and acceptance.json separate. The native file contains an internal readme; no external texture path is required. Actual CPU render/save/reopen checks do not prove that every learner machine meets requirements or that this schematic is intermediate character animation mastery. On a low-powered machine use the included renders, a paper two-hinge puppet or a smaller test before attempting more complex scenes.

Krita remains the companion route: original layered paint/animation KRA, separate-process read/save/reopen/pixel proof and PNG/frame sources are already supplied in Worked Examples. OpenRaster environment layers are explicitly interchange, not renamed native KRA. Use original source layers and short shot segments; retain editable source before a video export. Avoid turning on onion-skin ghosts in final export—the earlier native test found that actual defect and fixed it without relaxing pixel tolerances.`,
      },
    ],
    media: [
      {
        src: "/examples/rig-lab/lamp-two-bone.blend",
        kind: "download",
        title: "Editable native Blender lamp/two-bone rig",
        caption:
          "Actual Blender4.2 save/reopen/deformation-tested project; not a full character rig.",
      },
      ...["rest", "pose"].map((state) => ({
        src: `/examples/rig-lab/rig-${state}.png`,
        kind: "image" as const,
        title: `Actual CPU render: ${state}`,
        caption:
          "Rendered from the reopened native Blender scene, not a mock screenshot.",
      })),
      {
        src: "/examples/rig-lab/acceptance.json",
        kind: "download",
        title: "Blender actual rig deformation/render acceptance",
        caption:
          "Bone/channel/frame/displacement assertions and native file digest.",
      },
    ],
    adult:
      "Open the native scene, inspect modes/modifier/groups, reproduce one weighted bend and an actual failed-weight repair. Retain rest/posed output and explain a measured deformation rather than only counting keys.",
    young:
      "Use the two supplied rendered states and a safe paper two-hinge ribbon to explain whole-object movement versus a joint pose. Adult-guided offline Blender is optional if hardware permits; no online account or purchase.",
    shared:
      "Exchange a handoff with exact object/bone/mode/frame names. Try it from the saved native source or paper equivalent, record one ambiguous instruction, and revise before adding a complex character.",
    criteria: [
      "Primitive model/material/light/camera and keyed rest/pose states are actually present in the native file.",
      "Evaluated deformation and rest/bent renders prove skinning movement beyond mere bone/channel existence.",
      "A failed axis test and corrected native output document diagnosis, unchanged assertion and honest scope.",
    ],
    transfer:
      "If moving the whole rig changes its location but the ribbon stays behind, which parent/modifier/object-reference checks would you perform before repainting weights? Test one deliberately broken copy and document the smallest repair.",
  },
];
