import { buildGlossary } from "./glossary";
import type { Lesson } from "./curriculum";
import type { PublishedStudy } from "./curriculum/supplements";
/** Virtual day retains its parent database FK; unit scope separates new history. */
export function advancedDayLesson(
  parent: Lesson,
  study: PublishedStudy,
): Lesson {
  const glossary = buildGlossary([parent]);
  return {
    ...parent,
    // An advanced day must not inherit an unrelated parent teaching pack.
    beginner: study.beginner,
    title: study.title,
    simple: study.teach
      .split(/(?<=[.!?])\s/)
      .slice(0, 2)
      .join(" "),
    detailed: study.teach,
    objectives: [study.deliverable, ...study.criteria],
    assignment: study.deliverable,
    adult: study.adult,
    young: study.young,
    shared: study.shared,
    question: study.question,
    answer: study.answer,
    criteria: study.criteria.slice(0, 3),
    steps: [
      study.adult,
      `Observe this worked example: ${study.example}`,
      ...study.criteria.map((c) => `Check your sample: ${c}`),
    ],
    submission: `Save an original versioned workspace record for advanced study ${study.id}; link it to this day. ${parent.submission}`,
    prerequisites: `Revisit ${parent.title} first. This advanced day develops that lesson's pipeline work; it does not replace its completion or evidence history.`,
    terms: study.glossaryTerms.length
      ? study.glossaryTerms.map((term) => ({
          term,
          definition:
            glossary.find((t) => t.term.toLowerCase() === term.toLowerCase())
              ?.simple ??
            study.teach
              .split(/(?<=[.!?])\s/)
              .find((s) => s.toLowerCase().includes(term.toLowerCase())) ??
            study.teach.split(/(?<=[.!?])\s/)[0],
        }))
      : parent.terms,
  };
}
export function advancedDays(lessons: Lesson[]) {
  return [
    ...new Map(
      lessons.flatMap((parent) =>
        (parent.supplements?.studies ?? []).map(
          (study) => [study.id, { parent, study }] as const,
        ),
      ),
    ).values(),
  ];
}
