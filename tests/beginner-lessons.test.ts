import firstBatch from "../content/beginner-lessons-01.json";
import { createElement } from "react";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { PGlite } from "@electric-sql/pglite";
import { lessons } from "../src/lib/curriculum";
import {
  beginnerLessons,
  validateBeginner,
} from "../src/lib/curriculum/beginner";
import { advancedDayLesson, advancedDays } from "../src/lib/advanced-days";
import { attachSupplements } from "../src/lib/curriculum/supplements";
import { dailyQuestions } from "../src/lib/daily-learning";
import {
  exerciseBriefs,
  scenarioBrief,
  sharedBrief,
  weeklyBrief,
} from "../src/lib/learning-system";
import {
  BeginnerTeaching,
  BeginnerVideos,
} from "../src/components/BeginnerTeaching";
import { publishedCurriculumResponse } from "../src/lib/curriculum/delivery";

test("batch01 has three substantive, distinct packs and stable question/work targets", () => {
  assert.deepEqual(Object.keys(firstBatch), [
    "day-1",
    "day-2",
    "foundation-weight",
  ]);
  const scenarios = new Set<string>();
  for (const l of lessons.filter((l) => l.id in firstBatch)) {
    const p = l.beginner!;
    validateBeginner(p);
    assert.ok(JSON.stringify(p).split(/\s+/).length > 1600);
    assert.equal(p.concepts.length, 4);
    assert.ok(p.vocabulary.length >= 5);
    assert.equal(p.videos.length, 2);
    assert.ok(p.videos.every((v) => v.scope.includes("retrieved")));
    assert.equal(dailyQuestions(l).length, 5);
    assert.deepEqual(
      dailyQuestions(l)
        .slice(2)
        .map((q) => q.prompt),
      p.reasoningQuestions.map((q) => q.prompt),
    );
    assert.deepEqual(
      exerciseBriefs(l).map((e) => e.target),
      [1, 2, 3, 4, 5].map((n) => `exercise-${n}`),
    );
    assert.equal(
      exerciseBriefs(l).reduce((sum, e) => sum + e.minutes, 0),
      35,
    );
    assert.equal(scenarioBrief(l).target, "scenario");
    assert.equal(scenarioBrief(l).prompt, p.scenario.prompt);
    assert.equal(sharedBrief(l).target, "shared");
    scenarios.add(p.scenario.prompt);
    const html = renderToStaticMarkup(
      createElement(BeginnerTeaching, { pack: p }),
    );
    assert.ok(html.includes("Meaning:"));
    assert.ok(html.includes("Expected output:"));
    assert.ok(!html.includes(p.scenario.model));
    const videoHtml = renderToStaticMarkup(
      createElement(BeginnerVideos, { pack: p, lessonId: l.id }),
    );
    assert.equal(
      (videoHtml.match(/youtube-nocookie.com\/embed/g) || []).length,
      2,
    );
    assert.ok(videoHtml.includes(p.videos[0].url.replaceAll("&", "&amp;")));
  }
  assert.equal(scenarios.size, 3);
  const l = lessons.find((l) => l.id === "foundation-weight")!;
  assert.equal(weeklyBrief(l, lessons).title, l.beginner!.project!.title);
  // Future parent additions must not leak irrelevant packs into virtual study days.
  const entry = advancedDays(lessons.map(attachSupplements))[0];
  assert.equal(
    advancedDayLesson(
      { ...entry.parent, beginner: beginnerLessons["day-1"] },
      entry.study,
    ).beginner,
    entry.study.beginner,
  );
});

test("bad video URLs, missing teaching fields and incomplete exercises fail closed", () => {
  for (const mutate of [
    (p: any) => (p.videos[0].url = "javascript:alert(1)"),
    (p: any) => p.videos.pop(),
    (p: any) => (p.concepts[0].mechanics = ""),
    (p: any) => p.exercises.pop(),
    (p: any) => p.reasoningQuestions.pop(),
    (p: any) => (p.scenario.criteria = []),
  ]) {
    const p = structuredClone(beginnerLessons["day-1"]);
    mutate(p);
    assert.throws(() => validateBeginner(p));
  }
});

test("atomic editorial SQL stores and serves beginner packs through Postgres without modifying learner fixtures", async () => {
  const db = new PGlite();
  try {
    const foundation = readFileSync(
      "supabase/migrations/202612140001_foundation.sql",
      "utf8",
    );
    await db.exec(`create role anon;create role authenticated;create schema auth;
  create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
  grant usage on schema auth,public to authenticated,anon;grant execute on function auth.uid() to authenticated,anon;
  ${foundation.slice(foundation.indexOf("create table public.learning_stages"), foundation.indexOf("create table public.animation_projects"))}
  alter table public.lessons enable row level security;create policy course_read on public.lessons for select to authenticated using(published);
  alter table public.learning_stages enable row level security;create policy course_read on public.learning_stages for select to authenticated using(true);
  grant all on public.lessons,public.learning_stages to anon,authenticated;
  create table learner_fixture(id text,document jsonb);insert into learner_fixture values('adult','{"completed":["day-1"],"submissions":[{"target":"scenario","response":"keep my original reasoning"}],"studio":{"version":2}}');`);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140005_curriculum_versions.sql",
        "utf8",
      ),
    );
    await db.exec(readFileSync("supabase/seeds/curriculum-v1.sql", "utf8"));
    const before = await db.query("select * from learner_fixture");
    const old = await db.query<{ id: string; content: any }>(
      "select id,content from lessons order by position",
    );
    await db.exec(readFileSync("content/beginner-batch01.sql", "utf8"));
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
    const catalog = await response.json();
    for (const row of old.rows) {
      const next = catalog.lessons.find((l: any) => l.id === row.id);
      const { beginner, ...legacy } = next;
      assert.deepEqual(legacy, row.content);
      if (row.id in firstBatch)
        assert.deepEqual(
          beginner,
          firstBatch[row.id as keyof typeof firstBatch],
        );
      else assert.equal(beginner, undefined);
    }
    await db.exec("reset role");
    assert.deepEqual(await db.query("select * from learner_fixture"), before);
    // A stale publication cannot replace intervening revisions.
    await assert.rejects(
      db.exec(readFileSync("content/beginner-batch01.sql", "utf8")),
      /CONFLICT/,
    );
    await db.exec("rollback");
  } finally {
    await db.close();
  }
});
