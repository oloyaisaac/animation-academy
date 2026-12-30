import routes from "../../../content/craft-routes.json";

/**
 * Craft-only routes for the tool-heavy stages (6–9).
 *
 * The decision recorded in `content/craft-routes.json` is editorial, not a UI
 * preference: a learner who cannot or will not use a generator must still be able
 * to complete every exercise, and the craft route is where the teaching that a
 * tool cannot supply actually lives.
 */
export type CraftUnit = {
  id: string;
  stage: number;
  title: string;
  claim: string;
  principles: string[];
  steps: string[];
  checks: string[];
  adult: string;
  young: string;
};
export type CraftRouteFile = {
  format: 1;
  decided: string;
  decision: string;
  units: CraftUnit[];
  lessons: Record<string, string[]>;
};

const text = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export function validateCraftRoutes(value: unknown) {
  const file = value as CraftRouteFile;
  if (
    !file ||
    file.format !== 1 ||
    !text(file.decided) ||
    !text(file.decision) ||
    !Array.isArray(file.units) ||
    !file.units.length ||
    !file.lessons ||
    typeof file.lessons !== "object"
  )
    throw new Error("Invalid craft route file");
  const ids = new Set<string>();
  for (const unit of file.units) {
    if (
      !unit ||
      !text(unit.id) ||
      !/^[a-z0-9-]{1,80}$/.test(unit.id) ||
      ids.has(unit.id) ||
      !Number.isInteger(unit.stage) ||
      unit.stage < 1 ||
      unit.stage > 12 ||
      ![unit.title, unit.claim, unit.adult, unit.young].every(text) ||
      ![unit.principles, unit.steps, unit.checks].every(
        (list) => Array.isArray(list) && list.length >= 3 && list.every(text),
      )
    )
      throw new Error(`Invalid craft unit: ${unit?.id}`);
    ids.add(unit.id);
  }
  for (const [lessonId, list] of Object.entries(file.lessons)) {
    if (!/^[a-z0-9-]{1,100}$/.test(lessonId))
      throw new Error(`Invalid craft route lesson id: ${lessonId}`);
    if (!Array.isArray(list) || !list.length || list.length > 2)
      throw new Error(`Craft routes per lesson must be one or two: ${lessonId}`);
    for (const id of list)
      if (!ids.has(id)) throw new Error(`Unknown craft unit ${id} on ${lessonId}`);
  }
}

validateCraftRoutes(routes);
const file = routes as CraftRouteFile;
const byId = new Map(file.units.map((unit) => [unit.id, unit]));
const byLesson = new Map(
  Object.entries(file.lessons).map(([lessonId, ids]) => [
    lessonId,
    ids.map((id) => byId.get(id)!),
  ]),
);

export const craftDecision = file.decision;
export const craftDecided = file.decided;
export const craftUnits: CraftUnit[] = file.units;
export function craftRoutesFor(lessonId: string): CraftUnit[] {
  return (byLesson.get(lessonId) ?? []).map((unit) => ({
    ...unit,
    principles: [...unit.principles],
    steps: [...unit.steps],
    checks: [...unit.checks],
  }));
}
export function lessonsWithCraftRoutes(): string[] {
  return [...byLesson.keys()];
}
