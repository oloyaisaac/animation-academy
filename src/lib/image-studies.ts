import type { DesignStudy } from "./design-studies";
export const imageStudies: DesignStudy[] = [
  {
    id: "image-production",
    task: 12,
    lessonId: "day-11",
    title: "From art brief to a production asset pack",
    teach:
      "Start from your own approved design and a shot requirement, not a random attractive result. Text-to-image describes a new image; image-to-image transforms an input; a reference workflow guides selected attributes only where the current tool supports it. These modes are not interchangeable and do not guarantee identity. Before any adult-operated generation, check the specific service’s current age eligibility, region, price/credits, retention and output rights. Younger learners use original paper or offline drawing alternatives. Block a portrait to test facial landmarks, then a full-body view including feet to test proportions and costume. Build pose and expression sheets one panel at a time if a requested multi-view sheet merges figures or changes identity. Keep background and prop studies separate before compositing. Preserve source files and export copies; never treat an unknown-resolution preview as a production master.",
    example:
      "Original Tavi repair-shop pack: front portrait, full-body neutral, three expressions, three poses, a lamp prop and an empty workshop background. A strong portrait does not excuse missing feet in the full-body view. A manually drawn pack meeting the brief is more usable than generated images that fail identity.",
    adult:
      "Create a manifest for ten original assets: portrait, full body, three expressions, three poses, prop and background. Record dimensions, purpose, source/reference version, actual workflow/settings if known, rights and QA outcome for each. Produce files over multiple sessions with a manual fallback.",
    young:
      "Draw the same ten assets on numbered paper sheets or offline layers. Keep head shape, clothes and colour placement fixed; label portrait versus full-body and leave action space in the background.",
    shared:
      "Exchange the pack and try to assemble one storyboard panel. Identify missing views, incompatible light or insufficient resolution; revise the weakest asset rather than merely adding more.",
    question:
      "Does an image reference guarantee that the output keeps the character’s identity?",
    answer:
      "No. Support and influence vary by service; every result needs comparison against the approved master.",
    criteria: [
      "Ten-asset manifest links actual original files or explicitly records missing items.",
      "Portrait/full-body/expression/pose/prop/background outputs pass the written brief and identity checks.",
      "Rights, dimensions, revision history and manual fallback are documented without invented settings.",
    ],
    deliverable:
      "Original character/environment asset pack and provenance/QA manifest",
  },
  {
    id: "image-refinement",
    task: 12,
    lessonId: "day-12",
    title: "Refine composition and light without losing the brief",
    teach:
      "Evaluate the image at delivery size and as a small thumbnail. First inspect subject readability, framing, horizon and standing space; then light direction, palette and material; only then inspect texture defects. Distinguish a local defect from a structural mismatch: repainting a finger cannot fix an impossible camera angle. Crop or redraw when that is more predictable than repeated generation. A mask-based edit is useful only if actually supported; protect unchanged areas and compare the result against the original because edits may alter supposedly untouched features. Upscaling cannot reliably reconstruct missing anatomy or prove new detail is correct. Keep a lossless or native source, save each experiment separately and record the single variable changed. Assess files at their actual resolution, not just in a browser preview.",
    example:
      "A workshop image has beautiful wood grain but a door too small for Tavi. Fix the scale blockout before polishing the surface. For an approved composition with a stray bolt, a small manual paint repair may be appropriate; compare nearby shadow and texture after editing.",
    adult:
      "Choose two pack defects: one structural and one local. Make A/B correction studies using redraw/crop or an eligible supported editing workflow. Record hypothesis, changed variable, identity/light checks and final-size comparison.",
    young:
      "Use tracing paper over your own drawing to test a better crop and a consistent shadow direction. Keep the original and explain which change made the action clearer.",
    shared:
      "Review the before/after blind against the same brief. Reject a repair that fixes one defect but changes costume, proportions or story information.",
    question:
      "Can extra texture detail compensate for a background with unusable character standing space?",
    answer:
      "No. Structural composition must support the shot before surface polish matters.",
    criteria: [
      "Structural and local defects are distinguished with visible evidence.",
      "A/B corrections retain identity and unchanged composition requirements.",
      "Final-size review, source preservation and remaining defects are recorded.",
    ],
    deliverable:
      "Two controlled asset-refinement comparisons and final-size QA notes",
  },
  {
    id: "identity-master",
    task: 13,
    lessonId: "day-13",
    title: "Lock the master before testing variation",
    teach:
      "Choose an original master deliberately and record its version. Define identity through measurable landmarks: head silhouette, eye spacing, head/body ratio, garment cut, colour placement and accessory attachment. Distinguish invariants from allowed pose, expression, camera and lighting changes. Compare every new image directly with the same master, not the latest variant, to avoid accumulated drift. Seeds only describe a random initialization within compatible software/model/settings; they do not lock identity across services or guarantee repeatability after updates. Reference conditioning, adapters or fine-tuning require actual documented support, appropriate input rights and service eligibility; never invent a control because a tutorial used it elsewhere. A manually constructed turnaround remains a valid reference pipeline.",
    example:
      "Tavi v1 has a crescent bag attached at the left hip and boots one half-head tall. A right-side camera view may obscure the bag but must not move its attachment to the other hip. A brighter light may change pixel values without changing the specified local-colour rule.",
    adult:
      "Create an invariant/allowed-change table and a master reference contact index. Set tolerances in drawing units where useful, annotate occluded landmarks and plan a four-angle by five-action test without changing the master mid-review.",
    young:
      "Circle five fixed traits on your own master drawing. Draw a turned view and mark which trait is hidden rather than missing; list three safe changes such as pose or expression.",
    shared:
      "Review an intentionally changed sketch and explain whether each difference is identity drift, lighting, perspective or permitted variation.",
    question: "Why compare every variant to the same approved master?",
    answer:
      "Comparing only to the previous variant allows small identity errors to accumulate unnoticed.",
    criteria: [
      "Versioned master and at least five fixed traits are explicit.",
      "Permitted variation, occlusion and actual supported controls are distinguished.",
      "Test plan separates angle/action changes and preserves rejected experiments.",
    ],
    deliverable:
      "Master identity specification and controlled twenty-variant plan",
  },
  {
    id: "identity-review",
    task: 13,
    lessonId: "day-14",
    title: "Review twenty variants without inventing approval",
    teach:
      "Use the twenty-slot review workbench below as a ledger, not an image generator. Each slot needs a real file or workspace asset reference, a comparison against the master and reviewer observations. Missing evidence must remain empty; a title alone is not an image. Check identity, proportions, clothes and face independently. “Revise” keeps a potentially useful experiment; “Reject” records an unusable one; “Approve” is a household reviewer’s documented decision, not independent certification. Lighting can legitimately change appearance, while misplaced features or changed garment construction fail identity. When an invariant changes, version the master and re-review affected outputs rather than retroactively pretending they passed. Twenty checked rows do not establish professional competence.",
    example:
      "Slot side/reach has Tavi’s bag on the wrong hip. Mark clothing/accessory identity false, set Revise and record a correction. Do not approve merely because the pose is appealing. A slot with no attached or traceable output cannot be reviewed as complete.",
    adult:
      "Produce or draw the twenty assigned views/actions. Review actual outputs against the master, attach traceable references and record pass/revise/reject reasons. Save the ledger, repair failures and preserve the previous version.",
    young:
      "Draw variants over several sessions with paper alternatives. Adult helps number and photograph/index pages; explain two trait comparisons per session rather than rushing twenty approvals.",
    shared:
      "One learner presents evidence, the other reviews. Revisit two apparent passes and look for drift; record disagreement and retest without changing the master silently.",
    question:
      "Can an empty slot count as approved because its prompt is detailed?",
    answer:
      "No. A real traceable output, all identity checks and a documented review are needed.",
    criteria: [
      "Twenty distinct angle/action slots reference real original outputs.",
      "Each approved slot has all checks and a specific reviewer reason.",
      "Failures and master version are retained; no automatic competency or production approval is claimed.",
    ],
    deliverable:
      "Twenty-variant evidence ledger with actual outputs and explicit review decisions",
  },
  {
    id: "image-diagnosis",
    task: 14,
    lessonId: "day-14",
    title: "Diagnose image defects before retrying",
    teach:
      "Classify the symptom before choosing a repair. A duplicated hand or limb can arise from overlapping poses, an ambiguous reference or a model defect; simplify the pose, separate silhouettes and compare anatomy to your own construction sketch. A drifting face or body proportion needs master-reference comparison and a simpler angle, not merely the words “perfect face”. Wrong clothing can come from conflicting references; remove contradictions and restate attachment and colour placement. Unwanted props or clutter may reflect an overbroad scene brief; reduce objects and reserve clear action space. Inconsistent light may come from mixed source references; choose one key direction and rebuild a value blockout. These are hypotheses, not guaranteed causal diagnoses. Use local manual repair only when the underlying structure is sound; otherwise redraw or regenerate a simpler controlled test.",
    example:
      "A reach image contains two overlapping hands near a lamp. Baseline A asks for several actions at once. Test B asks for one arm reaching with the other resting visibly at the side. Compare limb count, gesture and identity; a successful hand fix that changes Tavi’s face still fails the full brief.",
    adult:
      "Build a six-row diagnosis table for face, hand/limb, clothing, proportion, unwanted-object/background and light defects. For each record symptom evidence, possible cause, one prompt/layout change, manual fallback and A/B result.",
    young:
      "Use your own deliberately flawed sketches to circle a doubled hand, wrong bag, uneven scale and conflicting shadow. Repair one problem at a time on tracing paper.",
    shared:
      "Partner chooses the likely defect category without seeing your proposed fix. Compare explanations and reject unsupported claims about why a model failed.",
    question:
      "Is “make it perfect” a testable correction for a duplicated arm?",
    answer:
      "No. Specify a simpler readable pose, inspect limb structure and compare a controlled before/after.",
    criteria: [
      "Six defect categories include evidence, possible cause and a specific correction.",
      "Prompt improvement and manual fallback are both documented.",
      "A/B review checks regressions against the whole brief, not only the repaired area.",
    ],
    deliverable:
      "Six-category image troubleshooting table and controlled repair studies",
  },
  {
    id: "temporal-diagnosis",
    task: 14,
    lessonId: "day-16",
    title: "Find temporal artifacts and failed generation paths",
    teach:
      "A still frame cannot prove a clip is stable. Watch at normal speed, then inspect first/middle/last frames and any transition where identity, hands, clothing, background geometry or lighting changes. Record timestamps for morphing, flicker, sliding contacts, repeated frames, unnatural acceleration or unwanted camera motion. Overloaded action and camera instructions are common hypotheses, but failures can also come from model limitations or unsuitable references. Simplify to one action with a fixed camera, shorten the test and preserve the same start reference where supported. Speed lines and blur can be intentional stylization; distinguish them from accidental smearing by checking whether the action remains readable. For a failed request, record the actual error and exposed settings without inventing hidden causes; do not spend repeatedly before checking eligibility, limits and support. A manual animatic is a valid fallback.",
    example:
      "At 1.4 seconds a courier’s satchel dissolves while a requested spin and zoom occur together. B keeps the camera fixed and replaces the spin with a single wave. Compare frame samples and playback; if the satchel still drifts, keep the shot unapproved and use planned drawings.",
    adult:
      "Review one real or explicitly mocked clip, log at least three timestamped observations and produce an A/B simplification or drawn animatic comparison. Separate playback/file defects from generated motion defects.",
    young:
      "Flip a numbered paper sequence with an intentional missing accessory, then restore it. Explain which frame causes a continuity jump without using a restricted service.",
    shared:
      "Watch without explanation, mark the first confusing instant and compare notes. Decide whether to repair, redesign or reject based on the shot brief.",
    question:
      "Does a clean first frame prove that a generated clip has consistent identity?",
    answer:
      "No. Identity and geometry must be checked across time as well as at the endpoints.",
    criteria: [
      "Timestamped observations distinguish intended stylization from defects.",
      "Correction changes one action/camera variable or uses a documented manual fallback.",
      "A/B playback and frame samples retain failures and unresolved limitations.",
    ],
    deliverable:
      "Temporal defect log, sampled frames and A/B repair or manual replacement",
  },
];
export type VariantReview = {
  id: string;
  angle: string;
  action: string;
  asset: string;
  identity: boolean;
  proportions: boolean;
  clothes: boolean;
  face: boolean;
  decision: "Unreviewed" | "Revise" | "Reject" | "Approve";
  reason: string;
};
export function emptyVariants(): VariantReview[] {
  return ["Front", "Three-quarter", "Side", "Back"].flatMap((angle, a) =>
    ["Stand", "Reach", "Sit", "Turn", "Wave"].map((action, b) => ({
      id: `V${String(a * 5 + b + 1).padStart(2, "0")}`,
      angle,
      action,
      asset: "",
      identity: false,
      proportions: false,
      clothes: false,
      face: false,
      decision: "Unreviewed",
      reason: "",
    })),
  );
}
export function validateVariantLedger(master: string, rows: VariantReview[]) {
  const expected = emptyVariants();
  if (!master.trim() || master.length > 500)
    throw new Error("Name the master reference and version.");
  if (
    rows.length !== 20 ||
    rows.some(
      (r, i) =>
        r.id !== expected[i].id ||
        r.angle !== expected[i].angle ||
        r.action !== expected[i].action ||
        typeof r.asset !== "string" ||
        r.asset.length > 2000 ||
        typeof r.reason !== "string" ||
        r.reason.length > 5000 ||
        ![r.identity, r.proportions, r.clothes, r.face].every(
          (v) => typeof v === "boolean",
        ) ||
        !["Unreviewed", "Revise", "Reject", "Approve"].includes(r.decision),
    )
  )
    throw new Error("Keep the twenty assigned slots and valid review values.");
  if (
    rows.some(
      (r) =>
        r.decision === "Approve" &&
        (!r.asset.trim() ||
          r.reason.trim().length < 20 ||
          !r.identity ||
          !r.proportions ||
          !r.clothes ||
          !r.face),
    )
  )
    throw new Error(
      "Approval requires an output reference, all four checks and a specific review reason (20 characters).",
    );
  return rows.filter((r) => r.decision === "Approve").length;
}
