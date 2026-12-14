/** Original teaching studies. Stable IDs are independent of the legacy day labels. */
export const foundationWorkshops = [
  {
    id: "foundation-weight",
    title: "Falling objects: gravity, weight and impact",
    prerequisites:
      "Complete day-1 and day-2. Bring the rigid/soft ball comparison, paper and a pencil.",
    objectives: [
      "Separate mass from fall acceleration in a simplified no-air-resistance model.",
      "Plan increasing fall spacing and distinguish material through contact and rebound.",
      "Compare two saved versions with frame-by-frame evidence.",
    ],
    simple:
      "A falling object gains speed as gravity pulls it down. At equal time intervals its positions get farther apart. A heavier object does not automatically fall faster: without air resistance, objects released together at the same height share the same gravitational acceleration. Cartoon weight is a designed impression, not a different law of gravity.",
    detailed:
      "Choose a simplified model first: release from rest, fixed camera, no wind or air resistance. Measure distance downward from the release point. A useful relative spacing study at equal time steps is 0, 1, 4, 9, 16 units: each gap grows because speed is increasing. This is not a mandatory frame recipe for every shot. Mass, material and energy loss affect how we interpret contact, deformation, rebound and settling; they are not the same property. Keep release height and fall timing equal when comparing a rigid stone and a soft rubber ball, then change contact and bounce deliberately. A feather/stone comparison introduces drag and is a different experiment. In a stylized cartoon you may lengthen a readable impact or exaggerate squash, but retain a clear cause, contact and response. Do not drop heavy objects or film dangerous demonstrations: draw the test or gently drop a crumpled paper ball over a clear table.",
    assignment:
      "Create a paired falling-object study with an annotated spacing chart",
    steps: [
      "Draw two identical-height release points and a shared floor; label the model “no air resistance”.",
      "Mark five equal-time observations at downward distances 0, 1, 4, 9 and 16 grid units; do not space them evenly.",
      "Draw one rigid circle and one flexible circle at the same observations. Number every drawing and keep camera and scale fixed.",
      "Add a contact pose and two settling/rebound poses for each material. The rigid object barely deforms; the flexible one changes shape without swelling.",
      "Flip or play both at the same chosen FPS. Check whether accelerating gaps read as falling and whether the different impact designs communicate material.",
      "Save A, change only contact duration or rebound height for B, and annotate which version feels heavier and why. Do not claim this proves real physical mass.",
    ],
    question:
      "In the simplified no-air-resistance test, does greater mass alone make an object fall faster?",
    answer: "No",
    terms: [
      { term: "Acceleration", definition: "A change in velocity over time." },
      {
        term: "Mass",
        definition:
          "A measure of an object’s inertia; not the same thing as its fall speed.",
      },
      {
        term: "Impact",
        definition: "The moment objects meet and motion changes.",
      },
    ],
    adult:
      "Produce a same-timing rigid/soft pair and a second pair changing only contact duration. Include the position/gap table, model assumptions, and a note separating mass, material and drag.",
    young:
      "Draw two safe imaginary balls on matching grid charts. Give them the same falling positions, different squashes, and label where the gaps grow. Explain your favourite contact in three sentences.",
    shared:
      "Swap the unlabelled studies. Guess the intended material and point to a particular contact or settling frame as evidence. Revise one ambiguous frame together.",
    criteria: [
      "Both falls use equal-time observations with increasing gaps and the same release height/timing.",
      "Contact, deformation and rebound choices distinguish material without claiming mass changes gravity.",
      "The saved A/B charts include a specific observed problem and a revision.",
    ],
    reflection: [
      "Did you accidentally change fall timing while trying to change weight?",
      "Which contact decision communicated material most clearly?",
    ],
    example:
      "Original study: Pebble and Pip are plain circles dropped in a drawn garden. Compare the same five fall positions, then a rigid stop versus a squash and lower rebound. No existing cartoon character is used.",
    observe:
      "In Alan Becker’s squash/stretch and timing sections, compare stiff and flexible examples. Identify the contact drawing and ask which changes are material stylization rather than a law about heavier objects.",
    segment: "0:10 squash/stretch; 16:11 timing",
    research:
      "Read Krita’s planning and short-clip workflow. Use your own spacing table to predict the next position before drawing it; software is optional.",
    visual: {
      caption:
        "Original fall chart: equal-time observations; distance downward follows 0, 1, 4, 9, 16 relative units. Circle size is constant, not a mass measurement.",
      poses: [
        { label: "0", x: 30, y: 20 },
        { label: "1", x: 100, y: 27 },
        { label: "4", x: 170, y: 48 },
        { label: "9", x: 240, y: 83 },
        { label: "16", x: 310, y: 132 },
      ],
    },
  },
  {
    id: "foundation-pendulum",
    title: "Pendulums, arcs and slow in / slow out",
    prerequisites:
      "Complete day-2 and the falling-object workshop. Draw a pivot, a string and a bob; do not swing objects near people.",
    objectives: [
      "Plot a constant-length pendulum arc.",
      "Use small gaps near a reversal and wider gaps near the bottom.",
      "Distinguish a motion path from the timing along that path.",
    ],
    simple:
      "An arc describes where an object travels; timing and spacing describe how it travels there. A pendulum bob follows a curved path around its pivot. It slows near each end and moves fastest near the bottom. Slow out means leaving a resting or turning pose gradually; slow in means approaching one gradually.",
    detailed:
      "Keep the string length fixed from the pivot to the centre of the bob. First draw the arc without any frames; then choose equal-time positions along it. Put several positions close together near each turning point and fewer, wider-spaced positions through the bottom. The screen distance between points, not the thickness of the line, communicates speed. A reversal does not need an extra duplicate “pause frame”: it is already slow because positions bunch up. A motor-driven arm or a deliberate character gesture need not share a gravity-driven pendulum’s exact timing. Real swings lose energy through friction and air resistance; a perfect repeated loop is a stylized sustained motion. Compare a wide first swing with a smaller settling swing only after your base arc reads. A hand often follows an arc too, but its shoulder/elbow joints and intention alter the path. Treat the pendulum as observation practice, not a universal curve preset.",
    assignment: "Animate a pendulum with an even-spacing control version",
    steps: [
      "Draw a fixed pivot and lightly mark a semicircular guide. Choose a short swing angle rather than a full rotation.",
      "Draw left and right extremes plus the lowest pose, always measuring the same pivot-to-bob distance.",
      "Plan nine equally timed positions from left to right, clustering the first/last positions and spreading those around the bottom.",
      "Create a control strip with equal arc spacing. Flip both strips at the same rate and compare their reversals.",
      "Mirror the return journey without repeating the extreme drawing twice at the join. Try a smaller return swing for a settling variation.",
      "Save both strips and an arc overlay. Circle a length error, correct it, and explain the difference between path and timing.",
    ],
    question:
      "Where is a freely swinging pendulum usually fastest: the bottom or the turning point?",
    answer: "The bottom",
    terms: [
      {
        term: "Slow in / slow out",
        definition:
          "Closely spaced positions near an action’s ends to soften starts and stops.",
      },
      {
        term: "Pivot",
        definition: "The fixed point around which something turns.",
      },
      {
        term: "Motion path",
        definition: "The route followed by a chosen point on a moving object.",
      },
    ],
    adult:
      "Create an evenly spaced control, an eased swing and one damped return. Compare pivot-to-centre lengths and label how timing affects perceived energy.",
    young:
      "Draw a paper pendulum and point to its fastest and slowest areas. Make nine positions along one arc and fix any string that grows longer.",
    shared:
      "One learner traces the path while the other claps equal time beats. Predict where more drawings should gather, then swap roles without swinging a physical weight.",
    criteria: [
      "The pivot stays fixed and the bob keeps a consistent distance from it.",
      "Equal-time positions cluster at reversals and spread near the bottom.",
      "The control and revised swing are saved with a written path-versus-timing comparison.",
    ],
    reflection: [
      "Did a changing string length distract from your spacing?",
      "Did duplicating an extreme create an unwanted pause?",
    ],
    example:
      "Original study: a drawn garden sign swings from a pin. First track a dot at its lower edge, then compare the dot’s path with the circular pendulum bob path.",
    observe:
      "Watch the slow-in/out and arc examples in the verified principles video. Follow one point, not the whole silhouette, and notice the spacing at direction changes.",
    segment: "11:17 slow in/out; 12:57 arcs",
    research:
      "Blender’s F-Curve introduction distinguishes values at keyframes from interpolation between them. Read it conceptually; you do not need to learn Blender today.",
    visual: {
      caption:
        "Original left-to-right arc: positions gather near each turning point and spread through the bottom. These seven displayed samples illustrate spacing, not a calibrated physical simulation.",
      poses: [
        { label: "1", x: 38, y: 44 },
        { label: "2", x: 45, y: 56 },
        { label: "3", x: 80, y: 97 },
        { label: "4", x: 170, y: 130 },
        { label: "5", x: 260, y: 97 },
        { label: "6", x: 295, y: 56 },
        { label: "7", x: 302, y: 44 },
      ],
    },
  },
  {
    id: "foundation-jump",
    title: "Anticipation, balance, jump and landing",
    prerequisites:
      "Complete the bounce and pendulum workshops. Use a simple bean-shaped character; all jump experiments may be drawn, not performed.",
    objectives: [
      "Plan preparation, take-off, flight, contact and recovery.",
      "Keep a planted support foot from sliding.",
      "Use centre-of-mass and support-area sketches to diagnose balance.",
    ],
    simple:
      "A jump is more than moving a character upward. Preparation tells us what is coming; a push establishes take-off; flight follows a readable path; landing needs a response and recovery. Anticipation is preparation the viewer can see. Balance depends on where the body’s mass is relative to its support, not only on whether both feet are visible.",
    detailed:
      "Simplify the body to a bean, hips and two feet. For a still pose, sketch a rough centre-of-mass dot and a vertical line down to the support area under the feet; a line outside the area suggests a fall or the need for a step. Moving balance is more complicated: a travelling jump deliberately leaves support, so do not force every flight pose over a foot. Block five events before drawing in-betweens: upright, crouch, take-off, contact, recovery, then add an apex between take-off and contact. A deeper crouch is not always better; choose enough preparation to communicate effort. Keep the ground fixed and show the feet leaving and returning to it. During flight, the body’s centre follows a simple arc while limbs may tuck or extend. At landing, compress the pose, then settle. Exaggerated cartoons may stretch the flight or delay recovery, but need a legible cause and effect. Never ask a learner to jump from furniture or practise falls.",
    assignment: "Make a six-key jump and a revised safe landing",
    steps: [
      "Draw a ground line and a bean character standing with its mass above its feet. Mark a small destination.",
      "Sketch crouch and take-off poses. Keep each planted foot on the same ground mark until it lifts.",
      "Add an apex and trace a single smooth path for the body centre from take-off to contact.",
      "Draw contact with feet meeting the ground, a compressed absorption pose and a balanced recovery; combine contact/compression only if still readable.",
      "Allocate frames to preparation, flight and recovery, then add only the in-betweens you need. Compare with a version that has no preparation.",
      "Save both versions with the ground marks and mass-path overlay. Revise any sliding foot or instant stop at landing.",
    ],
    question:
      "What is the preparation that makes a coming action readable called?",
    answer: "Anticipation",
    terms: [
      {
        term: "Anticipation",
        definition:
          "A preparatory pose or action that signals what may happen next.",
      },
      {
        term: "Centre of mass",
        definition:
          "A useful simplified point representing how a body’s mass is distributed.",
      },
      {
        term: "Support area",
        definition:
          "The ground area between and beneath the contacts supporting a body.",
      },
    ],
    adult:
      "Time a jump twice, with and without anticipation, preserving the same flight. Annotate support, flight arc and landing absorption; justify which pause improves clarity.",
    young:
      "Draw a bean jumping over an imaginary chalk line. Label “get ready”, “air” and “land”; use ground dots to catch sliding feet. You do not need to perform a jump.",
    shared:
      "Show only the preparation pose. Ask your partner to predict the next action, then show the whole sequence and fix one unclear event.",
    criteria: [
      "Preparation, take-off, apex, contact and recovery are distinguishable.",
      "Ground contacts do not drift; the body centre follows a coherent flight arc.",
      "A/B versions and one corrected landing problem are saved as evidence.",
    ],
    reflection: [
      "Could your partner predict the action from the preparation?",
      "Which frame made the landing feel supported rather than floating?",
    ],
    example:
      "Original study: Pip the bean courier hops across a painted line, not an obstacle or dangerous height. The same drawing can look floaty or forceful through timing alone.",
    observe:
      "In the anticipation and squash/stretch sections, observe preparation and the compressed landing. Compare drawings analytically; do not imitate risky physical stunts.",
    segment: "2:07 anticipation; 0:10 squash/stretch",
    research:
      "Use Krita’s keyframe and onion-skin workflow to compare ground contacts, or align paper drawings against a window in safe daylight.",
    visual: {
      caption:
        "Original jump event chart: ready → crouch → take-off → apex → contact → recovery. Positions diagram the body centre, not literal frame timing.",
      poses: [
        { label: "Ready", x: 30, y: 100 },
        { label: "Crouch", x: 90, y: 125 },
        { label: "Lift", x: 145, y: 85 },
        { label: "Apex", x: 205, y: 35 },
        { label: "Land", x: 265, y: 125 },
        { label: "Settle", x: 325, y: 100 },
      ],
    },
  },
  {
    id: "foundation-overlap",
    title: "Follow-through, overlap and secondary action",
    prerequisites:
      "Complete the jump workshop. Add a short soft scarf to your original bean character; do not use real whips, swinging straps or physical collisions.",
    objectives: [
      "Separate the main body action from delayed loose parts.",
      "Distinguish follow-through, overlapping action and secondary action.",
      "Use a simple timing chart to diagnose distracting motion.",
    ],
    simple:
      "Different parts of a character do not have to start and stop together. A soft scarf can trail behind the body and keep moving after the body stops. Follow-through is continued settling after the main action; overlapping action is different parts moving on offset timing. Secondary action supports the character’s main intention rather than competing with it.",
    detailed:
      "Animate the main body stop first without decoration. Momentum describes how moving mass tends to continue; in a cartoon you communicate that tendency with paths, delays and settling, not by writing a physics formula into a prompt. Track the scarf attachment and tip separately: the attachment follows the body, while the tip trails and catches up. Offset does not mean detached: every drawing must still connect. Let the tip pass its rest position, return a little, then settle with decreasing travel. Different stiffness and damping imply different materials. A hard helmet should not wave like cloth. A nervous glance while waiting is a secondary action because it adds meaning; the scarf settling is a physical response. Do not make every part wiggle all the time: overactive secondary motion hides the important action. First establish readable poses, then use a short straight-ahead pass to explore the loose part, retaining the important endpoints.",
    assignment: "Animate a stop with a delayed scarf and a supporting glance",
    steps: [
      "Draw four main body positions moving right then stopping. Mark the scarf attachment on every pose.",
      "Make a rigid control version where scarf and body stop together. Keep it to compare later.",
      "On a second strip, draw the tip trailing during travel and continuing after the body stops; never detach it from the attachment.",
      "Add a smaller return movement then rest. Use a timing row to show when the body stops and when the tip settles.",
      "Try one short eye glance toward the destination after the stop. Remove it if it steals attention from the main action.",
      "Save rigid and overlapping versions plus the timing row. Explain which motion is follow-through and whether the glance adds useful story information.",
    ],
    question:
      "What is the continued settling of a loose part after the main body stops called?",
    answer: "Follow-through",
    terms: [
      {
        term: "Follow-through",
        definition:
          "Parts continue and settle after the principal action ends.",
      },
      {
        term: "Overlapping action",
        definition:
          "Parts of a moving subject change on offset timing rather than all together.",
      },
      {
        term: "Momentum",
        definition:
          "Motion associated with mass and velocity; a moving body tends to continue unless acted on.",
      },
    ],
    adult:
      "Compare a soft scarf with a stiffer short tag using the same body stop. Label attachment/tip paths, delay and decreasing oscillation; justify the optional glance.",
    young:
      "Use a short imaginary scarf on a paper bean. Colour the fixed end and loose end differently, show three settling positions and circle the moment the body stops.",
    shared:
      "Watch silently. One partner calls out the main intention; the other identifies an extra motion that supports or distracts from it. Keep only the useful motion.",
    criteria: [
      "The attachment remains connected and the loose part has a readable lag/settle.",
      "The chart distinguishes the body stop from the loose-part stop.",
      "Saved comparison explains physical follow-through versus an intentional supporting action.",
    ],
    reflection: [
      "Was the scarf moving because of the body or for no visible reason?",
      "What did you remove to make the main action clearer?",
    ],
    example:
      "Original study: Pip arrives at a sign, stops, and glances up. The scarf follows through while the glance communicates curiosity; those jobs are different.",
    observe:
      "Watch follow-through/overlap and secondary action in the verified principles video. Identify the main action before naming any supporting motion.",
    segment: "9:14 follow-through/overlap; 14:38 secondary action",
    research:
      "Compare the keyframe-planned body and the exploratory scarf pass with the video’s pose-to-pose/straight-ahead section at 6:33.",
    visual: {
      caption:
        "Original body/scarf timing plan. Each row describes a successive observation; unequal stopping times are the important evidence, not a preset number of delay frames.",
      poses: [
        { label: "Travel", x: 30, y: 80 },
        { label: "Brake", x: 100, y: 80 },
        { label: "Body stops", x: 170, y: 80 },
        { label: "Tip passes", x: 240, y: 105 },
        { label: "Tip rests", x: 310, y: 80 },
      ],
    },
  },
  {
    id: "foundation-staging",
    title: "Staging, solid form, exaggeration and appeal",
    prerequisites:
      "Complete day-1/day-2 and the jump workshop. Bring your original bean design and keep the image small enough to judge as a silhouette.",
    objectives: [
      "Stage one readable intention using silhouette, gaze and contrast.",
      "Rotate a simple volume without unintentionally changing proportions.",
      "Exaggerate a selected idea rather than adding random distortion.",
    ],
    simple:
      "Staging makes the important idea easy to notice. Solid drawing means thinking about believable volume, balance and perspective, even for flat cartoons. Appeal means an engaging, readable design or performance, not that every character must be cute. Exaggeration strengthens a chosen idea; it does not mean making everything large or loud.",
    detailed:
      "Start with an intention: Pip notices a tiny light. Place Pip and the light so the eye line connects them; simplify the background and leave space in the look direction. Fill Pip’s pose black to test whether the head, arms and action separate. Next draw a centre line and cross-contour around the bean to show which direction it faces. Rotate those guides while keeping recognizable mass and proportions; a far-side eye may be partly hidden rather than simply shifted sideways. Solid form is not a demand for photorealistic anatomy. For exaggeration, identify one communicative relationship, such as a cautious lean away while the eyes move toward the light, then push that contrast. Avoid widening every feature at once. Test appeal through clear purpose, rhythm and distinctive shape rather than stereotypes about bodies or cultures. An appealing antagonist can still have unkind goals. Ask a viewer to retell the action before you explain it.",
    assignment: "Design three readable poses and revise a cluttered shot",
    steps: [
      "Write “Pip notices a light but is unsure” and thumbnail a wide frame with only character, light and ground.",
      "Draw three different intention poses as black silhouettes; separate hands from the torso where needed.",
      "Choose one pose and add a centre line and wraparound contour. Draw a matching three-quarter view without changing body volume.",
      "Make an A/B pair: restrained acting and one deliberately exaggerated lean or eye direction. Keep the identity unchanged.",
      "Add three background distractions to a duplicate, then remove or reduce them until the light and reaction read first.",
      "Show both versions silently to your partner. Save the original, feedback and revised frame, noting what the viewer actually understood.",
    ],
    question: "Which principle makes the important idea clear to the audience?",
    answer: "Staging",
    terms: [
      {
        term: "Staging",
        definition:
          "Presenting an idea so the audience can clearly understand it.",
      },
      {
        term: "Solid drawing",
        definition:
          "Drawing with an understanding of volume, perspective and balance.",
      },
      {
        term: "Appeal",
        definition:
          "Engaging clarity and personality in a design or performance.",
      },
      {
        term: "Exaggeration",
        definition:
          "Pushing a chosen characteristic or action to communicate it more clearly.",
      },
    ],
    adult:
      "Create silhouettes, a consistent three-quarter construction and a restrained/exaggerated comparison. Record a blind readability test and revise the least clear pose.",
    young:
      "Draw a curious bean in three poses and ask your partner what it sees. Use a ball-like centre line to turn the body and keep one memorable feature unchanged.",
    shared:
      "Give each other five seconds to inspect a frame, then hide it and describe the main idea. Revise the composition rather than blaming the viewer.",
    criteria: [
      "A viewer can identify the intended action without your explanation.",
      "The turned pose retains volume/proportion guides and recognizable identity.",
      "The saved A/B frame isolates one exaggeration and documents feedback-led revision.",
    ],
    reflection: [
      "Did a clearer silhouette help more than adding detail?",
      "What did exaggeration strengthen, and what did you choose not to exaggerate?",
    ],
    example:
      "Original study: a small cream bean with one square pocket notices a firefly-like drawn light. The light is an abstract dot, not a copied franchise prop or character.",
    observe:
      "In the staging, exaggeration, solid-drawing and appeal sections, pause on a pose and predict the viewer’s first point of attention. Select short excerpts rather than watching the whole video within one block.",
    segment:
      "4:14 staging; 18:22 exaggeration; 19:55 solid drawing; 21:38 appeal",
    research:
      "Use the verified educator’s chapter list to compare a clear and unclear example; retain your own original drawings rather than copying their assets.",
    visual: {
      caption:
        "Original pose-direction plan: neutral → notice → lean → settle. Eye direction and silhouette must make the intention clear; the dots indicate body centres only. Draw the silhouette comparison in the six-step exercise.",
      poses: [
        { label: "Neutral", x: 40, y: 100 },
        { label: "Notice", x: 120, y: 100 },
        { label: "Lean", x: 200, y: 80 },
        { label: "Settle", x: 280, y: 95 },
      ],
    },
  },
  {
    id: "foundation-walk",
    title: "A first walk cycle: contacts, passing and looping",
    prerequisites:
      "Complete the jump/balance, pendulum and overlap workshops. Use the same simple original character; no anatomy detail or 3D rig is needed.",
    objectives: [
      "Identify contact, down, passing and up poses for both steps.",
      "Track planted feet and the body’s rise/fall.",
      "Close a loop without an accidental duplicate endpoint.",
    ],
    simple:
      "A walk cycle is a repeating pattern of weight changes between feet. In a simple side-view walk, a contact pose shows the legs apart; a down pose absorbs weight; a passing pose brings one foot past the supporting leg; an up pose prepares the next contact. A cycle contains both the left and the right step, not just one leg swing.",
    detailed:
      "Choose either a travelling walk or a walk in place and state which. In a travelling walk the planted foot remains fixed on the ground while the body moves over it. In an in-place cycle the planted foot appears to travel backward relative to the stationary body; its speed must match the implied ground travel or it will slide when composited. For the first study, use a travelling two-step strip with ground marks. Draw the hips as a mass that dips after contact and rises before the next contact. Let the free foot clear the ground on an arc, and keep leg lengths broadly consistent. Arms often oppose legs but personality can change their rhythm; begin without arms if they hide the mechanics. Plan key poses pose-to-pose, then fill transitions. Straight-ahead animation instead develops each next drawing in sequence and is useful for discovering loose motion, but needs checks against drift. For a loop, compare the last sampled pose with the next contact; do not export the first pose twice and create a hitch. An introductory cycle is not mastery of locomotion or a substitute for later running/acting studies.",
    assignment: "Build a two-step walk study and diagnose one loop seam",
    steps: [
      "Draw a side-view ground line and two landing marks. Label left and right feet using different pencil marks, not only colour.",
      "Block left contact, down, passing, up, then right contact. Mirror the roles for the second step while keeping the body volume.",
      "Pin each supporting foot to its ground mark and move the hips forward over it. Trace the free foot’s clearance arc.",
      "Add in-betweens at your chosen FPS; use 16 or 24 frames only as a starting experiment, not a rule about natural walking speed.",
      "For an in-place loop variation, remove overall body travel and match backward foot motion to the implied ground speed. Play several repeats and inspect the seam.",
      "Save contact/passing keys, one playback or numbered strip, and A/B seam versions. Identify and correct a sliding support foot, pop or duplicate endpoint.",
    ],
    question: "Does a complete walk cycle contain one step or two steps?",
    answer: "Two steps",
    terms: [
      {
        term: "Walk cycle",
        definition:
          "A repeating locomotion pattern containing a left and a right step.",
      },
      {
        term: "Contact pose",
        definition: "A key moment where a moving foot meets the ground.",
      },
      {
        term: "Passing pose",
        definition: "A pose where the free leg passes the supporting leg.",
      },
      {
        term: "Pose-to-pose",
        definition: "Planning important poses first, then filling transitions.",
      },
      {
        term: "Straight-ahead",
        definition:
          "Developing animation sequentially, one drawing after another.",
      },
    ],
    adult:
      "Build a labelled travelling two-step strip and test an in-place variant. Annotate foot-lock, hip height and loop seam; compare two timings without claiming one is universally correct.",
    young:
      "Make a paper two-step walk with L/R feet and ground marks. Show contact and passing on each side, then explain which foot carries the body. Arms and details are optional.",
    shared:
      "One learner watches only planted feet; the other watches only body height. Combine notes and correct one problem before adding any decoration.",
    criteria: [
      "Both left/right steps contain identifiable contact and passing poses.",
      "Support and ground motion are consistent with the stated travelling or in-place method.",
      "Saved keys and repeat/seam comparison demonstrate one corrected sliding or popping problem.",
    ],
    reflection: [
      "Did adding drawings help, or did the key poses need changing?",
      "Which ground/contact observation will help when you animate a run later?",
    ],
    example:
      "Original study: Pip walks two steps to deliver a blank envelope. Begin with a neutral gait, then save a slower cautious variation as an experiment, not an approved production walk.",
    observe:
      "Krita’s official walk-cycle tutorial shows mirrored contacts, timeline planning and onion skin. Observe where the supporting foot is relative to the body. The principles video supplies arcs/timing context, not a full walk tutorial.",
    segment: "12:57 arcs; 16:11 timing",
    research:
      "Follow the “Introduction to animation: How to make a walk cycle” section in Krita documentation. Work on paper if installation or internet is unavailable after planning.",
    visual: {
      caption:
        "Original two-step pose chart: left contact → left support/passing → right contact → right support/passing → next left contact. Last contact is the next cycle boundary, not an extra duplicated export frame.",
      poses: [
        { label: "L contact", x: 35, y: 100 },
        { label: "Passing", x: 105, y: 90 },
        { label: "R contact", x: 175, y: 100 },
        { label: "Passing", x: 245, y: 90 },
        { label: "Next L", x: 315, y: 100 },
      ],
    },
  },
];
