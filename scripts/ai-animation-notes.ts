import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { beginnerLessons } from "../src/lib/curriculum/beginner";
import { type Catalog, validateCatalog } from "../src/lib/curriculum/catalog";

const lessonIds = [
  "day-6",
  "day-11",
  "day-13",
  "day-15",
  "day-16",
  "day-18",
  "day-19",
  "day-21",
];
const baseline = JSON.parse(
  readFileSync("content/curriculum-v6-beginner-course.json", "utf8"),
) as Catalog;
validateCatalog(baseline);
const candidate = structuredClone(baseline);
const payload: Record<
  string,
  { revision: number; cases: (typeof beginnerLessons)[string]["worked"] }
> = {};
for (const id of lessonIds) {
  const lesson = candidate.lessons.find((entry) => entry.id === id);
  const cases = beginnerLessons[id]?.worked.filter((w) =>
    w.title.startsWith("Transcript case:"),
  );
  assert.ok(lesson?.beginner, `Missing baseline lesson: ${id}`);
  assert.equal(cases?.length, 1, `Expected one transcript case: ${id}`);
  assert.deepEqual(
    beginnerLessons[id].worked.slice(0, lesson.beginner.worked.length),
    lesson.beginner.worked,
    `Original worked examples changed: ${id}`,
  );
  assert.equal(
    lesson.beginner.worked.some((w) => w.title.startsWith("Transcript case:")),
    false,
    `Baseline already contains transcript notes: ${id}`,
  );
  payload[id] = { revision: candidate.versions[id], cases: cases! };
  lesson.beginner.worked = structuredClone(beginnerLessons[id].worked);
  candidate.versions[id]++;
}
assert.deepEqual(
  Object.keys(beginnerLessons)
    .filter((id) =>
      beginnerLessons[id].worked.some((w) =>
        w.title.startsWith("Transcript case:"),
      ),
    )
    .sort(),
  [...lessonIds].sort(),
);
validateCatalog(candidate);

const literal = JSON.stringify(payload).replaceAll("'", "''");
const sql = `-- Additive AI-animation transcript cases; generated from the published v6 baseline.
-- Reviewed publication only: preserves existing lesson content and all learner records.
-- This file is NOT executed by the generator. Requires the exact v6 published/latest revisions.
begin;
do $ai_animation_notes$
declare
  target record;
  document jsonb;
  current_revision integer;
  latest_revision integer;
  sort_position integer;
  required_ids text[];
  is_published boolean;
  draft_revision integer;
begin
  perform pg_advisory_xact_lock(hashtext('academy-curriculum-editor'));
  for target in select key, value from jsonb_each('${literal}'::jsonb) loop
    select l.content, l.revision, l.position, l.prerequisite_ids, l.published
      into document, current_revision, sort_position, required_ids, is_published
      from public.lessons l where l.id = target.key for update;
    if not found or is_published is distinct from true then
      raise exception 'Missing published lesson: %', target.key;
    end if;
    if current_revision is distinct from (target.value->>'revision')::integer then
      raise exception 'CONFLICT: published revision changed for %', target.key;
    end if;
    select coalesce(max(v.revision), 0) into latest_revision
      from public.lesson_versions v where v.lesson_id = target.key;
    if latest_revision is distinct from current_revision then
      raise exception 'CONFLICT: another draft exists for %', target.key;
    end if;
    if jsonb_typeof(document#>'{beginner,worked}') is distinct from 'array' then
      raise exception 'Missing beginner worked examples for %', target.key;
    end if;
    if exists (
      select 1 from jsonb_array_elements(target.value->'cases') as new_case
      where exists (
        select 1 from jsonb_array_elements(document#>'{beginner,worked}') as old_case
        where old_case.value->>'title' = new_case.value->>'title'
      )
    ) then
      raise exception 'CONFLICT: transcript case already exists for %', target.key;
    end if;
    document := jsonb_set(document, '{beginner,worked}',
      (document#>'{beginner,worked}') || (target.value->'cases'), false);
    draft_revision := public.save_curriculum_draft(
      document, sort_position, required_ids, current_revision, current_revision);
    perform public.publish_curriculum_revision(target.key, draft_revision, current_revision);
  end loop;
end
$ai_animation_notes$;
commit;
`;
const output = "content/ai-animation-notes.sql";
if (process.argv.includes("--check")) {
  assert.equal(readFileSync(output, "utf8"), sql, "Publication SQL is stale");
  console.log(
    `Verified ${lessonIds.length} transcript cases against v6 and SQL.`,
  );
} else {
  writeFileSync(output, sql);
  console.log(`Generated ${output}; NOT executed against a database.`);
}
