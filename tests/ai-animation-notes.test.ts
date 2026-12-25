import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PGlite } from "@electric-sql/pglite";
import { BeginnerTeaching } from "../src/components/BeginnerTeaching";
import {
  beginnerLessons,
  validateBeginner,
} from "../src/lib/curriculum/beginner";
import { type Catalog, validateCatalog } from "../src/lib/curriculum/catalog";
import { publishedCurriculumResponse } from "../src/lib/curriculum/delivery";

const cases = {
  "day-6": "Turn an idea into a shot-ready script",
  "day-11": "Separate still-image and motion prompts",
  "day-13": "Reuse and refresh approved character references",
  "day-15": "Use draft motion tests and an anchor reference",
  "day-16": "Select usable clips, not the most impressive generation",
  "day-18": "Add dialogue and lip sync without losing the performance",
  "day-19": "Separate music, cut for clarity and design the sound",
  "day-21": "Build a repeatable AI animation pipeline",
};
const baseline = (): Catalog =>
  JSON.parse(
    readFileSync("content/curriculum-v6-beginner-course.json", "utf8"),
  );
const isTranscript = (title: string) => title.startsWith("Transcript case:");
const byId = (lessons: Catalog["lessons"]) =>
  [...lessons].sort((a, b) => a.id.localeCompare(b.id));

test("eight core lessons render additive transcript cases and preserve their original teaching", () => {
  const base = baseline();
  validateCatalog(base);
  assert.deepEqual(
    Object.keys(beginnerLessons)
      .filter((id) =>
        beginnerLessons[id].worked.some((w) => isTranscript(w.title)),
      )
      .sort(),
    Object.keys(cases).sort(),
  );
  for (const [id, title] of Object.entries(cases)) {
    const pack = beginnerLessons[id];
    const original = base.lessons.find((l) => l.id === id)!.beginner!;
    const notes = pack.worked.filter((w) => isTranscript(w.title));
    validateBeginner(pack);
    assert.equal(notes.length, 1, id);
    assert.equal(notes[0].title, `Transcript case: ${title}`);
    assert.ok(notes[0].poor && notes[0].improved && notes[0].why, id);
    assert.deepEqual(
      { ...pack, worked: pack.worked.filter((w) => !isTranscript(w.title)) },
      original,
      id,
    );
    const html = renderToStaticMarkup(
      createElement(BeginnerTeaching, { pack }),
    );
    assert.ok(html.includes('href="#worked-examples"'), id);
    assert.ok(html.includes('id="worked-examples"'), id);
    assert.ok(html.includes("AI animation transcript case included below"), id);
    assert.ok(html.includes(notes[0].title), id);
    assert.ok(html.includes("not verified current"), id);
  }
  const other = renderToStaticMarkup(
    createElement(BeginnerTeaching, { pack: beginnerLessons["day-1"] }),
  );
  assert.ok(!other.includes("AI animation transcript case included below"));
  assert.ok(beginnerLessons["day-11"].worked[1].improved.includes("GPT-4o"));
  assert.ok(
    beginnerLessons["day-15"].worked[1].improved.includes("anchor reference"),
  );
  assert.ok(
    beginnerLessons["day-18"].worked[1].improved.includes("ElevenLabs"),
  );
  assert.ok(
    beginnerLessons["day-19"].worked[1].improved.includes("Fuzz-Puppy"),
  );
});

test("targeted publication SQL delivers notes, preserves all other content and learner data, and rejects stale replay", async () => {
  const db = new PGlite();
  try {
    const foundation = readFileSync(
      "supabase/migrations/202612140001_foundation.sql",
      "utf8",
    );
    await db.exec(`create role anon;create role authenticated;create schema auth;
      create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      grant usage on schema auth,public to authenticated,anon;
      grant execute on function auth.uid() to authenticated,anon;
      ${foundation.slice(foundation.indexOf("create table public.learning_stages"), foundation.indexOf("create table public.animation_projects"))}
      alter table public.lessons enable row level security;
      create policy course_read on public.lessons for select to authenticated using(published);
      alter table public.learning_stages enable row level security;
      create policy course_read on public.learning_stages for select to authenticated using(true);
      grant all on public.lessons,public.learning_stages to anon,authenticated;
      create table learner_fixture(id text,document jsonb);
      insert into learner_fixture values('adult','{"completed":["day-1"],"notes":"preserve me"}');`);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140005_curriculum_versions.sql",
        "utf8",
      ),
    );
    const base = baseline();
    await db.query("select public.import_initial_curriculum($1::jsonb)", [
      JSON.stringify(base),
    ]);
    for (const l of base.lessons) {
      for (let revision = 2; revision <= base.versions[l.id]; revision++) {
        await db.query(
          "select public.save_curriculum_draft($1::jsonb,$2,$3::text[],$4,$4)",
          [
            JSON.stringify(l),
            base.order.indexOf(l.id) + 1,
            base.prerequisites[l.id],
            revision - 1,
          ],
        );
        await db.query("select public.publish_curriculum_revision($1,$2,$3)", [
          l.id,
          revision,
          revision - 1,
        ]);
      }
    }
    const before = await db.query("select * from learner_fixture");
    const sql = readFileSync("content/ai-animation-notes.sql", "utf8");
    await db.exec(sql);
    await db.exec(
      "set role authenticated;select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false)",
    );
    const response = await publishedCurriculumResponse(async () => ({
      data: (
        await db.query<{ data: unknown }>(
          "select public.read_published_curriculum() data",
        )
      ).rows[0].data,
      error: null,
    }));
    assert.equal(response.status, 200);
    const delivered = (await response.json()) as Catalog;
    const expected = structuredClone(base);
    for (const id of Object.keys(cases)) {
      const lesson = expected.lessons.find((l) => l.id === id)!;
      lesson.beginner!.worked = structuredClone(beginnerLessons[id].worked);
      expected.versions[id]++;
    }
    assert.deepEqual(
      { ...delivered, lessons: byId(delivered.lessons) },
      { ...expected, lessons: byId(expected.lessons) },
    );
    await db.exec("reset role");
    assert.deepEqual(await db.query("select * from learner_fixture"), before);
    const history = await db.query<{ count: number }>(
      "select count(*)::int count from public.lesson_versions where published_at is not null and ((lesson_id='day-6' and revision=5) or (lesson_id='day-19' and revision=4) or (lesson_id='day-21' and revision=6))",
    );
    assert.equal(history.rows[0].count, 3);
    await assert.rejects(db.exec(sql), /CONFLICT/);
    await db.exec("rollback");
  } finally {
    await db.close();
  }
});
