import { glossaryDetails } from "./glossary-details";
import type { Lesson } from "./curriculum";
export const glossaryCategories = [
  "Animation fundamentals",
  "Movement and physics",
  "Character design",
  "Storytelling",
  "Storyboarding",
  "Cinematography",
  "Background art",
  "AI prompting",
  "Image generation",
  "Video generation",
  "Character acting",
  "Audio",
  "Lip-sync",
  "Editing",
  "2D animation",
  "3D animation",
  "Production",
  "Film business",
] as const;
// Existing authored entries use editorial topic indices. Adapt their category without changing term IDs or bookmarks.
function categoryFor(index: number, term: string) {
  const overrides: Record<string, number> = {
    Storyboard: 4,
    Animatic: 4,
    "Cut-out": 14,
    "Onion skin": 14,
    "Pose-to-pose": 14,
    "Straight-ahead": 14,
    CGI: 15,
    Rig: 15,
    Rendering: 15,
    Texture: 15,
    "Brand identity": 17,
    Licence: 17,
    "Rights ledger": 17,
    "Chain of title": 17,
    Distribution: 17,
    "Content calendar": 17,
    Engagement: 17,
  };
  const mapped = [0, 1, 2, 3, 10, 6, 3, 5, 7, 8, 2, 1, 11, 12, 11, 9, 13, 16];
  return glossaryCategories[overrides[term] ?? mapped[index] ?? 0];
}
export type GlossaryEntry = {
  id: string;
  term: string;
  simple: string;
  detail: string;
  example: string;
  category: string;
  lessonIds: string[];
  related: string[];
  authoredDetail: boolean;
  senses: { definition: string; lessonIds: string[] }[];
};
const additions: [string, number, string, string, string, string][] = [
  [
    "Exposure",
    0,
    "How many timeline frames hold one drawing.",
    "A timeline frame and a unique drawing are not the same unit. At 24 FPS, a drawing held for two frames lasts one twelfth of a second; changing exposure changes duration without necessarily creating another drawing. Choose holds deliberately and check playback rather than assuming every frame must be different.",
    "In a 24 FPS, 12-frame shot, six drawings held two frames each occupy half a second.",
    "day-1",
  ],
  [
    "Spacing chart",
    1,
    "A plan showing the positions of an object at equal time steps.",
    "The gaps describe speed changes when time intervals stay equal. Close positions suggest slower motion and wide gaps suggest faster motion. Number the samples, mark the direction and keep the camera fixed so a camera move does not disguise the spacing.",
    "A paper ball visits x=0, 1, 4, 9 and16 at equal time steps: increasing gaps create acceleration.",
    "day-2",
  ],
  [
    "Line of action",
    2,
    "A guiding curve that expresses the main direction of a pose.",
    "It is a planning aid, not a visible skeleton or a compulsory bend through every body part. Build the pose around a clear intention, then check balance, silhouette and anatomy or your stylized design rules. A strong curve cannot rescue an unreadable goal.",
    "An original gardener reaching for a high seed pod uses one rising curve; the supporting foot stays under the body.",
    "day-7",
  ],
  [
    "Story beat",
    3,
    "A meaningful change in what a character wants, knows or does.",
    "A beat is not merely a new sentence or camera cut. It changes the situation and gives the audience a reason to anticipate what follows. During revision, describe the before/after state and remove repetitions that add no new information.",
    "Nia pulls a leaking can toward the seed, notices a wet trail, then chooses to guide the leak with a leaf. Noticing the trail is a new beat.",
    "day-5",
  ],
  [
    "Acting choice",
    4,
    "A specific intention made visible through pose, timing and attention.",
    "Start with what the character wants from the situation, not a generic emotion label. Compare two actions with the same line of dialogue but different goals. Record your own safe reference or draw thumbnails; do not assume a rig or generator supplies motivation.",
    "On “That is mine,” a gardener may protect a fragile seed or proudly offer it. The gaze and hand shape change the meaning.",
    "day-17",
  ],
  [
    "Value grouping",
    5,
    "Organizing light and dark shapes so important action reads clearly.",
    "Treat the background and character as a few large value masses before adding texture. Detail does not automatically improve readability. A grayscale thumbnail can reveal whether the focal shape merges with the background, though colour and motion also affect the final shot.",
    "A mid-dark original bird reads against a pale garden wall; dark leaf texture directly behind it is simplified.",
    "day-12",
  ],
  [
    "World rule",
    6,
    "A repeatable fact that limits what can happen in a fictional setting.",
    "Useful rules create choices and consequences instead of explaining everything away. Record how the rule affects props, behaviour and story problems. If an exception occurs, establish its cost or explanation so continuity does not depend on convenience.",
    "In a tiny greenhouse town, seeds glow only after rain. A dry-day episode must solve the water problem rather than invent unlimited glow.",
    "day-5",
  ],
  [
    "Screen direction",
    7,
    "The apparent direction of movement or looking across the image.",
    "Consistent screen direction helps viewers connect adjacent shots. Crossing an established axis without reorientation can reverse the apparent positions of characters. A neutral shot, visible camera move or clear new establishing view can deliberately reset the relationship.",
    "An original bird travels left to right toward a tree; the next shot keeps that direction instead of unexpectedly sending it back.",
    "day-10",
  ],
  [
    "Prompt variable",
    8,
    "One named part of a generation request that you deliberately change.",
    "Treat a prompt as a testable instruction set, not a magic incantation. Preserve the brief and fixed identity descriptions while changing one variable when comparing results. Record actual outputs and settings; repeated wording is not a guarantee of deterministic results.",
    "Compare soft morning light with overcast light while keeping the original gardener, pose and camera description fixed.",
    "day-11",
  ],
  [
    "Image selection",
    9,
    "Choosing a generated or drawn image against the brief rather than personal novelty.",
    "Check composition, identity, visible defects, reuse needs and rights before choosing. A beautiful image can still be unsuitable for the shot if hands, perspective or focal action are unclear. Keep rejected examples and explain the failure so the next iteration has a purpose.",
    "Choose the less ornate garden view because the clear empty path leaves room for the character to walk.",
    "day-12",
  ],
  [
    "Identity anchor",
    10,
    "A fixed observable design feature used to recognize a recurring character.",
    "Specify a small set of measurable shapes, proportions, colours and costume rules, then compare variants against the reference. A prompt, seed or reference upload does not guarantee those traits survive. Distinguish allowed acting changes from forbidden identity drift.",
    "The original bird keeps a triangular beak, round head and two tail feathers even when its expression changes.",
    "day-13",
  ],
  [
    "Contact pose",
    11,
    "The planned pose at the moment a moving body meets a surface.",
    "A contact is one event in an action, not a recipe for convincing weight by itself. Compare approach spacing, support, compression and recovery. In a walk cycle, contacts must connect to passing and opposite contact without a visible position jump at the loop.",
    "A drawn soft ball meets the ground on frame6; compression follows with approximate volume preserved.",
    "day-2",
  ],
  [
    "Dialogue intention",
    12,
    "What a speaker is trying to achieve with a line.",
    "Record the purpose and listener relationship before choosing loudness or pitch. A clear performance can be quiet. Capture only consenting original speech in a safe place, and never use a recognisable person’s cloned voice without the required permission and rights.",
    "“Wait” can ask a friend for help or warn them about a spilled watering can; the timing and breath differ.",
    "day-18",
  ],
  [
    "Viseme",
    13,
    "A visible mouth shape associated with one or more speech sounds.",
    "Speech sounds and mouth shapes do not map one-to-one. Adjacent sounds influence each other, and readable key mouth shapes often matter more than drawing a change for every sound. Check the actual recorded audio and facial acting rather than mechanically cycling letters.",
    "For an original “maybe,” plan the closed-lip M shape, open vowel shapes and transitions while the eyes retain the character’s intention.",
    "day-18",
  ],
  [
    "Room tone",
    14,
    "The steady background sound of a recording space.",
    "A clean short recording of a quiet room can help bridge edits made in that same space. It is not complete silence, and abrupt background changes can reveal a cut. Do not treat noise reduction as permission to record with clipping or intrusive background audio.",
    "Two original dialogue takes are joined with a consistent low-level room bed rather than a sudden digital-silent gap.",
    "day-18",
  ],
  [
    "Temporal consistency",
    15,
    "How reliably identity and scene features persist across a clip’s frames.",
    "Inspect the whole clip and representative frames for changing proportions, disappearing props and unstable backgrounds. A strong first frame does not prove a usable sequence. Keep one motion goal, compare to the brief and retain a rejection reason before spending another attempt.",
    "A generated original bird keeps its two tail feathers and beak shape throughout a turn; an extra feather appearing mid-clip is a rejection.",
    "day-16",
  ],
  [
    "Safe title area",
    16,
    "A deliberately protected region where important text stays readable.",
    "Delivery platforms crop and overlay controls differently, so there is no single universal safe margin that guarantees every device. Check the actual target specifications and a representative phone preview. Reframe and reposition titles for vertical and horizontal versions instead of blindly cropping one master.",
    "An original 40-second short gets separate title layouts for its wide and vertical exports so the character’s face and subtitles remain visible.",
    "day-20",
  ],
  [
    "Chain of title",
    17,
    "The records showing who owns or has permission to use a production’s rights.",
    "Keep authorship, contributor agreements, music/asset licences and permitted uses attached to the project. A software licence or an AI vendor’s output clause is not a universal clearance of character likenesses, trademarks, training disputes or someone else’s recording. Seek appropriate legal advice for a real commercial release.",
    "A short’s project folder retains the original script author record, performer consent and the exact music licence rather than only an export file.",
    "day-23",
  ],
];
export const termId = (term: string) =>
  `term:${term.normalize("NFKC").trim().toLowerCase()}`;
export function buildGlossary(lessons: Lesson[]): GlossaryEntry[] {
  const map = new Map<string, GlossaryEntry>();
  for (const lesson of lessons)
    for (const term of lesson.terms) {
      const id = termId(term.term);
      const previous = map.get(id);
      if (previous) {
        const sense = previous.senses.find(
          (s) => s.definition === term.definition,
        );
        if (sense) {
          if (!sense.lessonIds.includes(lesson.id))
            sense.lessonIds.push(lesson.id);
        } else
          previous.senses.push({
            definition: term.definition,
            lessonIds: [lesson.id],
          });
        if (!previous.lessonIds.includes(lesson.id))
          previous.lessonIds.push(lesson.id);
        continue;
      }
      map.set(id, {
        id,
        term: term.term,
        simple: term.definition,
        detail: `Lesson context — ${lesson.simple}`,
        example: `Practice this idea in “${lesson.assignment}”. Compare two attempts and explain which observation supports your choice.`,
        category: categoryFor(
          [
            0, 0, 0, 3, 3, 3, 2, 10, 7, 7, 8, 5, 10, 10, 15, 15, 4, 12, 16, 16,
            17, 17, 17, 17,
          ][lesson.day - 1] ?? 0,
          term.term,
        ),
        lessonIds: [lesson.id],
        related: lesson.terms
          .filter((t) => t.term !== term.term)
          .map((t) => termId(t.term)),
        authoredDetail: false,
        senses: [{ definition: term.definition, lessonIds: [lesson.id] }],
      });
    }
  for (const [term, category, simple, detail, example, lessonId] of additions) {
    const id = termId(term);
    const previous = map.get(id);
    map.set(id, {
      id,
      term: previous?.term ?? term,
      simple: previous?.simple ?? simple,
      detail,
      example,
      category: categoryFor(category, term),
      lessonIds: Array.from(
        new Set([
          ...(previous?.lessonIds ?? []),
          ...(lessons.some((l) => l.id === lessonId) ? [lessonId] : []),
        ]),
      ),
      related: previous?.related ?? [],
      authoredDetail: true,
      senses: previous?.senses ?? [
        {
          definition: simple,
          lessonIds: lessons.some((l) => l.id === lessonId) ? [lessonId] : [],
        },
      ],
    });
  }
  for (const [term, category, detail, example] of glossaryDetails) {
    const entry = map.get(termId(term));
    if (entry)
      Object.assign(entry, {
        detail,
        example,
        category: categoryFor(category, term),
        authoredDetail: true,
      });
  }
  const entries = [...map.values()];
  for (const entry of entries) {
    entry.related = Array.from(
      new Set([
        ...entry.related,
        ...entries
          .filter(
            (e) =>
              e.id !== entry.id &&
              (e.category === entry.category ||
                e.lessonIds.some((id) => entry.lessonIds.includes(id))),
          )
          .map((e) => e.id),
      ]),
    )
      .filter((id) => map.has(id) && id !== entry.id)
      .slice(0, 4);
  }
  return entries.sort((a, b) => a.term.localeCompare(b.term));
}
export function validateGlossaryBookmarks(value: unknown) {
  if (value === undefined) return;
  if (
    !Array.isArray(value) ||
    value.length > 1000 ||
    new Set(value).size !== value.length ||
    value.some(
      (id) =>
        typeof id !== "string" || !id.startsWith("term:") || id.length > 250,
    )
  )
    throw new Error("Invalid saved glossary terms");
}
