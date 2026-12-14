export const promptLessons = [
  {
    title: "Turn a brief into observable instructions",
    text: "A prompt is a testable production brief, not a spell or a guaranteed result. Start with intended use and a single main subject, then action, context, framing, composition, light direction, palette and mood. Replace vague words such as “better” with visible requirements: full figure including feet, empty space on the right for a title, or one fixed camera. Style should describe your own design language, materials and line treatment rather than copy a named living artist or famous character. Separate identity invariants from shot variables so a framing experiment does not silently change clothes or face. Aspect ratio is shape, not pixel resolution. References must be yours or cleared for the intended use; reference support and influence controls differ by tool.",
    adult:
      "Rewrite one vague brief into observable requirements. Mark invariant identity, one test variable and five pass/fail checks. Record which requirements are essential versus preferences.",
    young:
      "Draw your own character and dictate a clear art brief naming pose, framing and three fixed features. Use paper variations; do not create a service account.",
    shared:
      "Partner sketches only from the brief, then compares the drawing with the intended result. Fix one ambiguity in the words rather than blaming the reader.",
  },
  {
    title: "Iterate with controlled evidence",
    text: "Begin with the simplest viable request. Save the baseline prompt and output, then change one variable such as framing or lighting. Compare against a written rubric instead of choosing only the prettiest image. A model may ignore a constraint or alter an identity feature; repeated wording is not proof of control. Negative instructions are optional tool features: only put exclusions in a separate negative field if the current interface documents support. Otherwise use positive composition instructions and inspect the result. Seeds, reference weights, motion controls and voice prosody controls are not universal; record actual exposed settings and leave unsupported fields blank. Keep failed outputs and label why they failed. Do not claim that a mockup or untested template succeeded in a model.",
    adult:
      "Run an eligible adult-operated A/B test only after checking current terms, costs and rights, or make matched paper mockups. Score identity, composition and brief compliance; save model/version/settings if actually known.",
    young:
      "Make two paper outputs changing only the camera framing. Score both with the same three checks and explain why an attractive result can still fail the brief.",
    shared:
      "Swap unlabeled A/B outputs and score independently. Compare disagreements, revise a criterion and record the next single-variable test.",
  },
  {
    title: "Choose the medium and diagnose failure",
    text: "An image brief specifies a moment. A video brief must also specify ordered action, start/end states, duration target and camera behaviour; fewer simultaneous demands are easier to evaluate. A voice brief needs an original performance intention, intelligibility and pacing, not an imitation of a real person. A sound brief distinguishes source, action, perspective, environment and length; no unwanted dialogue or music should be assumed absent without listening. When a result fails, classify the issue: ambiguous brief, unsupported control, contradictory requirements, reference mismatch or generation defect. Simplify and test before spending more credits. No template below represents a verified live capability, price or legal entitlement. The adult must check the specific service at use time; all exercises have offline drawing, acting or foley alternatives.",
    adult:
      "Choose one failed or mocked output and build a diagnosis table: symptom, evidence, possible cause, one change and retest result. For any live tool record verification date and eligibility/rights decision before use.",
    young:
      "Act out a short original motion or make a safe paper/household foley sound with adult permission. Write a brief a partner can reproduce without a generation service.",
    shared:
      "Review the same brief as director and operator. Identify one demand the selected medium cannot guarantee, then plan a manual fallback.",
  },
];
export const promptTemplates = [
  {
    id: "original-character",
    category: "Character generation",
    title: "Original character identity study",
    lessonId: "day-11",
    purpose:
      "Establish a readable original design while separating fixed traits from shot variables.",
    template:
      "SUBJECT: [original character and story role]. FIXED IDENTITY: [proportions, landmarks, clothing, palette]. ACTION: [one readable pose]. FRAMING: [full body including feet, viewpoint]. CONTEXT: [simple cleared background]. LIGHT: [direction and softness]. DESIGN LANGUAGE: [your own line/material rules]. OUTPUT USE: [reference study, ratio and required resolution separately].",
    checks:
      "Compare landmarks, limb count, full-body crop and silhouette to your own sketch; reject unapproved design drift.",
  },
  {
    id: "environment-layout",
    category: "Environment",
    title: "Reusable environment staging",
    lessonId: "day-12",
    purpose:
      "Keep fixed architecture consistent while testing one lighting or camera change.",
    template:
      "LOCATION: [original location ID/version]. GEOGRAPHY: [fixed door/window/landmarks from cleared plan]. ACTION SPACE: [character positions and clear floor]. CAMERA: [viewpoint and framing]. DEPTH: [foreground/middle/background]. LIGHT/WEATHER: [one version]. PALETTE/MOOD: [readable value structure]. REFERENCE: [owned plan, only if tool supports it].",
    checks:
      "Audit horizon, floor, fixed landmarks, lighting and empty action space against the plan. A pretty unusable result is a failure.",
  },
  {
    id: "image-prop",
    category: "Image generation",
    title: "Single prop comparison",
    lessonId: "day-11",
    purpose:
      "Test material or silhouette without changing every design variable.",
    template:
      "ONE ORIGINAL PROP: [function and shape]. FIXED: [dimensions, design marks, palette]. VIEW: [three-quarter or orthographic-like study, not both]. MATERIAL/LIGHT: [one explicit change from baseline]. BACKGROUND: [plain contrasting value]. COMPOSITION: [whole object inside frame].",
    checks:
      "Check function, handle/hinge logic, crop and material. State whether the view is suitable as a production reference.",
  },
  {
    id: "short-motion",
    category: "Image-to-video",
    title: "One-action motion brief",
    lessonId: "day-15",
    purpose:
      "Specify a small ordered action while retaining an approved original start frame.",
    template:
      "START REFERENCE: [owned/cleared file and version, if supported]. DURATION TARGET: [seconds, subject to actual tool limits]. SUBJECT: [identity invariants]. START: [pose]. ACTION: [one simple action with anticipation, action and settle]. END: [pose]. CAMERA: [fixed or one motivated move]. ENVIRONMENT: [unchanged landmarks].",
    checks:
      "Inspect first/middle/last frames, identity drift, feet/contact, temporal glitches and actual duration. A text brief does not prove working image-to-video support.",
  },
  {
    id: "camera-reveal",
    category: "Camera",
    title: "Motivated camera reveal",
    lessonId: "day-10",
    purpose:
      "Describe what the camera reveals rather than request incompatible movements.",
    template:
      "SCENE: [original subjects and fixed geography]. OPENING FRAME: [what is initially visible]. ONE MOVE: [pan OR track with direction and pace]. REVEAL: [new information]. FINAL FRAME: [composition]. SUBJECT ACTION: [simple and separate from camera].",
    checks:
      "Check screen direction, geometry and whether the reveal communicates the intended information; storyboard manually if camera control is unsupported.",
  },
  {
    id: "original-voice",
    category: "Voice",
    title: "Original dialogue performance",
    lessonId: "day-17",
    purpose: "Direct a consenting original performance without impersonation.",
    template:
      "TEXT: [original dialogue]. SPEAKER: [fictional identity, no real-person imitation]. INTENTION: [what they want from the listener]. PERFORMANCE: [emotion, intensity, pace and pauses]. CLARITY: [pronunciation notes]. RECORDING: [quiet/dry desired sound]. USAGE: [consent and rights record].",
    checks:
      "Listen for exact words, intelligibility, emotional intention and unwanted artifacts. Record consent; adult checks any service eligibility. Human read-through is a valid alternative.",
  },
  {
    id: "safe-foley",
    category: "Sound effects",
    title: "Original safe foley brief",
    lessonId: "day-18",
    purpose:
      "Plan or generate a specific sound without unsafe practical recording.",
    template:
      "SOURCE: [safe object or fictional sound]. ACTION: [one event]. PERSPECTIVE: [near/far]. ENVIRONMENT: [dry room or stated ambience]. DURATION TARGET: [seconds]. TIMING: [onset, sustain, decay]. MIX INTENT: [foreground/background].",
    checks:
      "Listen for start/end clipping, unwanted speech/music and timing. Use safe adult-supervised household foley; never create dangerous impacts or record people without consent.",
  },
];
export type PromptTemplate = (typeof promptTemplates)[number];
export function searchPromptTemplates(query: string, category: string) {
  return promptTemplates.filter(
    (t) =>
      (category === "All" || t.category === category) &&
      [t.title, t.category, t.purpose, t.template, t.checks]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
}
