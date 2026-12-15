import type { Lesson } from "./curriculum";
export type LearningResource = {
  kind: "Documentation" | "Book reference" | "Professional example";
  id: string;
  title: string;
  creator: string;
  url: string;
  lessonIds: string[];
  purpose: string;
  verified: string;
  scope: string;
  observe: string;
  adult: string;
  young: string;
  shared: string;
  question: string;
  answer: string;
};
export const learningResources: LearningResource[] = [
  {
    kind: "Documentation",
    id: "krita-animation-manual",
    title: "Animation with Krita",
    creator: "Krita documentation contributors",
    url: "https://docs.krita.org/en/user_manual/animation.html",
    lessonIds: ["day-1", "day-2", "foundation-walk", "day-22"],
    purpose:
      "Plan small frame-by-frame studies, storyboards and an animatic before detailed drawing.",
    verified: "2026-12-14",
    scope:
      "Official public manual page retrieved. Workflow and memory-planning sections read; later walk-cycle section not fully reviewed in this check. No installation or regional download test.",
    observe:
      "Notice the separation between a native animation project, short clips and assembly in an external editor. The beginner12 FPS/800×450 suggestion is a small-test starting point, not a universal delivery standard.",
    adult:
      "Plan two short shots with a realistic memory limit. Save a native project and a separate exported sample, then explain why both matter.",
    young:
      "Draw eight numbered paper frames and a folder map; no installation or account needed.",
    shared:
      "Swap the plan and identify one place to split a long sequence before committing to detailed drawing.",
    question:
      "Does the manual recommend treating a long film as one enormous in-memory Krita animation?",
    answer:
      "No. Plan shorter clips and assemble them in an editor; retain sources and backups.",
  },
  {
    kind: "Documentation",
    id: "krita-onion-skin",
    title: "Onion Skin Docker",
    creator: "Krita documentation contributors",
    url: "https://docs.krita.org/en/reference_manual/dockers/onion_skin.html",
    lessonIds: ["day-22", "foundation-walk", "foundation-pendulum"],
    purpose:
      "Compare neighbouring drawings to find spacing, volume and arc problems.",
    verified: "2026-12-14",
    scope:
      "Complete public manual page retrieved and read. UI behaviour may vary by installed version; no device compatibility test.",
    observe:
      "Previous/next drawings can be tinted independently. Opaque layer/background choices can prevent the expected onion-skin display. Tinted overlays do not replace normal-speed playback.",
    adult:
      "Compare one previous/next pair and diagnose a size change. Record the overlay settings and check the correction with overlays off.",
    young:
      "Layer two original paper drawings against a bright window only where safe, or compare them side by side; never look at the sun or require equipment.",
    shared:
      "One watches the silhouette while the other watches the tracked point’s spacing, then agree on one correction.",
    question:
      "Is a white opaque background the same as transparency for onion-skin drawing?",
    answer:
      "No. Check the animated layer and background settings; create an appropriate drawing layer rather than assuming white is transparent.",
  },
  {
    kind: "Documentation",
    id: "blender-animation-reference",
    title: "Animation & Rigging",
    creator: "Blender Manual contributors",
    url: "https://docs.blender.org/manual/en/latest/animation/index.html",
    lessonIds: ["day-22"],
    purpose:
      "Locate the official animation reference without beginning with advanced rigging systems.",
    verified: "2026-12-14",
    scope:
      "Public reference index retrieved and read. Links listed by the index are not all independently checked. This is a reference map, not a completed rigging tutorial.",
    observe:
      "Separate keyframes and playback from later armatures, constraints and drivers. Start with a simple object and one changing property, not a complete character rig.",
    adult:
      "Make a short study plan naming one property to animate and one advanced topic deliberately deferred.",
    young:
      "Draw a box in three positions on paper and label which position belongs to each frame.",
    shared:
      "Explain which task is animation and which is building controls for future posing.",
    question:
      "Must a beginner build a full character armature before learning what a keyframe does?",
    answer:
      "No. A simple object/property change is an appropriate first study.",
  },
  {
    kind: "Documentation",
    id: "blender-keyframe-reference",
    title: "Keyframes: Introduction",
    creator: "Blender Manual contributors",
    url: "https://docs.blender.org/manual/en/latest/animation/keyframes/introduction.html",
    lessonIds: ["day-1", "day-22", "foundation-pendulum"],
    purpose:
      "Connect a timed property value to interpolation and inspect what happens between keys.",
    verified: "2026-12-14",
    scope:
      "Complete public keyframe introduction retrieved and read. No claim that all linked editors or advanced handle modes have been taught.",
    observe:
      "A key stores a value at a time. Interpolation controls values between keys; extrapolation controls outside them. Automatic values can overshoot and still need inspection.",
    adult:
      "Compare linear and eased motion for one simple object, holding endpoints and duration constant. Save an annotated midpoint observation.",
    young:
      "Use three paper positions and choose whether equal-time gaps should be equal or change; explain the intended motion.",
    shared:
      "Predict a middle position before viewing the interpolation, then compare prediction and result.",
    question:
      "Does inserting two keys guarantee that the motion between them matches the intended acting?",
    answer:
      "No. Inspect interpolation, timing and intermediate positions; software does not supply the performance intention.",
  },
  {
    kind: "Documentation",
    id: "kdenlive-quick-start",
    title: "Quick Start",
    creator: "Kdenlive documentation contributors",
    url: "https://docs.kdenlive.org/en/getting_started/quickstart.html",
    lessonIds: ["day-10", "day-19", "day-20"],
    purpose:
      "Understand bins, timeline tracks, trimming, saving a project and rendering a playable output.",
    verified: "2026-12-14",
    scope:
      "Both public tutorial chunks read through Rendering. Page contains older screenshots and sample-media references. This check does not verify installer requirements, sample/media licences, pricing or regional access.",
    observe:
      "Saving a project records edit decisions but is not the same as exporting a playable movie. Use your own images and audio rather than assuming linked samples or music are cleared. Finishing one tutorial is not mastery.",
    adult:
      "Assemble three original storyboard images, trim one hold, save the editable project and a short export, then reopen both.",
    young:
      "Arrange three original paper panels, label their durations and show where a clean cut should occur; adult handles any installation.",
    shared:
      "Watch the exported sequence without explanation and identify one unclear beat. Change one duration and compare the two versions.",
    question:
      "Can a saved editor project be treated as the final video to send to a viewer?",
    answer:
      "No. Render/export the playable delivery file and retain the native project and source media separately.",
  },
  {
    kind: "Book reference",
    id: "openstax-acceleration",
    title: "2.4 Acceleration — College Physics 2e",
    creator: "OpenStax (publisher)",
    url: "https://openstax.org/books/college-physics-2e/pages/2-4-acceleration",
    lessonIds: ["foundation-weight", "foundation-pendulum", "day-1"],
    purpose:
      "Use a legally hosted textbook reference to distinguish velocity, acceleration and a change of direction.",
    verified: "2026-12-14",
    scope:
      "Official publisher-hosted chapter retrieved; opening definitions/vector discussion read. Later examples and linked chapters not fully reviewed. Public web reading succeeded; print prices, local connectivity and redistribution permissions not verified.",
    observe:
      "Acceleration changes velocity, which includes direction. Negative acceleration is not automatically slowing down: the chosen axis and direction of motion matter. This optional reference is not required algebra for the younger learner.",
    adult:
      "Draw equal-time position strips for speeding up and slowing down. State the direction convention and explain the changing gaps without claiming that mass alone changes free-fall acceleration.",
    young:
      "Use a paper dot moving in one direction with growing and shrinking gaps. Describe speeding up or slowing down in simple words; equations are optional.",
    shared:
      "Swap unlabeled strips and identify the evidence for a speed change. Compare your explanation with the chapter’s definition.",
    question: "Can an object accelerate while its speed stays constant?",
    answer:
      "Yes. Velocity includes direction, so a change of direction can produce acceleration even at constant speed.",
  },
  {
    kind: "Professional example",
    id: "spring-production-reference",
    title: "Spring — official production overview",
    creator: "Blender Studio; written and directed by Andy Goralczyk",
    url: "https://studio.blender.org/projects/spring/",
    lessonIds: ["day-4", "day-8", "day-9", "day-12", "day-21"],
    purpose:
      "See how concept art, model sheets, storyboard previews and production records connect in an actual animated short.",
    verified: "2026-12-14",
    scope:
      "Official project overview retrieved, including public descriptions/previews and article listings. Full film playback, complete assets, gallery access and subscription entitlements not verified. Do not assume every linked training item or production file is free.",
    observe:
      "The overview distinguishes character design, environments, boards and production logs. Study the kinds of decisions documented, not the copyrighted character shapes; do not download assets without checking their individual terms.",
    adult:
      "Create a production-document checklist for your own original greenhouse story, noting which decisions belong in design, boards and review logs.",
    young:
      "Invent an original creature and draw your own two views and one location; do not trace the film’s cast or copy its designs.",
    shared:
      "Explain how a model-sheet decision might affect a later shot, then record one dependency for your original project.",
    question:
      "Does access to a public film overview prove that all linked training and production assets are freely reusable?",
    answer:
      "No. Check access and the specific licence of each item; use original work when permission is unknown.",
  },
];
export function resourcesForLessons(lessons: Lesson[]) {
  const ids = new Set(lessons.map((l) => l.id));
  return learningResources.map((r) => ({
    ...r,
    lessonIds: r.lessonIds.filter((id) => ids.has(id)),
  }));
}
export function validateResourceBookmarks(value: unknown) {
  if (value === undefined) return;
  if (
    !Array.isArray(value) ||
    value.length > 1000 ||
    new Set(value).size !== value.length ||
    value.some((id) => typeof id !== "string" || id.length > 150)
  )
    throw new Error("Invalid saved resources");
}
