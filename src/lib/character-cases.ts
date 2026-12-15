import type { WorkedCase } from "./worked-cases";
const base = "/examples/character-lab/";
const image = (file: string, title: string) => ({
  src: base + file,
  kind: "image" as const,
  title,
  caption:
    "Original geometric construction artwork. Inspect against the written model rules, not just the labels.",
});
const video = (file: string, title: string, caption: string) => ({
  src: base + file,
  kind: "video" as const,
  title,
  caption,
});
const file = (name: string, title: string) => ({
  src: base + name,
  kind: "download" as const,
  title,
  caption: "Inspectable original source/data; no automatic learner approval.",
});
export const characterCases: WorkedCase[] = [
  {
    id: "mira-pip-character-bibles",
    title: "Mira and Pip: complete model, expression and acting bibles",
    lessonIds: ["day-7", "day-8", "day-12"],
    overview:
      "Two original stylised courier characters connect the pilot to actual reusable art files. Read the construction, compare front/three-quarter/profile/back, distinguish facial changes from whole-body acting, then revise a different original design. The sheets are modest geometric puppet studies, not realistic anatomy or copied franchise designs. Source code and full-resolution PNGs are supplied.",
    artifacts: [
      {
        title: "Mira — design, personality, construction and costume bible",
        body: `Story job: a courier who confuses arriving first with taking responsibility. Want: preserve her fastest-route identity. Need: learn to plan with another person and protect the actual delivery. Contradiction: meticulous tags, impulsive route choices. She counts quick beats when anxious, then learns to match Pip's slower rhythm. Do not play her as inherently selfish; her competence and care make the wrong strategy understandable.

Construction: angular cream head with one asymmetrical teal top fin, tapered teal tunic, dark cross-body strap from master-left shoulder to right hip, ochre badge on master-left chest, two blue leg chains and dark boots. Master coordinates put head centre at y=-120, neck/shoulders around-90/-76, pelvis around0, soles near95. Compare landmark distances, not just total bounding-box size. Apparent head width reduces in profile; the far eye is occluded, not removed from the underlying construction. Rear views do not show front facial marks or the front badge. A mirrored export is not a new approved design: it flips strap/badge handedness.

Anatomy: this deliberately simplified puppet has two shoulder-elbow-hand chains and two hip-knee-foot chains. Masses support the gesture. Human joint limits, musculature and weight transfer need observation and more advanced drawing; the procedural rig is NOT a biomechanics reference. Use safe everyday observation or drawn reference, not imitation of stunts.

Costume: strap follows torso, badge sits on its anchor and fin follows head; none floats independently. Teal#50ac9f, cream#eee0be, ochre#e5ab49, dark#111927. These are series conventions, not universal colour-psychology diagnoses. Test readable value separation against the navy setting and in grayscale. Preserve boots and hands at thumbnail size; move a hand clear of the tunic rather than adding random detail.

Performance: opening pose chin high/arms organised close to body; uncertain pose eyes seek sign/one open hand; changed ending offers a handle before leading. Keep the objective readable before exaggerating expression. In dialogue she starts clauses quickly and lets the last word settle after the pilot decision. No real actor identity or cloned voice is specified.`,
      },
      {
        title: "Pip — design, relationship, turnarounds and acting bible",
        body: `Story job: boatkeeper who offers practical help without taking away Mira's choice. Want: deliver the light steadily; need: trust a hurried partner enough to leave room for a decision. His internal tension is between helping and controlling. He waits before answering; the pause is a deliberate action, not a lack of personality.

Design contrast: round cream head and rounder ochre torso, small ochre top fin, same functional dark strap/blue trousers/boots family but different body mass. Never distinguish the pair only by colour: Mira's head/tunic are angular; Pip's head/body are rounder. Prop relationship: Pip steadies a lamp or waits seated; he does not constantly point at Mira as though instructing her. Pose silhouettes should remain distinguishable in a solid-black test.

Turnaround rules: retain head/body vertical landmarks across all views; front two eyes, three-quarter closer eye with compressed far side, profile one visible eye, rear none. Front badge is occluded at the back. These are schematic2D reference views, not a fully solved3D turntable. A production-specific new camera elevation needs a fresh construction drawing, not a flattened profile stretch.

Expression versus acting: the expression sheet isolates eight face states. The acting sheet adds spine lean, hands, head height and the distance between limbs/torso. A frightened face with confident hands-on-hips reads as mixed acting; that can be intentional, but label the objective. Happiness is not a mandatory smile for every person or culture. For a scene, replace the generic label with “trying to reassure Mira while worried about the lamp”.

Character voice profile: original non-cloned synthetic study voice with measured pace and a breath/pause before a practical offer. Record consent if a real performer supplies replacement audio; specify permitted reuse, editing, duration and no-cloning default. Keep the native recording, edited take and scene mix distinct.`,
      },
      {
        title: "Worked visual review, revision and handoff",
        body: `Authored inspection of the first generated sheets found that all torso widths stayed frontal in side views and the front badge incorrectly remained visible from behind. Correction: apply a view-dependent width transform to the construction and hide the badge/facial marks at the rear. Compare the supplied current turnaround with master rules. This is an actual construction correction, not a claim that a human art director approved the sheets.

The current acting sheet exposes eight different silhouette/face combinations: happy raised hands; sad dropped head and spine lean; angry compressed arms; fear retreat and hands close to face; surprise opened hands; confidence open chest; nervous hands gathered; confusion asymmetrical hand-to-head. The generated sketches remain limited: simple hands, no realistic fingers, elliptical face parts, and no costume folds. A full production model would need finer rotations, drawing clean-up and shot-specific construction.

Handoff: CHAR-MIRA_MASTER_v001, CHAR-PIP_MASTER_v001; turnaround/expression/acting PNGs, coordinate rig source in scripts/examples/build_character_lab.py, identity-review.json and file hashes. Preserve original art while making learner revisions in new versions. A household reviewer should cite a visible side/landmark defect and changed output, not simply tick “good”. Both learner tracks can save their own case analyses; do not copy the authored example into a Passed submission.`,
      },
    ],
    media: ["mira", "pip"].flatMap((name) =>
      ["turnaround", "expression", "acting"].map((kind) =>
        image(`${name}-${kind}.png`, `${name} ${kind} sheet`),
      ),
    ),
    adult:
      "Create an original contrasting pair, annotate head-unit/joint/strap invariants, then make four views and two intention-driven poses. Compare an actual revision against this model and save a specific review in Studio.",
    young:
      "Build two paper silhouettes, add front/side/back faces correctly, then draw eight expressive poses from safe observation. Use no age-ineligible image account; keep your own drawings and labels.",
    shared:
      "Hide labels and ask a partner what the character wants. Record the actual answer, repair a mistaken silhouette or eye count, and keep separate adult/young analyses of the same exchange.",
    criteria: [
      "The bibles connect visible construction/costume and personality choices to a story objective.",
      "Four views preserve landmarks and occlusion; eight face/body studies show deliberate acting differences.",
      "An actual before/after observation identifies one changed invariant and does not invent human approval.",
    ],
    transfer:
      "Dress Mira in rainwear without losing her silhouette and strap relationship. Which invariants can be occluded, which need an alternative visual cue, and how would you test recognition without colour?",
  },
  {
    id: "mira-identity-repair-pack",
    title: "Twenty original variants and controlled image/temporal repairs",
    lessonIds: ["day-11", "day-13", "day-14"],
    overview:
      "Twenty actual original Mira PNGs combine four views with five expressions/arm variations. The downloadable ledger records the master, construction checks and technical-pass decisions; it is not twenty invented human approvals. Eight controlled raster A/B repairs and an actual one-frame temporal-pop comparison make diagnosis inspectable without an eligible cloud account or a claim of live model inpainting.",
    artifacts: [
      {
        title: "From brief through twenty technical identity reviews",
        body: `Brief: same courier, four views(front/three-quarter/profile/back), five face/gesture conditions(neutral/happy/sad/anger/surprise), identical tunic/fin/strap/boots. Portrait/full-body and expression/pose roles are distinct; no missing feet excused by an attractive close-up. Character/environment pack combines the Mira/Pip model sheets, twenty individual full-body images and the three separate location layer sets from the world case. Sources are original local construction, not generated franchise imitations.

Master MIRA-01 sets the head/tunic construction, teal, one fin, two arm chains, two leg chains, strap handedness and badge anchor. Each technical-pass entry cites its actual file and structured pose. View-dependent visible eye count follows occlusion; do not reject the rear because it has no visible eyes. Head/body construction is invariant while apparent width changes with viewpoint. Colour matching does not prove likeness on its own.

A deterministic manual/procedural route has no invented service seed, guidance, conditioning weight, account price or licence guarantee. If an eligible adult tests a generation service, first verify its current exact terms and supported controls; record the actual model/version/reference/seed only if exposed. A seed is not a portable identity promise. Keep model results separate from these procedural controls and reject drift even when settings match.

Select a master by clarity in the target shot, not random visual novelty. Review ledger decisions here mean construction-level technical pass only; the art still needs visual judgment. An observed absence of a human review is not a reason to invent one. Use the existing identity workbench to record your own independent review/rejection and link file/version evidence.`,
      },
      {
        title: "Eight actual A/B repairs: diagnosis, change and observation",
        body: `Faces: A deliberately inserts a third central eye. Hypothesis: a duplicate shape, not a new character design. B removes only that mark. Check the two-eye master and profile occlusion.
Hands: A adds an overlapping terminal shape. B restores one hand for each arm chain; this is not a realistic five-finger anatomy demonstration. Limbs: A adds a third arm branch; B removes it while keeping the two legitimate shoulders/elbows/hands.
Clothes: A drifts the tunic to coral; B restores the master teal while leaving the pose alone. Proportions: A overlays an oversized head mass; B restores master head construction rather than scaling the entire image. Background: A places a competing sign over the face; B removes that obstacle without removing the actual route warning from the story.
Lighting: A adds a clipped white rectangle across the face, not a motivated scene highlight. B removes the unmotivated overlay. Unwanted object: A obstructs the hand with an orange disc; B removes the disc without redrawing the character.

For each pair repair-review.json supplies actual changed-pixel counts in the art region(excluding labels), cause, correction and a conditional prompt revision. These controlled defects are intentionally inserted, not falsely attributed to any live AI model. A broad “fix everything” prompt changes too many variables to diagnose. Preserve mask edges and inspect adjacent unmodified pixels in a real editor; where local editing is unsupported, use a manual layer correction instead of claiming negative prompts will solve everything.

Temporal A/B: the left walk has an oversized-head pop only at frame18; the right restores the same original pose. Scrub frame17/18/19, compare silhouette and spatial continuity, then inspect the loop seam. A still image check alone misses a one-frame defect. The movie is an actual controlled comparison, not optical-flow/interpolation output.`,
      },
    ],
    media: [
      file(
        "identity-review.json",
        "Download twenty-variant technical review ledger",
      ),
      ...Array.from({ length: 20 }, (_, i) =>
        image(
          `mira-${String(i + 1).padStart(2, "0")}.png`,
          `Mira identity variant ${i + 1}`,
        ),
      ),
      ...[
        "face",
        "hand",
        "limb",
        "clothes",
        "proportion",
        "background",
        "light",
        "object",
      ].flatMap((id) => [
        image(`repair-${id}-before.png`, `${id} repair A before`),
        image(`repair-${id}-after.png`, `${id} repair B after`),
      ]),
      video(
        "temporal-repair.mp4",
        "Single-frame temporal A/B repair",
        "Silent12fps comparison: left frame18 pops; right preserves the original pose.",
      ),
      file(
        "repair-review.json",
        "Download repair diagnoses and observed pixel changes",
      ),
    ],
    adult:
      "Review all twenty actual files against the master, record a rejected alternative, then make a ninth controlled repair with A/B masks and a hypothesis. Cite frame17/18/19 for the temporal check instead of judging a thumbnail.",
    young:
      "Use printed/offline copies or your own drawings to find the deliberately added eye, extra arm and wrong tunic. Circle the change, redraw just that part, then flip three neighbouring frames to find the pop.",
    shared:
      "One person hides an original defect among correct images; the other records what they actually see. Compare observations with the technical ledger without treating the ledger as artistic certification.",
    criteria: [
      "Twenty unique actual files preserve written construction invariants with viewpoint-aware checks and an honest approval scope.",
      "A/B image repairs change a named defect with source/provenance and observable changed pixels.",
      "A temporal defect is located by exact frame and repaired without changing unrelated motion or claiming unsupported AI controls.",
    ],
    transfer:
      "If the pose is correct but scene lighting is blue, must every teal pixel exactly equal the master swatch? Design an identity check that permits motivated light while still detecting a wrong costume, and test two actual images.",
  },
  {
    id: "mira-motion-performance",
    title:
      "Frame-addressable movement atlas, five emotions and original cartoon comedy",
    lessonIds: ["day-15", "day-16", "day-8"],
    overview:
      "Fourteen actual36-frame puppet motion studies, a15-second five-emotion sequence and a36-second two-character pantomime connect the movement lessons to playable media and pose data. The original geometric puppet is deliberately simple; these are visible staged exercises, not realistic anatomy, fight instruction or a polished festival-film claim. Use frame-by-frame comparison to explain the choices, then make your own evidence.",
    artifacts: [
      {
        title: "Everyday action atlas and cycle timing",
        body: `At12fps, each36frame study lasts3seconds. Stand: use the neutral mass/feet arrangement as a measurable reference. Sit: lower pelvis while bending legs toward a seat; inspect foot support rather than scaling the entire figure. Turn: front -> three-quarter -> profile -> rear is a blocked view study, not a smooth volumetric turntable. Reach: shoulder/elbow/hand extension leads the contact. Pickup: a single small prop remains attached to the hand control in this simplified exercise; believable approach/contact/grip would need a separate production pass. Do not claim the schematic already solves finger mechanics.

Walk/run: alternating knee/foot controls and opposite arm swings repeat every12frames; run adds stronger forward lean, excursion and lift. These are stylised authored loops, not motion-capture or scientifically accurate gait. Compare contacts, passing poses and pelvis height using the downloaded control JSON and actual PNG frame archive. At a cycle boundary, next phase must continue the rhythm; duplicating the same endpoint may cause a visible pause. Change exposure/time, not only travel distance, when comparing speed.

Jump: anticipation dip precedes the upward arc, then returns to the ground; land isolates descent and settling. Fall is a harmless cartoon tilt study without impact/contact instruction. Climb uses alternating hands/feet against a drawn ladder; crawl lowers the figure and changes limb rhythm. Dance adds an alternating tilt/arm rhythm; idle reduces motion to small head/body offsets. These limited puppets do not teach safe real-world climbing, falling or stunts. Work on paper/offline, never perform risky reference actions.

Frame keys are sampled from the actual encoded pose series. JSON includes frame count/FPS and controls for every frame. Review slow, normal and looped playback, then create one different everyday action with a contact/equilibrium explanation. Do not claim a moving dot, mere chapter label or auto-saved form is a completed body-mechanics exercise.`,
      },
      {
        title: "Five emotions and intention-driven reaction timing",
        body: `The15second silent acting sequence uses five3second beats: happiness, sadness, anger, fear and surprise. Every beat passes through neutral, change, a held readable state and recovery. Happiness opens the hands and lifts; sadness lowers the head and folds; anger compresses arms and leans; fear retreats with hands close; surprise opens hands/eyes. Confidence/nervousness/confusion also appear on the eight-state acting sheets. These are authored animation conventions, not clinical or universal claims about real people.

Acting is more than switching a mouth symbol. Watch spine/head height, eye line, hand spacing, anticipation and the length of the held beat. A reaction should follow what the character notices, not precede the stimulus by accident. For a production scene replace generic “anger” with a playable intention, such as “trying to protect a fragile parcel while hiding embarrassment”. Let another person describe the intention before reading your label.

Observed review: the face-only sheet makes happy/confident similar; the body sheet separates their arms and chest. The five-emotion sequence uses a common character and background so those differences can be compared. Current limits: no sophisticated eye darts, overlap/simulated cloth, naturalistic facial acting or independently rated performance. Improve one beat with an actual A/B timing change rather than asserting five emotions guarantee acting mastery.`,
      },
      {
        title:
          "The Hat That Waited — complete original36second pantomime and direction",
        body: `Six6second shots:1Mira notices a misplaced hat and Pip notices her confusion.2The hat rolls away and both follow in one screen direction.3They guess opposite owners; the wide composition keeps Mira left/Pip right.4Both offer a grand bow instead of claiming the hat, pausing the chase.5A harmless paper-confetti surprise changes their shared reaction.6They use a stand and share the solution rather than competing. This is a complete compact comic setup/escalation/reversal/payoff, not an excerpt of a promised fight film.

No contact fighting, strikes against bodies, weapons or injury mechanics appear. To study fictional punch/kick/block graphics, use impossible puppet silhouettes and isolated pose thumbnails from the lesson; never copy real fighting technique or use a partner as a target. Slapstick exaggerates intention and reaction, not real harm. Here chase, bow and paper surprise carry the comedy. Establish the axis before any changed blocking; keep an object-state ledger so the hat is never simultaneously in two places.

The actual silent MP4 has six shots and a downloadable frame/pose sequence. The sound version adds wholly original synthesized plucks and a quiet low bed; a separate WAV permits mix comparison. These are sound-design cues, not purchased music. Camera is locked, wide stage readable, hard cuts mark changed intent; fast camera motion would hide the small puppet gestures. End pose is a shared solution. Refine pauses after a real viewer test rather than claiming polished acting from successful encoding.

Reusable direction example: “Use MIRA-01 and PIP model rules. Locked wide dock stage; Mira left/Pip right. Begin neutral with hat between. Mira notices it, Pip follows the eye line after a short pause; both bow without contact, then hold a shared amused reaction. Finish with hat on stand. Keep body count, strap anchors and prop position continuous.” Bad direction: “epic action, insane camera, perfect comedy, no mistakes”. The latter supplies no timing, spatial objective or rejectable state. Manual version is actually rendered here; eligible adults may test a model only after verifying its exact supported settings/terms, never promising first/last-frame support or free credits.`,
      },
    ],
    media: [
      ...[
        "stand",
        "sit",
        "turn",
        "reach",
        "pickup",
        "walk",
        "run",
        "jump",
        "fall",
        "land",
        "climb",
        "crawl",
        "dance",
        "idle",
      ].flatMap((action) => [
        video(
          `${action}.mp4`,
          `${action} — actual36frame study`,
          "Silent12fps original puppet; inspect a frame and explain contact/spacing limits.",
        ),
        file(`${action}.json`, `${action} frame controls`),
        image(`${action}-keys.png`, `${action} sampled frame keys`),
      ]),
      video(
        "five-emotions.mp4",
        "Five emotions in one original character",
        "Silent15second sequence: happiness, sadness, anger, fear and surprise.",
      ),
      video(
        "hat-comedy.mp4",
        "The Hat That Waited —36second original comedy",
        "Original geometric two-character pantomime and synthetic sound cues. No speech; visual shot titles describe the beats.",
      ),
      file("hat-original-mix.wav", "Original comedy sound mix WAV"),
      file("hat-shot-list.json", "Six-shot continuity and sound ledger"),
      file("walk-frames.zip", "Walk actual PNG frame sequence"),
      file("manifest.json", "Complete character/motion media hashes"),
    ],
    adult:
      "Re-time a walk or emotion beat from the frame controls, compare before/after exposure and contacts, then direct a different two-character prop misunderstanding in three shots with an explicit continuity ledger.",
    young:
      "Draw a safe everyday reach or idle in six to twelve frames. Play the five emotions silently and describe hands/head/spine rather than just naming faces. Make paper-puppet comedy without fighting, jumping from heights or risky reference actions.",
    shared:
      "Watch the hat scene without reading the explanation, record the actual inferred goal/reversal, and change one unclear held beat. Save separate evidence records and review the same version in the existing Studio workflow.",
    criteria: [
      "Actual motion frames and loop timing support a contact/spacing observation, including a stated stylisation limit.",
      "Five emotion beats show changes in body/head/hands and readable held states in the same character.",
      "A complete safe two-character sequence has spatial continuity, setup/payoff, sound provenance and one testable revision proposal.",
    ],
    transfer:
      "Move the hat payoff from a stand to a shared delivery bag. Which prop-state entries, final gestures, sound cues and framing must change? Draw the revised last two shots and justify a timing decision without adding a new unexplained object.",
  },
];
