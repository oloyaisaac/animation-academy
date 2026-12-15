export type DailyCase = {
  id: string;
  studyIds: string[];
  title: string;
  problem: string;
  evidence: string;
  diagnosis: string;
  repair: string[];
  improved: string;
  check: string;
};
/** Original authored mini-cases, not fabricated learner records or completed learner artifacts. */
export const bespokeDailyCases: DailyCase[] = [
  {
    id: "door-choice",
    studyIds: [
      "causal-concepts",
      "scene-turns",
      "pilot-draft",
      "structure-scale",
    ],
    title: "The greenhouse door that solved itself",
    problem:
      "In a six-panel courier story, Neri cannot open a greenhouse door. In panel five a passing bird opens it, and Neri delivers the parcel. The ending removes the obstacle but the protagonist makes no consequential choice.",
    evidence:
      "Draft A: goal → locked door → three repeated pushes → bird arrives → delivery. The final action could happen if Neri were absent.",
    diagnosis:
      "The resolution is an unrelated rescue, not a consequence of the protagonist's earlier observation or decision. Adding dialogue explaining determination does not repair causality.",
    repair: [
      "Plant a loose rain flap in panel two, visible but not emphasized.",
      "Replace two repeated pushes with Neri protecting the parcel from rain and noticing air moving the flap.",
      "Have Neri choose to pass the parcel through the flap, sacrificing the decorative wrapping to keep the contents dry.",
    ],
    improved:
      "Draft B: urgent delivery → blocked door → protect parcel → notice flap → choose an imperfect solution → receiver sees the wet wrapping and safe seed packet. The choice changes both outcome and character impression.",
    check:
      "Cover dialogue and ask a partner which earlier image made the ending possible. If the flap has to be explained verbally, revise the plant or staging.",
  },
  {
    id: "scarf-silhouette",
    studyIds: [
      "character-construction",
      "emotion-language",
      "character-performance",
    ],
    title: "A worried courier hidden by a scarf",
    problem:
      "A worried pose has bent knees and raised shoulders, but a large scarf fills the gap between cheek, hand and chest. At thumbnail size it reads as one rectangle.",
    evidence:
      "Draft A: the open hand touches the cheek contour and the scarf overlaps both shoulders. Changing the eyebrow alone does not change the small silhouette.",
    diagnosis:
      "The contour hides the acting decision. Proportion consistency and emotional readability need separate checks; neither is proven by a pretty colour palette.",
    repair: [
      "Draw the original masses lightly and retain the established head-unit scale.",
      "Move the hand away from the cheek to create a triangular negative space; angle the torso away from the parcel.",
      "Reduce the scarf overlap on the near shoulder, keeping its attachment and thickness consistent in a second view.",
    ],
    improved:
      "Draft B keeps the same head/body ratio and costume identity but separates hand, face and parcel. A smaller, off-centre pose now suggests hesitation rather than a generic neutral stance.",
    check:
      "Fill both poses black and compare at 64-pixel height. Ask for the action/feeling before revealing your label, then check the second view against the construction landmarks.",
  },
  {
    id: "bridge-axis",
    studyIds: [
      "boards-camera",
      "boards-animatic",
      "cartoon-chase",
      "motion-multishot",
    ],
    title: "The footbridge exit that changed sides",
    problem:
      "A harmless cartoon chase begins with Pip moving left to right toward a bridge. A reverse shot cuts to the other side of the path, so Pip suddenly appears to run back toward the obstacle.",
    evidence:
      "Draft A has correct character poses but incompatible background landmarks: the blue post changes sides without a crossing shot. Faster cutting makes the confusion worse.",
    diagnosis:
      "This is a screen-direction/axis continuity problem, not insufficient drawing detail. The audience loses the route and cannot anticipate the safe comic payoff.",
    repair: [
      "Draw a tiny overhead route with both cameras on the same side of the action line.",
      "Reboard the second camera from that side, keeping the blue post and exit in consistent relationships.",
      "If crossing the line is important, insert a clearly staged neutral/front view or visible camera movement, then time the sequence again.",
    ],
    improved:
      "Draft B establishes the bridge exit, maintains the direction through the cut and holds long enough to see Pip stop at a dangling sign. The joke uses a readable pause, not an unexplained teleport.",
    check:
      "Play the board/animatic without sound and ask a partner to point toward the exit at each cut. Record any disagreement and repair that cut before adding detail.",
  },
  {
    id: "window-light",
    studyIds: [
      "environment-space",
      "environment-light",
      "image-refinement",
      "world-continuity",
    ],
    title: "The noon room with two suns",
    problem:
      "A workshop background shows a bright window on frame left, yet the table and character both cast hard shadows toward that same window. A second shot silently changes the warm noon light to blue night.",
    evidence:
      "Draft A has attractive textures but contradictory shadow direction and no time-of-day transition. The generated image's quality is not evidence that it meets the continuity brief.",
    diagnosis:
      "Light direction, value grouping and scene continuity were not specified or compared against a shared reference. Repeatedly requesting 'more cinematic' changes multiple variables at once.",
    repair: [
      "Mark the single window source and draw three simple shadow arrows away from it.",
      "Create a three-value thumbnail that separates character, table and wall before adjusting colour.",
      "Write a continuity note for source direction, time of day and warm/cool relation; compare both shots with the same note.",
    ],
    improved:
      "Draft B retains the original room layout while the cast shadows agree with the left window. Both shots share warm noon light and a readable foreground/midground/background separation.",
    check:
      "Desaturate both images and check the arrows against the geometry. If using generation, an eligible adult changes one variable and records the actual selected output; paper paint-over remains sufficient.",
  },
  {
    id: "sliding-contact",
    studyIds: [
      "movement-mechanics",
      "movement-cycles",
      "motion-direction",
      "temporal-diagnosis",
    ],
    title: "A planted foot that skates",
    problem:
      "In a twelve-drawing walk study, the near foot touches the floor on drawing one but moves forward relative to a floor marker while still carrying weight. Adding frames preserves the same sliding error.",
    evidence:
      "Draft A mixes a travelling body with an unchanged on-the-spot contact plan. The contact point shifts through the stance phase, while the passing pose is visually smooth.",
    diagnosis:
      "Smoothness is masking a support/contact inconsistency. Timing alone cannot fix a root-motion/contact mismatch; a contact-phase check is needed before polishing in-betweens.",
    repair: [
      "Choose travelling or on-the-spot presentation and label the floor reference.",
      "During planted frames, keep the world-space contact fixed for a travelling body, or move the stance foot consistently backward for an on-the-spot cycle.",
      "Recheck pelvis travel and the change of support, then add only the needed in-betweens.",
    ],
    improved:
      "Draft B has the same character and approximate duration, but the stance phase now agrees with the selected movement convention. The first/last loop poses are compared separately from weight transfer.",
    check:
      "Step through the numbered drawings with the floor marker visible. Annotate planted/contact frames and compare A/B; do not claim a believable performance merely because the loop repeats.",
  },
  {
    id: "mouth-offset",
    studyIds: [
      "lip-sync-chart",
      "lip-sync-repair",
      "voice-recording",
      "voice-profiles",
    ],
    title: "The closed mouth after the word",
    problem:
      "A courier says 'map' at the end of a line, but the closed-mouth drawing appears three frames after the audible final consonant. Shifting the entire scene would also move the already-correct reaction shot.",
    evidence:
      "Draft A's voice recording and reaction are in sync; only the local mouth exposure chart is late. An automatic phoneme label has been accepted without listening.",
    diagnosis:
      "This is a local chart/pose timing issue, not a reason to stretch the voice or slide every clip. The precise pose should be chosen by listening and watching, not spelling alone.",
    repair: [
      "Loop just the final word at a comfortable listening level and mark the audible closure/release region.",
      "Compare a local three-frame-earlier closure with the original chart, preserving the audio and reaction timing.",
      "Check adjacent mouth holds for popping and retain enough transition to read the performance.",
    ],
    improved:
      "Draft B changes only the mouth exposures around the last word. The reaction shot and recording remain at their original positions; the closure now agrees more closely with the sound.",
    check:
      "Watch/listen at normal speed, then step frames. Record which version reads more clearly and why. A chart test is not a claim of human-quality acting or voice rights.",
  },
  {
    id: "quiet-line",
    studyIds: ["sound-palette", "sound-mix", "editing-finish"],
    title: "The parcel bell that buried a line",
    problem:
      "A bell sound and a sudden music accent cover Neri's quiet instruction. Raising the whole master makes the bell harsher without making the words reliably intelligible.",
    evidence:
      "Draft A is understandable on headphones at high volume but unclear on a small speaker at a comfortable level. No clipping meter reading can prove dialogue intelligibility.",
    diagnosis:
      "Competing sound events occupy the same moment. A mix decision and listening test are needed; peak normalization is not a substitute for balance, timing or safe monitoring.",
    repair: [
      "Solo the line to check that the recording itself is usable before adjusting the mix.",
      "Lower or move the bell/music accent around the important words, preserving story-relevant cues.",
      "Compare A/B at matched comfortable playback level on headphones and a small speaker; retain the untouched source stems.",
    ],
    improved:
      "Draft B lets the line lead while a quieter bell follows the instruction. The scene retains its playful identity without relying on louder overall playback.",
    check:
      "Ask a partner to repeat the instruction without seeing subtitles. If they cannot, revisit masking/recording; do not increase listening volume as the default repair.",
  },
  {
    id: "portrait-caption",
    studyIds: [
      "delivery-reframe",
      "delivery-package",
      "pipeline-handoffs",
      "pipeline-restore",
      "short-capstone",
    ],
    title: "The portrait crop with a missing reply",
    problem:
      "A 16:9 scene is centre-cropped to portrait. The listening character is cut off, captions cross the parcel, and the handoff folder contains 'final-final2' without a source version.",
    evidence:
      "Draft A preserves pixel height but loses the reaction that makes the ending understandable. An export success message verifies encoding, not composition, captions or recoverability.",
    diagnosis:
      "Reframing and handoff were treated as clerical steps. The portrait version needs deliberate subject placement and a traceable source/export relationship.",
    repair: [
      "Mark the active speaker, listener reaction and parcel beat before choosing each crop; use an alternative layout when one crop cannot preserve the exchange.",
      "Place captions in a readable safe region and check their timing against the actual encoded file.",
      "Create an evidence index linking source version, wide/portrait export names, settings, rights notes and one known limitation; rehearse opening the source copy.",
    ],
    improved:
      "Draft B follows the speaker and preserves the listener's reply with a planned alternate composition. The handoff index identifies exactly which source created both exports, without silently replacing an approved master.",
    check:
      "Review both exported files from start to end and open a copied source package. Log any crop, caption or missing-file issue; a folder name alone is not release approval.",
  },
];
export function casesForStudy(id: string) {
  return bespokeDailyCases.filter((c) => c.studyIds.includes(id));
}
