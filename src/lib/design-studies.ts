import { pathwayStudies } from "./pathway-studies";
import { finishingStudies } from "./finishing-studies";
import { audioStudies } from "./audio-studies";
import { performanceStudies } from "./performance-studies";
import { movementStudies } from "./movement-studies";
import { imageStudies } from "./image-studies";
export type DesignStudy = {
  id: string;
  task: number;
  lessonId: string;
  title: string;
  teach: string;
  example: string;
  adult: string;
  young: string;
  shared: string;
  question: string;
  answer: string;
  criteria: string[];
  deliverable: string;
};
export const designStudies: DesignStudy[] = [
  ...imageStudies,
  ...movementStudies,
  ...performanceStudies,
  ...audioStudies,
  ...finishingStudies,
  ...pathwayStudies,
  {
    id: "character-construction",
    task: 7,
    lessonId: "day-7",
    title: "Construction, silhouette and costume tests",
    teach:
      "Begin with a story job and an action the character must perform. Build a simple skeleton of joint landmarks inside three-dimensional masses, then wrap the contour around it. Stylized anatomy can stretch proportions, but shoulders, pelvis, elbows and knees still need a consistent construction rule. Choose a head-unit scale and mark it on every view; foreshortening changes apparent lengths, not the underlying design. Test the outer shape filled black at thumbnail size. Separate limbs and accessories when their overlap hides the action. Clothes have attachment points and thickness: a sleeve follows an arm while a loose cuff can lag behind. A triangle is not inherently evil and a colour is not a universal personality diagnosis. Use palette and shape as intentional conventions for this particular audience, checked in grayscale and against the setting.",
    example:
      "Original design: Tavi is a three-head-tall lamp repairer with an oval torso, short rectangular boots and a broad crescent tool bag. Compare a round bag that merges with the torso against a separated crescent that reads when Tavi reaches overhead. Keep the skeleton and outfit identical while changing only the bag silhouette.",
    adult:
      "Draw twelve silhouette thumbnails, select two and build front/three-quarter construction studies. Annotate joint landmarks, head-unit ratio, costume attachments and palette/value swatches. Explain one readability trade-off.",
    young:
      "Invent a paper puppet with three large body shapes. Draw standing, reaching and carrying poses; leave a visible gap between the arm and body. Try two bag shapes and choose the clearer one.",
    shared:
      "View the silhouettes at arm’s length. Guess the intended action rather than personality or gender; record one mistaken reading and revise its cause.",
    question:
      "Does turning a character sideways justify changing its head-to-body proportion?",
    answer:
      "No. Preserve the construction rule; use depth and foreshortening to explain apparent changes.",
    criteria: [
      "Joint landmarks and proportion rules agree across construction views.",
      "Three action silhouettes read without internal detail.",
      "Costume and palette decisions are tested for clarity rather than stereotypes.",
    ],
    deliverable:
      "Construction sheet, silhouette comparison and original costume/value tests",
  },
  {
    id: "character-performance",
    task: 7,
    lessonId: "day-8",
    title: "Acting sheets and a usable character bible",
    teach:
      "A model sheet is a production agreement, not a beauty drawing. Align front, three-quarter, side and back views with head, shoulder, pelvis and foot guides. Show hidden attachments separately instead of inventing them in each shot. For acting, start with the situation, objective and tactic, then choose a line of action and a stable support. A body leaning beyond its support needs a step or a deliberate falling action. Expressions combine brows, lids, cheeks, mouth and head angle; six different mouths on an unchanged face do not communicate six complete performances. Preserve identifying landmarks during squash, turn and expression. Use asymmetry purposefully and compare the same emotion at low and high intensity. A bible also records relationships, voice qualities without actor imitation, habits, limits, approved versions and what may change.",
    example:
      "Tavi wants a friend to admit a broken lamp. First draw an accusing point, then a patient open-hand offer. Keep the same words but compare the tactics in the torso, weight shift and eye line. A worried face with an energetic upright body may contradict the intention; choose whether that contradiction is deliberate.",
    adult:
      "Produce four aligned views, six expressions at two intensities and six full-body objective/tactic poses. Assemble a bible containing construction, palette, wardrobe, relationships, voice, version and exceptions. Review against the approved sheet.",
    young:
      "Draw front/side/back plus four faces and three body poses. Tell a partner what the character wants in each pose before adding dialogue; choose one landmark that must stay the same.",
    shared:
      "Swap unlabeled acting poses. Partner describes the intention and points to visible evidence; keep ambiguous readings in the revision log rather than declaring all poses correct.",
    question: "Can a finished expression sheet replace full-body acting tests?",
    answer:
      "No. Posture, support, gesture and gaze also communicate the character’s intention.",
    criteria: [
      "Views align and keep identity landmarks consistent.",
      "Expressions and poses communicate distinct objectives with believable support.",
      "Bible includes approved version, changeable rules and a documented feedback revision.",
    ],
    deliverable:
      "Versioned character bible, turnaround, expression sheet and pose sheet",
  },
  {
    id: "environment-space",
    task: 8,
    lessonId: "day-12",
    title: "Perspective and a stage for the action",
    teach:
      "Design the acting space before decorating it. The horizon corresponds to eye level in a level-camera construction. In one-point perspective, one major set of parallel depth edges converges to one vanishing point; in two-point, two horizontal direction sets converge separately. A tilted view can introduce a third convergence for verticals. These are constructions for chosen families of parallel lines, not a rule that every edge goes to the same point. Keep people grounded with consistent feet, scale and eye level. Place foreground, middle-ground and background shapes to frame the focal action; overlap, scale and value separation create depth. Draw a floor plan so a door does not jump sides between shots. Reserve clear negative space for the character and test both horizontal and vertical crops before polishing.",
    example:
      "An original repair shop has a workbench on the left wall, a back window and a door on the right. A plan view fixes their positions. Construct a straight-on bench view, a corner view and a high tilted view; the door remains on the same physical wall although its screen position changes.",
    adult:
      "Construct one-, two- and three-point box-room studies, then stage the same action in two camera positions using a floor plan. Label horizon, vanishing points, character height and depth layers.",
    young:
      "Draw a one-point hallway using a ruler, then place a near and far character on its floor. Cut three paper layers to frame a doorway without hiding the character.",
    shared:
      "Move a paper character through the plan and both views. Find one impossible doorway or scale jump and revise before adding colour.",
    question:
      "Should every line in a perspective drawing converge to the same vanishing point?",
    answer:
      "No. Different parallel direction families have different convergence behaviour; some lines remain parallel to the picture plane.",
    criteria: [
      "Perspective direction families and horizon are labeled consistently.",
      "Character scale and standing space work in both planned camera views.",
      "Layering and composition support the action without moving fixed landmarks.",
    ],
    deliverable:
      "Perspective studies, floor plan and layered staging thumbnails",
  },
  {
    id: "environment-light",
    task: 8,
    lessonId: "day-12",
    title: "Lighting, reusable locations and continuity",
    teach:
      "State a key-light direction before painting shadows. A cast shadow follows the receiver geometry and light; a reflection depends on surface orientation and viewer, so it is not a second cast shadow. Separate local colour from lighting colour. In a three-value thumbnail, test whether the focal character is readable before texture. Weather changes contrast, surface wetness, shadow softness and visibility, not the building layout. Interiors need functional props and plausible light sources; exteriors need geography, access and scale. Paint manually, build a simple 3D blockout, or use only an adult-operated eligible generator after checking current terms; paper is a complete alternative. None of these routes automatically fixes perspective. For parallax, put artwork on depth layers with safe overscan; test a small camera move because missing edges and holes become visible.",
    example:
      "Reuse the repair shop at morning, stormy noon and lantern-lit evening. The workbench, window and door stay fixed; annotate changed light direction and wetness. A foreground shelf may move faster on screen than a distant wall in a designed parallax shot; a flat sliding background is not a fully reconstructed 3D room.",
    adult:
      "Create an environment bible with three reusable original locations, plans, scale guides, prop inventory and morning/evening keys. Produce one layered pan test and a continuity comparison across two shots.",
    young:
      "Paint three small original locations in paper layers. Pick one and make day/night versions with the same door and furniture. Move the layers gently to reveal any missing edges.",
    shared:
      "Exchange two shots and audit light direction, layout, prop state and character standing space. Log defects and make one measured revision.",
    question:
      "Does changing weather justify moving a location’s door between connected shots?",
    answer:
      "No. Lighting and weather may change, but fixed geography must remain consistent unless the story shows a change.",
    criteria: [
      "Three reusable locations include plans, prop/scale rules and light keys.",
      "Shadows/reflections and weather changes follow stated assumptions.",
      "Layered test and two-shot continuity check retain fixed landmarks and document a repair.",
    ],
    deliverable:
      "Three-location environment bible, light keys, parallax test and continuity log",
  },
  {
    id: "world-rules",
    task: 9,
    lessonId: "day-5",
    title: "Build a world with consequences, not just names",
    teach:
      "A fictional world becomes useful when its rules cause character choices. Map routes, resources, travel times and boundaries before collecting decorative names. Geography influences access and building materials, but does not determine a culture’s morality. Define who maintains shared spaces, how people communicate, what they celebrate and how different individuals disagree. Avoid borrowing a real community’s sacred symbols or reducing a culture to costume. History should leave visible consequences: an old flood may explain elevated doorways and a dispute over bridge repairs. State limits for magic or technology and test a difficult case; a power that solves every obstacle removes the dramatic engine. Distinguish facts in the current canon from proposals and uncertain beliefs held by characters.",
    example:
      "In the original Lantern Reach archipelago, lamps store daylight for one evening, cannot create heat and must recharge outdoors. A storm threatens the evening ferry signal. Raised docks follow an old flood line; islands disagree about funding shared shelters. The storage limit creates a delivery problem instead of allowing a magical lamp to solve everything.",
    adult:
      "Draw a labeled map with routes, travel-time estimates and three location links. Write five rules with limits, one historical event with present consequences, two contrasting community practices and a contradiction test.",
    young:
      "Draw an original island map, three useful places and a safe route between them. Invent one special rule and show something it cannot do. Give two characters different opinions about a shared place.",
    shared:
      "Ask whether a proposed episode can be solved instantly by breaking a world rule. Either revise the plot or explicitly version the rule and record downstream changes.",
    question: "What makes a world rule useful for storytelling?",
    answer:
      "It creates consistent possibilities and limits that affect choices and consequences, rather than changing whenever the plot needs an easy answer.",
    criteria: [
      "Map, resources and travel assumptions support the proposed events.",
      "Culture/history have visible consequences without stereotyping real communities.",
      "Rules include limits and a tested counterexample.",
    ],
    deliverable:
      "Original world map, five-rule charter and contradiction-test notes",
  },
  {
    id: "world-continuity",
    task: 9,
    lessonId: "day-12",
    title: "Keep the series world reusable across episodes",
    teach:
      "A world bible needs an index that a collaborator can use: location IDs, map coordinates, construction motifs, palette, prop families, character access and version. Reuse saves effort only if the reused asset matches the shot, timeline and rights. Link each character to a place through a job, memory or conflict so the environment is more than scenery. Track state across episodes: a broken ferry remains broken until repaired; a borrowed key changes hands. Separate permanent canon, episode-specific state and exploratory designs. For feature development, maintain the same discipline across a longer chronology, but do not assume a few episode notes form a complete feature bible. Record who approved a change and which boards, scripts and assets depend on it; never silently replace an approved reference.",
    example:
      "Location LR-02 is the ferry shelter. Episode 1 cracks its blue signal lens; episode 2 uses a temporary cloth flag; episode 3 repairs it. A reused image with an intact lens in episode 2 is a continuity error even if the architecture and colours are beautiful.",
    adult:
      "Assemble the map/rules and three-location bible into a world index. Track five state changes over three episode outlines and list affected scripts, boards and assets for a proposed bridge redesign.",
    young:
      "Make three place cards and a before/after drawing for a changed prop. Tell three short episode ideas while checking the cards so the prop does not reset by accident.",
    shared:
      "Partner acts as continuity reviewer: ask where each character can travel and what has changed since the previous episode. Record unresolved questions rather than inventing retrospective approvals.",
    question: "Is reusing an old background always continuity-safe?",
    answer:
      "No. Its location, timeline state, camera, light and rights must match the new use.",
    criteria: [
      "World index connects locations, characters and reusable asset versions.",
      "Three episode outlines retain explicit state changes.",
      "A change-impact log identifies affected work and unresolved approvals.",
    ],
    deliverable: "Versioned world bible, asset index and episode state ledger",
  },
  {
    id: "boards-camera",
    task: 10,
    lessonId: "day-9",
    title: "Camera grammar and a complete readable sequence",
    teach:
      "Choose a shot for the information it reveals, not because it looks impressive. A wide establishes geography, a medium supports interaction and a close-up isolates detail; changing size can redirect attention. High/low angle changes viewpoint and may suggest vulnerability or authority, but meaning depends on context. Draw an axis of action on the floor plan and keep screen direction legible. Crossing it can be purposeful if a visible camera move or neutral re-establishing shot explains the new relation. Track eye lines, entrances and matching action through cuts. A pan rotates the view while a track changes camera position; they create different parallax. Use movement to reveal or follow something, not to hide weak staging. In every panel mark subject, action, camera, sound, shot ID and intended duration.",
    example:
      "A courier spots a ferry flag. Begin wide to establish opposite banks, cut to an insert of the frayed rope, then a reaction close-up before returning to a medium choice. Keep the courier looking screen-right toward the ferry until a neutral bridge view deliberately re-establishes the axis.",
    adult:
      "Board a complete original 30–60 second sequence in 12–20 panels. Add a floor-plan axis, shot list with sizes/angles/movement and an eyeline/action continuity audit; justify one cut and one camera move.",
    young:
      "Board a complete six-to-eight-panel delivery story with a wide location view, a detail and a reaction. Use arrows for camera/subject movement and distinguish them by a key.",
    shared:
      "Show boards silently out of context. Listener retells where characters are and what changes; revise the panel responsible for a mistaken inference.",
    question:
      "Does a camera pan necessarily change the camera’s physical position?",
    answer:
      "No. A pan rotates the camera viewpoint; a track translates the camera through space.",
    criteria: [
      "Complete sequence communicates goal, obstacle, choice and outcome visually.",
      "Shot choices, axis, eyelines and screen direction remain understandable.",
      "Shot list differentiates subject movement from camera movement.",
    ],
    deliverable: "Complete storyboard, camera/axis plan and shot list",
  },
  {
    id: "boards-animatic",
    task: 10,
    lessonId: "day-10",
    title: "Time the animatic and revise the rhythm",
    teach:
      "An animatic tests sequence timing with rough boards and temporary sound. Give every shot a duration in seconds or frames and state FPS; sum them instead of guessing the runtime. If a shot lasts 36 frames at 12 FPS it lasts three seconds. Screen reading time depends on information and action, not a fixed duration per panel. Let a reaction register before the next reveal; comedy and suspense can fail when a pause is removed. Use cuts as the baseline. A dissolve can suggest time passage or association but cannot fix unclear geography; avoid decorative transitions that obscure the story. Record scratch voices with consent or use text cards and a stopwatch; no voice service is required. Export a review copy in an external editor if available, or perform a numbered paper timing rehearsal. Label a paper rehearsal honestly, not as a rendered video.",
    example:
      "A six-shot plan uses 4, 6, 8, 5, 9 and 8 seconds: total 40. A revision adds two seconds to the recognition pause and removes two from an empty approach, preserving runtime while changing emphasis. The judgment is whether a viewer follows the choice, not whether the numbers are symmetrical.",
    adult:
      "Build a timed 30–60 second animatic from your complete boards, with shot IDs, FPS, temporary sound notes and a summed timing sheet. Save A/B versions after feedback; if only paper is possible, log the rehearsal and leave video export explicitly outstanding.",
    young:
      "Read the panels with a stopwatch, allowing time for movement and reactions. Write a duration under each and add them with adult help. Change one pause and compare what the partner understands.",
    shared:
      "Watch or rehearse once without explanations. Record the timestamp of confusion or rushed reaction, then change timing or board content and test again.",
    question: "How many seconds are 36 frames at 12 FPS?",
    answer: "Three seconds: divide frame count by frames per second.",
    criteria: [
      "Shot durations sum to the stated runtime and use a declared time base.",
      "Review distinguishes rendered animatic from paper rehearsal and lists missing outputs.",
      "A/B comparison links a timing or staging change to a viewer observation.",
    ],
    deliverable:
      "Timed animatic or explicitly labeled rehearsal, timing sheet and A/B revision log",
  },
];
export function designStudyNotes(s: DesignStudy) {
  return `${s.deliverable}\nStudy ${s.id} · Task ${s.task}\n\nADULT: ${s.adult}\nYOUNGER: ${s.young}\nSHARED: ${s.shared}\n\nORIGINAL OUTPUT / FILE REFERENCES:\n\nREVIEW:\n${s.criteria.map((c) => "- " + c).join("\n")}\n\nSELF-CHECK: ${s.question}\nMY EXPLANATION:\n\nOBSERVATION, REVISION AND REMAINING GAPS:\n`;
}

/** Whole-frame timing avoids silently mixing frame counts and seconds. */
export function timingSummary(
  shots: { id: string; frames: number }[],
  fps: number,
) {
  if (!Number.isInteger(fps) || fps < 1 || fps > 120)
    throw new Error("Choose a whole-number FPS from 1 to 120.");
  if (
    !shots.length ||
    shots.length > 200 ||
    new Set(shots.map((s) => s.id.trim())).size !== shots.length ||
    shots.some(
      (s) =>
        !s.id.trim() ||
        !Number.isSafeInteger(s.frames) ||
        s.frames < 1 ||
        s.frames > 100000,
    )
  )
    throw new Error(
      "Use unique shot IDs and positive whole-frame durations (up to 100000 per shot).",
    );
  const frames = shots.reduce((sum, s) => sum + s.frames, 0);
  return {
    frames,
    seconds: frames / fps,
    inShortRange: frames / fps >= 30 && frames / fps <= 60,
  };
}
