import type { DesignStudy } from "./design-studies";
export const performanceStudies: DesignStudy[] = [
  {
    id: "emotion-language",
    task: 17,
    lessonId: "day-8",
    title: "Eight emotions, one recognizable character",
    teach:
      "Emotion is communicated through context and change, not a universal face code. For happiness, sadness, anger, fear, surprise, confidence, nervousness and confusion, ask what happened, what the character wants and what they try next. Different people express the same feeling differently; avoid diagnosing real people from posture. Draw brows, eyelids, gaze, mouth, head angle, hands, torso and weight as a coordinated performance. Surprise may open attention before a later happy or fearful interpretation; confidence can use relaxed economy while nervousness may interrupt a planned gesture. These are options to test, not fixed stereotypes. Preserve head landmarks and body proportions when exaggerating. Silent acting is a useful test: if dialogue is removed, can a viewer infer the situation and emotional turn from the visible evidence?",
    example:
      "Tavi opens a parcel expecting a repaired lantern. First an attentive neutral pose, then surprise at a tiny glowing seed, confusion while checking the label, nervousness about handling it and happiness after placing it safely. The same eyebrow shape is not repeated as a generic symbol for every feeling.",
    adult:
      "Create eight emotion thumbnails with a situation, objective and full-body tactic for each. Compare low/high intensity for two emotions; keep facial construction fixed and annotate gaze, hands and support.",
    young:
      "Draw eight small original character cards with a feeling and a cause. Ask an adult to help label the words; choose five to develop into an acting sequence without dialogue.",
    shared:
      "Swap unlabeled poses and describe what seems to have happened. Accept alternative interpretations, then improve context or gesture where the intended turn is unclear.",
    question:
      "Does one facial pose prove that a real person feels a specific emotion?",
    answer:
      "No. Context and individual differences matter; these are fictional performance choices, not a diagnostic code.",
    criteria: [
      "All eight emotions have distinct fictional situations and visible performance choices.",
      "Face, gaze and body cooperate while identity landmarks remain stable.",
      "Partner interpretation and an ambiguity-driven revision are recorded.",
    ],
    deliverable: "Eight-emotion situation/pose sheet and intensity comparison",
  },
  {
    id: "emotion-timing",
    task: 17,
    lessonId: "day-15",
    title: "Animate five emotional turns and reactions",
    teach:
      "A performance needs time to perceive, process and act. Plan a neutral or prior intention, a trigger, a thought/change and a response; not every beat needs a separate pose or identical pause. Eyes may find an object before the head turns; hands can start an action and stop when new information arrives. Hold a readable key when the audience needs to understand it, but avoid a frozen face while the body continues aimlessly. In interaction, each character reacts to what they can actually perceive at that moment. Track eye lines and the partner’s timing rather than playing two unrelated expression loops. To compare timing, keep the same poses and change exposure, then ask what altered the apparent thought. Facial deformation without an emotional situation is only a mechanics test.",
    example:
      "A nervous Tavi reaches for the seed, freezes when it flickers, looks to Oto, then relaxes when Oto offers a pot. A shorter hesitation can read as confidence; a long unmotivated hold may read as confusion. Test both rather than assigning a fixed number of frames to nervousness.",
    adult:
      "Animate or flip five distinct emotions in one original character using keyed transitions, gaze and body language. State FPS, trigger and response frames; compare two timings of one turn and include a two-character reaction test.",
    young:
      "Make five short paper acting strips with three-to-five keys each. Show a cause and response, not just five mouths. Use a stopwatch or flipbook and explain which pause matters.",
    shared:
      "Watch silently once and record the perceived emotional sequence before seeing labels. Revise the transition that causes confusion and keep A/B evidence.",
    question: "Why test emotional acting without dialogue?",
    answer:
      "It exposes whether visual attention, body language and timing carry the intended change instead of relying on explanatory words.",
    criteria: [
      "Five distinct emotions have actual timed original drawings or animation, with missing outputs listed.",
      "Perception/trigger/response and interaction eyelines are understandable.",
      "A/B timing review links a specific frame/exposure change to viewer interpretation.",
    ],
    deliverable:
      "Five-emotion acting sequence, reaction test and timing revision log",
  },
  {
    id: "motion-direction",
    task: 18,
    lessonId: "day-15",
    title: "Write a motion brief with start, action and end",
    teach:
      "A directed motion brief specifies the approved character reference/version, starting pose, one ordered action, direction in screen/world space, speed profile, facial intention and end pose. Separate subject movement from camera movement. “Energetic” is less testable than “looks toward the lamp, raises one hand slowly, pauses, then lowers it”. State contact expectations and the environment features that must stay fixed. A duration is a target until the actual output is measured; model limits and exposed controls vary. Image-to-video may use an input image without offering a true last-frame constraint. Do not assume reference conditioning, seed or camera controls exist in the current service. Adult checks current age/region/cost/rights before operating any eligible tool; the younger learner directs drawings or a paper animatic offline. Simpler briefs make failures easier to classify but do not guarantee success.",
    example:
      "Weak: “Tavi runs, jumps, dances, waves and spins while the camera flies everywhere.” Controlled: “Approved Tavi v1 stands beside the bench, feet fixed. Tavi looks screen-right, raises the right hand once, holds a brief greeting, then returns to neutral. Locked camera; bench and light stay unchanged.” Test whether the requested hand and direction are actually preserved.",
    adult:
      "Use the Studio one-action template to create three briefs: reach, turn and wave. Include start/end poses, reference version, contact, camera and facial intention. Produce an eligible adult-run test or clearly labeled drawn equivalent; record actual settings and duration.",
    young:
      "Draw start/action/end cards for one greeting. Mark subject and camera arrows differently and make a simple face cue; do not operate an age-ineligible service.",
    shared:
      "Partner follows the brief with paper poses without explanation. Identify one missing timing/contact instruction before any generation expense.",
    question:
      "Does an input image imply that a service supports a precise final-frame constraint?",
    answer:
      "No. Starting-image support and final-frame control are separate capabilities that require verification.",
    criteria: [
      "Three briefs specify identity, start/action/end, direction, timing and contact.",
      "Camera/environment constraints are separate and supported controls are not invented.",
      "Actual or drawn tests record observed compliance and failed instructions.",
    ],
    deliverable:
      "Three reusable motion briefs and controlled output comparisons",
  },
  {
    id: "motion-multishot",
    task: 18,
    lessonId: "day-16",
    title: "Direct continuity across a small multi-shot performance",
    teach:
      "Build a multi-shot scene from approved small actions rather than one overloaded generation request. Lock character reference/version and location state, then define each shot’s entry pose, action and exit pose. Match the next shot’s starting state: hand height, held prop, gaze, screen direction and lighting should not reset unless the edit deliberately changes time or place. Check normal playback as well as sampled frames; clean endpoints can hide drift in the middle. Compare good/bad examples against the same rubric: a bad result violates a visible requirement, not just personal taste. A generated shot may be unusable even if beautiful. Simplify or replace the failing action manually before spending repeatedly. Preserve prompt, exposed settings, source references, output file details and reviewer decision with every attempt. This app plans and records direction; it does not run a motion-generation model.",
    example:
      "Shot A establishes Tavi noticing the lamp, B is a closer reach and pickup, C shows the lamp being offered to Oto. A bad cut resets the lamp to the table in C or flips the bag attachment. A good cut retains the prop grip and identity while changing framing; compare those explicit features.",
    adult:
      "Direct three connected shots with one consistent original character and a shared location. Create start/end match sheets and a good/bad annotated comparison. Test or draw each shot, measure durations and retain rejected attempts plus a manual replacement plan.",
    young:
      "Make three paper flip strips of the same character noticing, lifting and offering a prop. Put the last pose of one strip beside the first of the next and fix any teleporting object.",
    shared:
      "Review the sequence silently. Track identity, prop state, contacts, gaze and background at every cut, then choose a repair based on a timestamped observation.",
    question: "Can individually attractive shots fail when edited together?",
    answer:
      "Yes. Entry/exit pose, identity, props, gaze, direction or environment may not match across the cut.",
    criteria: [
      "Three connected shots preserve a versioned original identity and environment state.",
      "Entry/exit match sheets and good/bad comparison identify visible compliance.",
      "Timed review retains rejected attempts, repair decisions and actual missing outputs.",
    ],
    deliverable:
      "Consistent-character three-shot direction project and continuity review",
  },
];
