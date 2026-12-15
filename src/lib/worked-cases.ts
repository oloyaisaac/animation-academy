import { finishFinalCase } from "./finish-final-case";
import { voiceRigCases } from "./voice-rig-cases";
import { featureCase } from "./feature-case";
import { characterCases } from "./character-cases";
/** Original teaching case. No franchise characters, performer likenesses or third-party artwork. */
export type WorkedCase = {
  id: string;
  title: string;
  lessonIds: string[];
  overview: string;
  artifacts: { title: string; body: string }[];
  media?: {
    src: string;
    kind: "image" | "video" | "audio" | "download";
    title: string;
    caption: string;
  }[];
  adult: string;
  young: string;
  shared: string;
  criteria: string[];
  transfer: string;
};
export const workedCases: WorkedCase[] = [
  {
    id: "lantern-route-pilot",
    title: "Lantern Route: complete original pilot and revision case",
    lessonIds: ["day-5", "day-6"],
    overview:
      "A complete small-scale pilot screenplay, not an excerpt or a learner's finished submission. Two speaking characters, three reusable locations and a harmless delivery problem constrain production. The estimated 5–7 minute runtime must be measured with a read-through and boards; it is not a guaranteed page-to-minute conversion. The existing First Light animatic is a separate 36-second visual study, not a filmed version of this whole pilot.",
    artifacts: [
      {
        title: "Three developed concepts and selection",
        body: `A — LANTERN ROUTE. A courier who measures success by arriving first must get a light-seed to a communal beacon before the evening signal. The footbridge is closed for maintenance. A patient boatkeeper offers a slower crossing, but she first tries to solve everything alone. The costly choice is to give up her fastest-delivery badge to carry a shared lamp steadily. Emotional promise: asking for help can be an act of responsibility. Production: two voices, three locations, one boat, no crowds or dangerous stunt.

B — THE CLOUD CUPBOARD. A shy weather archivist hides a noisy raincloud before an inspection. Keeping it quiet dries out the archive's living plant labels. She must admit the mistake and invite her visitor to turn the noisy cloud into a gentle watering rhythm. Distinct engine: concealment versus honesty, not a delivery race. Production: one interior, cloud shape changes, two characters; water effects would need a small test.

C — THE BORROWED ECHO. A proud bell-maker tunes a village's silent signal tower by copying yesterday's echo. Each copied note drifts farther from what the residents need today. She chooses to listen to their work rhythms and makes a new signal together. Distinct engine: imitation versus observation. Production: sound-dependent storytelling; three voice parts and a clearly owned original sound palette.

Selection: A has the clearest visible goal and lowest environment/voice cost for this pilot. B is a strong later short. C is retained as a concept, not inserted as a distracting subplot. Reject a selection based only on which premise sounds most expensive or epic.`,
      },
      {
        title: "Pilot screenplay — THE LIGHT THAT ARRIVED TOGETHER",
        body: `LANTERN ROUTE
Pilot: THE LIGHT THAT ARRIVED TOGETHER
Original educational screenplay — complete story, development draft 2

1. INT. LAMP WORKSHOP — LATE AFTERNOON
A brass bell ticks above a workbench. Beneath it: an empty cradle for a light-seed. MIRA, an angular teal courier, lines up three delivery tags with military precision. Her sleeve bears a small FASTEST ROUTE badge.

PIP, a rounder ochre boatkeeper, brings a padded seed jar. A warm pulse lights their faces. A tag reads: BEACON — EVENING SIGNAL.

MIRA
One seed. One route. Before the bell.

She lifts the jar, tests its weight, and reaches for the door. Pip places a folded cloth beside her hand.

PIP
It likes a steady ride.

Mira pockets the cloth without looking at it. She taps her badge. Pip watches the jar wobble, then picks up an unlit shared lamp.

2. EXT. WORKSHOP PATH — CONTINUOUS
Mira marches toward the bridge. Pip follows at an easy pace. Three footprints on a painted route sign lead straight across; a small blue boat symbol curves around the marsh.

MIRA
The straight line is faster.

PIP
Usually.

Mira is already beyond the sign. A breeze turns it slightly, revealing a clearly painted bridge-maintenance marker on its back. Pip straightens the sign so the warning faces the path. The audience sees it before Mira does.

3. EXT. MARSH DOCK — MOMENTS LATER
The footbridge gate is closed. A plain sign reads REPAIRS — USE BOAT. There is no gap inviting a jump and no dangerous crossing shown. Mira stops behind the gate. The jar gives one anxious flicker.

Pip ties his boat securely to the dock.

PIP
Room for two and a small light.

Mira studies the boat's long curved route on the sign, then the bell tower beyond the reeds. She tightens her grip on the jar.

MIRA
There must be a shorter way.

4. EXT. MARSH DOCK — CONTINUOUS
Mira tries a grand pointing gesture, as though a new path will appear. Nothing changes. She consults her delivery tags. They are all neatly numbered; none is a map. She turns a tag sideways. Still not a map.

Pip suppresses a smile and offers the route board. Mira gives one embarrassed smile back, then looks away. The jar dims when she shakes it in her hurried search.

PIP
We can leave when you're ready.

He sits rather than tugging her aboard. Mira has to make the choice herself.

5. INT. LAMP WORKSHOP — SHORTLY AFTER
Mira returns to the bench for a carrying solution. Through the window, the dock and waiting boat remain visible. She places the jar in a rigid delivery frame and shakes the empty frame to demonstrate her idea. Its metal sides rattle loudly. The seed's glow retreats.

Pip stands at the open door, keeping the shared lamp level.

MIRA
If I hold it tight enough—

A tiny rattle interrupts her. She stops. The room goes quiet. Without movement, the seed brightens a little.

Mira unfolds the cloth. For the first time, she feels rather than displays its softness.

6. INT. LAMP WORKSHOP — CONTINUOUS
Mira wraps the jar in the cloth and places it in the shared lamp. The fit is almost right, but one latch hangs loose. She searches her tags for a fastening piece. Too thin. Too short. Her hand reaches her FASTEST ROUTE badge.

She pauses with her fingers on it. Pip notices, but says nothing.

MIRA
This should hold it.

She removes the badge and uses its broad pin to secure the cloth strap outside the glass. Nothing touches the seed. Pip tests the strap gently. It holds.

Mira looks once at the bare patch on her sleeve. Then she offers Pip one side of the lamp handle.

MIRA
Will you take the other side?

7. EXT. MARSH DOCK — LATER
Pip steadies the boat while Mira boards through the level dock entrance. She sits before accepting the lamp. He unties the boat and takes his place. The jar glows steadily inside its padded cradle.

Mira looks toward the straight bridge route, then turns her attention to Pip's rowing rhythm. Her free hand starts to count quick beats. She stops it and matches his slower timing instead.

PIP
Ready?

MIRA
Ready together.

They move away from the dock. The closed gate recedes safely behind them.

8. EXT. MARSH WATER — CONTINUOUS
Reeds pass in the foreground. Workshop, water and beacon form three readable depth planes. Pip rows. Mira holds the lamp level with both hands; no one stands or performs a risky boat stunt.

A low branch brushes the lamp's cloth shade. Mira starts to jerk it away, catches herself, and lowers it gently. The light remains even.

MIRA
I thought being fast meant never waiting.

Pip completes a stroke before answering.

PIP
Waiting can be work, too.

The bell gives its first warning note. Mira looks at the beacon, then at the lamp. Instead of urging Pip faster, she adjusts the loose cloth corner. Her changed action answers the opening boast.

9. EXT. BEACON LANDING — EVENING
The boat reaches a sheltered landing. Pip ties it before either character steps out. The beacon door has a broad, low threshold. A picture on it shows two hands carrying one lamp.

Mira reaches for the handle alone out of habit. The lamp tilts a fraction. She stops, looks at Pip and shifts her hand to one side.

Pip takes the other. They lift on the same quiet count. The badge on the strap catches the last daylight. Its words now face inward.

10. INT. BEACON ROOM — CONTINUOUS
An empty cradle waits in the centre of the room. Mira and Pip lower the lamp into it. A beam catches the seed's glow, carrying it up the beacon's glass fins. Warm patches spread across the floor.

The final bell note begins. The signal is lit before the note fades. No explosion, supernatural power increase or unexplained rescue solves the problem: the established seed, padded cradle and shared carrying action do.

Mira exhales. Pip smiles at the bare patch on her sleeve, then at the working lamp. She smiles back without covering the patch.

11. EXT. BEACON PATH — DUSK
The marsh now holds two small pools of warm light: workshop and beacon. Mira rewrites her delivery tag. ARRIVED is followed by two short signature lines. She signs one and hands Pip the pencil.

MIRA
I was late to the dock.

PIP
But the light wasn't late to the village.

He signs. Mira pins the completed tag to the route board, where the blue boat symbol is just as clear as the straight bridge line.

12. INT. LAMP WORKSHOP — NEXT MORNING
Mira lays out new tags, leaving room for two names. A small parcel on the bench begins to CHIRP. She lifts a corner of its cloth cover. Two curious, harmless eyes blink back.

Mira looks at the parcel, then toward the dock. Pip appears in the doorway with a larger folded cloth.

MIRA
We'll need a different plan.

Together they study the route board.

FADE OUT.
END OF PILOT.`,
      },
      {
        title: "Causal structure, subplot and season/feature boundary",
        body: `Setup: Mira equates speed with responsibility; the light requires steadiness. Commitment: she accepts the evening delivery. Act-one turn: a maintained, clearly closed bridge removes the preferred route. Attempts: searching for a nonexistent shortcut and using a rigid frame worsen the problem. Midpoint discovery: the seed responds to calm handling, not force. Crisis: Mira must surrender the badge she uses to define herself. Decision: use it to secure the cradle and explicitly ask Pip to share the load. Climax: she repeats that choice at the beacon rather than reverting to solo carrying. Resolution: a joint delivery tag replaces individual ranking.

Relationship subplot: Pip wants to help without taking away Mira's agency. He offers the cloth/boat, waits instead of grabbing the jar, and accepts her invitation. Remove this thread and the main story's shared carrying choice loses emotional meaning; it is not an unrelated second adventure.

Six-episode progression: 1 shared route; 2 a chirping parcel requires listening rather than silence; 3 fog requires a jointly drawn tactile route map; 4 an excess of parcels requires prioritising community needs rather than speed; 5 a repaired bridge tempts Mira back to solo work; 6 both routes are scheduled together for a village event. Each problem changes conditions and tests a learned choice. These are development loglines, not completed episode scripts.

Feature possibility: a proposed regional route might connect several islands, but community needs conflict. Before expanding, write a sustained central conflict and new reversals, a complete ending and a measured feasibility plan. Repeating six deliveries is not a feature screenplay. The pilot is complete; a feature screenplay is NOT claimed by this package.`,
      },
      {
        title: "Actual revision A/B and assessment",
        body: `Draft1 scene6: Pip says, “Your flaw is that you are proud. You must learn teamwork.” Mira instantly agrees. Problem: dialogue names the theme, the change has no cost and Pip solves Mira's internal problem for her.

Draft2 above: Mira tests the frame, notices the seed settle, considers her badge and chooses to turn it into the strap fastener. Pip leaves space for her decision. The theme is carried by a prop, silence, cost and action. Observation: a viewer can describe the decision even if the line “Will you take the other side?” is removed.

Draft1 ending: the lamp lights because a new magic spark appears. Problem: no setup, so the result is arbitrary. Draft2: seed, padded cradle and steady shared carrying are established before their payoff. Track these setups in scenes1/5/6 and payoffs8/9/10.

Review this authored case, do not invent a human approval: point to one scene where the plan changes, identify the cost of Mira's choice, and test whether scene8 repeats information. A partner might reasonably shorten scene4 or combine scenes5/6. Preserve the causal turn if making that revision. The complete screenplay is a worked development draft, not a guaranteed production-ready or independently approved pilot.`,
      },
    ],
    adult:
      "Time a read-through, mark a 12-shot minimum board plan, and revise one exposition-heavy passage without adding locations. Retain A/B text and record what a reader actually misunderstood.",
    young:
      "Draw the bridge warning, the badge choice and the joint delivery tag. Explain Mira's different beginning/end choices. Invent three original concept drawings rather than copying these characters.",
    shared:
      "Read Mira/Pip, exchange roles, and record one observation about a visible action and one about a pause. Each person keeps separate reflection/evidence; no automatic completion is awarded.",
    criteria: [
      "Three concepts have different dramatic engines and a reasoned feasible selection.",
      "The complete pilot has a setup, escalating attempts, costly protagonist choice and caused ending.",
      "An A/B revision replaces explanation with visible action and cites specific scene evidence.",
    ],
    transfer:
      "Change the goal from delivering light to returning a lost sound. Which established rule, prop setup and ending must change? Rewrite two linked scenes and explain why changing only names is insufficient.",
  },
  {
    id: "lantern-route-world",
    title: "Lantern Route: reusable world and three-location environment bible",
    lessonIds: ["day-5", "day-12"],
    overview:
      "A bounded original series world connected to the pilot: one marsh settlement, three reusable locations and a visible route system. Its rules constrain storytelling and art instead of serving as unexplained rescue devices. Downloadable location layers are original procedural teaching plates, not commissioned production paintings.",
    artifacts: [
      {
        title: "World bible: geography, culture, history and rules",
        body: `Geography: the Lamp Workshop occupies the west bank; Marsh Dock joins the workshop path to a slow navigable channel; the Beacon House stands on the east bank. A maintenance footbridge offers a straight route when open. The boat channel curves south around reeds. Screen convention for the pilot: progress toward the beacon is left-to-right; a reverse angle needs a neutral re-establishing shot. The route map is diagrammatic, not a physically surveyed chart.

Culture: completed deliveries carry two signature spaces—sender/courier and receiving partner. In the pilot Mira initially ignores that convention. Quiet is useful for listening, not a moral demand that a child never make noise. The evening bell coordinates a communal light signal; missing a practice signal is a repairable logistical problem, not a threat of injury or punishment.

History: spring flooding led residents to keep both footbridge and boat routes. Maintenance closures are normal care, not evidence that a character must attempt a dangerous crossing. Pip helped paint the blue boat symbols. Mira's fastest-route badge predates the shared tag system; neither character is a villain.

Rule1: light-seeds glow steadily when cushioned and handled calmly. Rule2: they power only the nearby prepared lamp/cradle, not every object at a distance. Rule3: the shared lamp carries light; it does not create extra seeds. Rule4: bells signal times; they do not stop weather or repair bridges. Rule5: travel takes time and every character follows the same route availability. Costs: padding, steady handling, preparation and cooperation. Prohibited shortcut: a new magic ability cannot appear in the final scene to solve an established obstacle.

Architecture/visual identity: broad, accessible thresholds; rounded roof shapes contrasted with Mira's angular tags; teal travel gear, ochre shared lamps, muted blue marsh and warm signal light. Colour is a production convention, not a universal psychological fact. All lettering and signs remain legible in a grayscale value test.

Character-place relationships: Mira organises the workshop as if it were a race timetable; Pip reads the dock as a place to pause and observe. The beacon's two-hand cradle picture makes the cultural value physical. The same location may feel different through blocking/light without acquiring an incompatible new floor plan.`,
      },
      {
        title: "Three-location art/continuity specification",
        body: `L01 LAMP WORKSHOP — interior, west bank. Layout: door screen-right toward dock, workbench left, wide window centred, bell above bench. Prop anchors: padded jar cradle and tag rack. Palette: cool navy shadow, teal bench, warm ochre task lamp. Main view is one-point toward the back wall; draw the horizon at the window centre and make receding bench/window edges converge consistently. Use a separate low-angle three-point study to explore height; never mix its convergence into this eye-level master. Day/evening variants change light, not door position.

L02 MARSH DOCK — exterior, west bank. Layout: dock enters from lower-left; channel runs toward beacon on right; closed footbridge gate sits behind the dock, never on the boat's departure edge. Reeds foreground, dock/boat middle, beacon silhouette background. Water reflects nearby large values as broken vertical shapes, not a perfect upside-down photograph. Wind shifts reeds together before the boat responds. A two-point prop study of the dock's storage box uses separate left/right vanishing points on one horizon.

L03 BEACON HOUSE — east bank landing and simple interior. Exterior path curves to a low broad door; interior cradle central, glass fins above, sheltered mooring outside. Preserve the threshold and mooring between shots. Light is motivated by the lamp, spreading through prepared fins; do not introduce a second sun. A low camera can use three-point vertical convergence; label that study separately from the flat master plate.

Reuse: background, midground and foreground layers are separately downloadable. Move nearer layers faster for a small parallax test; their finite edges require overscan or a limited move. These 960×540 teaching plates are not infinite 3D scenes. Rain, fog and night variants should be versioned overlays. Keep the clean master unchanged. A camera change beyond the plate's perspective needs a redraw or a real3D setup, not an arbitrary stretch.`,
      },
      {
        title: "World state and reusable asset handoff",
        body: `Pilot start: bridge=CLOSED_FOR_MAINTENANCE; seed=WORKSHOP_JAR; badge=MIRA_SLEEVE; lamp=PIP_UNLIT; boat=WEST_DOCK. Scene6: seed=PADDED_LAMP; badge=STRAP_FASTENER. Scene8: boat=CHANNEL; both characters seated. Scene9: boat=MOORED_EAST; lamp=CARRIED_BY_TWO. Scene10: lamp=BEACON_CRADLE, signal=LIT. Scene12: new parcel=WORKSHOP; the seed is not simultaneously back in Mira's pocket.

Episode reset is explicit: after receiving the joint delivery tag, the community maintains the beacon; the next episode begins another morning. Do not silently teleport the only seed back into the courier's bag. The repaired bridge can reopen in episode5 only with an establishing change to the gate/sign.

Asset IDs: ENV-L01-WORKSHOP, ENV-L02-DOCK, ENV-L03-BEACON; PROP-JAR01, PROP-LAMP01, PROP-TAG01, PROP-BADGE01, VEH-BOAT01. Store master, camera plate, weather overlay and export separately. Suggested names: ENV-L02-DOCK_MASTER_v001, ENV-L02-DOCK_EVENING_v002, SH008_DOCK_CAM-A_v003. A filename is not a version history or backup: retain the actual prior file and Studio handoff note.

Handoff packet: location ID, layout/map, horizon and intended camera, palette/lighting note, layer order, source file, permitted parallax distance, scene-state changes and unresolved defects. Reviewer checks a visible invariant rather than ticking “looks good”. These examples carry no fabricated human reviewer sign-off.`,
      },
    ],
    adult:
      "Make a one/two/three-point construction overlay, then use the three supplied location layer sets to plan a five-shot visit. Record camera limits, light changes, prop states and a clear handoff version.",
    young:
      "Draw a safe route between the three places. Place Mira, Pip and the lamp with paper tokens after scenes1/6/10. Explain one rule the ending must obey.",
    shared:
      "One person stages a shot; the other checks the location bible without explanation. Deliberately introduce one continuity error, record its observation, and repair it in a new version.",
    criteria: [
      "Map, three locations and story travel agree; rules constrain the resolution.",
      "Foreground/middle/background, horizon/perspective, motivated light and prop anchors are identified for each reusable location.",
      "A scene-state ledger and versioned handoff expose and repair a specific continuity error.",
    ],
    transfer:
      "Close the boat channel rather than the bridge. Which world rule, scene, map annotation and asset state must change to preserve a fair, safe story? Supply a revised route and two affected boards.",
  },
  ...characterCases,
  featureCase,
  ...voiceRigCases,
  finishFinalCase,
];
export function casesForLesson(id: string) {
  return workedCases.filter((c) => c.lessonIds.includes(id));
}
export function validateWorkedCases(
  value: unknown,
  lessonId: string,
): asserts value is WorkedCase[] {
  if (!Array.isArray(value) || value.length > 20)
    throw new Error("Invalid worked cases");
  const ids = new Set<string>();
  const text = (v: unknown, min = 1) =>
    typeof v === "string" && v.trim().length >= min && v.length < 60000;
  for (const c of value as WorkedCase[]) {
    if (
      !c ||
      !text(c.id) ||
      ids.has(c.id) ||
      !text(c.title) ||
      !text(c.overview, 100) ||
      !Array.isArray(c.lessonIds) ||
      !c.lessonIds.includes(lessonId) ||
      !Array.isArray(c.artifacts) ||
      c.artifacts.length < 2 ||
      c.artifacts.length > 20 ||
      c.artifacts.some((a) => !a || !text(a.title) || !text(a.body, 200)) ||
      !text(c.adult, 40) ||
      !text(c.young, 40) ||
      !text(c.shared, 40) ||
      !text(c.transfer, 80) ||
      !Array.isArray(c.criteria) ||
      c.criteria.length !== 3 ||
      c.criteria.some((t) => !text(t, 30))
    )
      throw new Error("Invalid worked case");
    if (
      c.media !== undefined &&
      (!Array.isArray(c.media) ||
        c.media.length > 150 ||
        c.media.some(
          (m) =>
            !m ||
            !["image", "video", "audio", "download"].includes(m.kind) ||
            !text(m.title) ||
            !text(m.caption) ||
            !/^\/examples\/[a-z0-9/-]+\.[a-z0-9]+$/.test(m.src) ||
            m.src.includes(".."),
        ))
    )
      throw new Error("Invalid worked case media");
    ids.add(c.id);
  }
}
