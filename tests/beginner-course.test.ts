import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PGlite } from "@electric-sql/pglite";
import { lessons, recommendedLessons } from "../src/lib/curriculum";
import { attachSupplements } from "../src/lib/curriculum/supplements";
import { advancedDays, advancedDayLesson } from "../src/lib/advanced-days";
import {
  beginnerLessons,
  validateBeginner,
} from "../src/lib/curriculum/beginner";
import { dailyQuestions } from "../src/lib/daily-learning";
import {
  exerciseBriefs,
  scenarioBrief,
  sharedBrief,
  weeklyBrief,
  revisionBrief,
  canRevealWorkModel,
  type LearningSubmission,
} from "../src/lib/learning-system";
import {
  BeginnerTeaching,
  BeginnerVideos,
} from "../src/components/BeginnerTeaching";
import { publishedCurriculumResponse } from "../src/lib/curriculum/delivery";
const core = recommendedLessons.map(attachSupplements);
const course = [
  ...core,
  ...advancedDays(core).map(({ parent, study }) =>
    advancedDayLesson(parent, study),
  ),
];

test("80 study days have substantive rendering, 160 verified-video placements, 400 exercises/questions and unique daily/revision situations", () => {
  assert.equal(course.length, 80);
  assert.equal(Object.keys(beginnerLessons).length, 80);
  const daily = new Set<string>(),
    revision = new Set<string>(),
    projects = new Set<string>();
  for (const l of course) {
    const p = l.beginner!;
    assert.ok(p, l.title);
    validateBeginner(p);
    assert.ok(p.concepts.length >= 4);
    assert.ok(p.vocabulary.length >= 5);
    assert.equal(p.videos.length, 2, l.title);
    assert.equal(p.videoGaps?.length ?? 0, 0);
    assert.equal(new Set(p.videos.map((v) => v.url)).size, 2);
    assert.equal(exerciseBriefs(l).length, 5);
    assert.equal(dailyQuestions(l).length, 5);
    assert.equal(
      exerciseBriefs(l).reduce((s, e) => s + e.minutes, 0),
      35,
    );
    assert.equal(new Set(exerciseBriefs(l).map((e) => e.title)).size, 5);
    assert.ok(p.demonstration.steps.length >= 6);
    daily.add(scenarioBrief(l).prompt);
    revision.add(p.revisionScenario!.prompt);
    projects.add(p.project!.title);
    assert.ok(p.revisionScenario!.prompt !== scenarioBrief(l).prompt);
    assert.equal(sharedBrief(l).target, "shared");
    assert.equal(weeklyBrief(l, core).title, p.project!.title);
    const html = renderToStaticMarkup(
      createElement(BeginnerTeaching, { pack: p }),
    );
    assert.ok(html.includes("Meaning:"));
    assert.ok(!html.includes(p.scenario.model));
    const video = renderToStaticMarkup(
      createElement(BeginnerVideos, { pack: p, lessonId: l.id }),
    );
    for (const v of p.videos)
      assert.ok(video.includes(v.url.replaceAll("&", "&amp;")));
    if (p.videos.some((v) => v.id.startsWith("khan-")))
      assert.ok(!video.includes("embed/khan-"));
  }
  assert.equal(daily.size, 80);
  assert.equal(revision.size, 80);
  assert.equal(projects.size, 16);
  assert.equal(
    new Set(
      Object.values(beginnerLessons).flatMap((p) => p.videos.map((v) => v.url)),
    ).size,
    27,
  );
});

test("revisions use saved weakest review, stable provenance target and a different situation; old attempts do not unlock new models", () => {
  for (const l of course) {
    const daily = scenarioBrief(l);
    const s: LearningSubmission = {
      id: "saved-source",
      lessonId: l.id,
      kind: "scenario",
      target: "scenario",
      brief: daily.prompt,
      criteria: daily.criteria,
      response: "My actual original reasoning remains in the saved history.",
      evidenceId: "evidence",
      evidenceVersion: 1,
      level: 2,
      created: "2026-12-14T00:00:00Z",
    };
    assert.ok(canRevealWorkModel(daily, [s]));
    assert.ok(
      !canRevealWorkModel(
        { ...daily, prompt: "A changed production problem" },
        [s],
      ),
    );
    const b = revisionBrief(s, l, [
      {
        id: "review",
        submissionId: s.id,
        ratings: [2, 0, 1],
        observations: [
          "Clear diagnosis",
          "The proposed change broke the fixed-runtime constraint",
          "Needs a viewer check",
        ],
        reviewer: "adult",
        basis: "household-review",
        created: s.created,
      },
    ]);
    assert.equal(b.target, s.id);
    assert.equal(b.kind, "revision");
    assert.deepEqual(b.criteria, s.criteria);
    assert.ok(
      b.prompt.includes(
        "The proposed change broke the fixed-runtime constraint",
      ),
    );
    assert.ok(b.prompt.includes(l.beginner!.revisionScenario!.prompt));
    assert.ok(!canRevealWorkModel(b, [s]));
  }
});

test("full additive catalog keeps every legacy field/order and round-trips all 50 scoped study packs", () => {
  const old = JSON.parse(
    readFileSync("content/curriculum-v5-batch01.json", "utf8"),
  );
  const next = JSON.parse(
    readFileSync("content/curriculum-v6-beginner-course.json", "utf8"),
  );
  assert.deepEqual(next.order, old.order);
  assert.deepEqual(next.stages, old.stages);
  assert.deepEqual(next.prerequisites, old.prerequisites);
  for (const l of next.lessons) {
    const previous = old.lessons.find((p: any) => p.id === l.id);
    const copy = structuredClone(l);
    copy.beginner = previous.beginner;
    if (copy.beginner === undefined) delete copy.beginner;
    for (const study of copy.supplements?.studies ?? []) delete study.beginner;
    assert.deepEqual(copy, previous);
    assert.equal(next.versions[l.id], old.versions[l.id] + 1);
  }
  const days = advancedDays(next.lessons).map(({ parent, study }) =>
    advancedDayLesson(parent, study),
  );
  assert.equal(days.length, 50);
  assert.ok(
    days.every(
      (l) => l.beginner?.revisionScenario && l.beginner.videos.length === 2,
    ),
  );
});

test("actual full-course publication SQL -> authenticated DB retrieval preserves learner fixtures and rejects stale replay", async () => {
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
  create table learner_fixture(id text,document jsonb);insert into learner_fixture values('adult','{"completed":["day-1"],"mistakes":["keep"],"brain":{"history":[1]},"studio":{"version":2},"attempts":[{"target":"scenario","response":"original reasoning"}]}');`);
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140005_curriculum_versions.sql",
        "utf8",
      ),
    );
    const baseline = JSON.parse(
      readFileSync("content/curriculum-v4.json", "utf8"),
    );
    await db.query("select public.import_initial_curriculum($1::jsonb)", [
      JSON.stringify(baseline),
    ]);
    for (const l of baseline.lessons) {
      for (let revision = 2; revision <= baseline.versions[l.id]; revision++) {
        await db.query(
          "select public.save_curriculum_draft($1::jsonb,$2,$3::text[],$4,$4)",
          [
            JSON.stringify(l),
            baseline.order.indexOf(l.id) + 1,
            baseline.prerequisites[l.id],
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
    await db.exec(readFileSync("content/beginner-batch01.sql", "utf8"));
    await db.exec(readFileSync("content/beginner-course.sql", "utf8"));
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
    const delivered = await response.json();
    const expected = JSON.parse(
      readFileSync("content/curriculum-v6-beginner-course.json", "utf8"),
    );
    assert.deepEqual(
      {
        ...delivered,
        lessons: [...delivered.lessons].sort((a: any, b: any) =>
          a.id.localeCompare(b.id),
        ),
      },
      {
        ...expected,
        lessons: [...expected.lessons].sort((a: any, b: any) =>
          a.id.localeCompare(b.id),
        ),
      },
    );
    await db.exec("reset role");
    assert.deepEqual(await db.query("select * from learner_fixture"), before);
    await assert.rejects(
      db.exec(readFileSync("content/beginner-course.sql", "utf8")),
      /CONFLICT/,
    );
    await db.exec("rollback");
  } finally {
    await db.close();
  }
});
