import figures from "../../../content/worked-figures.json";
import { workedFigureIds, type WorkedFigureId } from "../../components/WorkedFigure";

/**
 * Original worked figures attached to lessons.
 *
 * The drawing itself lives in `src/components/WorkedFigure.tsx` as authored
 * geometry. This module only validates the catalogue and the per-lesson links so
 * a typo cannot silently remove a diagram.
 */
export type WorkedFigureRecord = {
  id: WorkedFigureId;
  title: string;
  caption: string;
  note: string;
};
export type WorkedFigureFile = {
  format: 1;
  authored: string;
  policy: string;
  figures: WorkedFigureRecord[];
  lessons: Record<string, WorkedFigureId[]>;
};
export type LessonFigure = WorkedFigureRecord;

const text = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;
const date = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

export function validateWorkedFigures(value: unknown) {
  const file = value as WorkedFigureFile;
  if (
    !file ||
    file.format !== 1 ||
    !date(file.authored) ||
    !text(file.policy) ||
    !Array.isArray(file.figures) ||
    !file.lessons ||
    typeof file.lessons !== "object"
  )
    throw new Error("Invalid worked figure file");
  const ids = new Set<string>();
  for (const figure of file.figures) {
    if (
      !figure ||
      !workedFigureIds.includes(figure.id) ||
      ids.has(figure.id) ||
      !text(figure.title) ||
      !text(figure.caption) ||
      !text(figure.note)
    )
      throw new Error(`Invalid worked figure: ${figure?.id}`);
    if (figure.caption.length < 80)
      throw new Error(`Worked figure caption is too thin: ${figure.id}`);
    ids.add(figure.id);
  }
  if (ids.size !== workedFigureIds.length)
    throw new Error("A drawn figure has no catalogue record");
  for (const [lessonId, list] of Object.entries(file.lessons)) {
    if (!/^[a-z0-9-]{1,100}$/.test(lessonId))
      throw new Error(`Invalid figure lesson id: ${lessonId}`);
    if (!Array.isArray(list) || !list.length || list.length > 2)
      throw new Error(`Figures per lesson must be one or two: ${lessonId}`);
    for (const id of list)
      if (!ids.has(id)) throw new Error(`Unknown figure ${id} on ${lessonId}`);
  }
}

validateWorkedFigures(figures);
const file = figures as WorkedFigureFile;
const byId = new Map(file.figures.map((figure) => [figure.id, figure]));
const byLesson = new Map(
  Object.entries(file.lessons).map(([lessonId, ids]) => [
    lessonId,
    ids.map((id) => byId.get(id)!),
  ]),
);

export const workedFigurePolicy = file.policy;
export const workedFigureAuthored = file.authored;
export const workedFigureCatalogue: WorkedFigureRecord[] = file.figures;
export function figuresFor(lessonId: string): LessonFigure[] {
  return (byLesson.get(lessonId) ?? []).map((figure) => ({ ...figure }));
}
export function lessonsWithFigures(): string[] {
  return [...byLesson.keys()];
}
