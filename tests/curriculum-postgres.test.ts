import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { authoredCatalog } from "../src/lib/curriculum/authored";
import { publishedCurriculumResponse } from "../src/lib/curriculum/delivery";

test("real publication SQL -> authenticated RPC -> delivery response preserves all30 lessons and progress", async () => {
  const db = new PGlite();
  try {
    const foundation = readFileSync(
      "supabase/migrations/202612140001_foundation.sql",
      "utf8",
    );
    await db.exec(`create role anon; create role authenticated; create schema auth;
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 grant usage on schema auth,public to authenticated,anon;grant execute on function auth.uid() to authenticated,anon;
 ${foundation.slice(foundation.indexOf("create table public.learning_stages"), foundation.indexOf("create table public.animation_projects"))}
 alter table public.lessons enable row level security;create policy course_read on public.lessons for select to authenticated using(published);
 alter table public.learning_stages enable row level security;create policy course_read on public.learning_stages for select to authenticated using(true);
 grant all on public.lessons,public.learning_stages to anon,authenticated;
 create table learner_fixture(id text,progress jsonb);insert into learner_fixture values('adult','{"completed":["day-1"],"notes":{"day-1":"Keep this"}}');
 create table studio_fixture(id text,document jsonb);insert into studio_fixture values('existing','{"version":2,"title":"Existing project"}');`);
    const before = await db.query(
      "select (select jsonb_agg(t) from learner_fixture t) progress,(select jsonb_agg(t) from studio_fixture t) studio",
    );
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140005_curriculum_versions.sql",
        "utf8",
      ),
    );
    const read = async () => {
      const r = await db.query<{ data: unknown }>(
        "select public.read_published_curriculum() data",
      );
      return { data: r.rows[0].data, error: null };
    };
    await db.exec(
      "set role authenticated;select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false)",
    );
    const empty = await publishedCurriculumResponse(read);
    assert.equal(empty.status, 200);
    assert.equal((await empty.json()).lessons.length, 0);
    await db.exec("reset role");
    await db.exec(readFileSync("supabase/seeds/curriculum-v1.sql", "utf8"));
    await db.exec("set role authenticated");
    const response = await publishedCurriculumResponse(read);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
    const delivered = await response.json();
    const expected = authoredCatalog();
    assert.deepEqual(
      { ...delivered, lessons: undefined },
      { ...expected, lessons: undefined },
    );
    for (const { beginner: _pack, ...lesson } of expected.lessons)
      assert.deepEqual(
        delivered.lessons.find((l: { id: string }) => l.id === lesson.id),
        lesson,
      );
    assert.deepEqual(
      delivered.lessons.map((l: { id: string }) => l.id),
      expected.order,
    );
    await assert.rejects(
      db.query("select * from public.lesson_versions"),
      /permission denied/,
    );
    await assert.rejects(
      db.query("select public.save_curriculum_draft('{}',31,'{}',0,0)"),
      /permission denied/,
    );
    await assert.rejects(
      db.query("select public.publish_curriculum_revision('day-1',2,1)"),
      /permission denied/,
    );
    const grants = await db.query<{ unsafe: boolean }>(
      "select has_table_privilege('authenticated','public.lessons','TRUNCATE') unsafe",
    );
    assert.equal(grants.rows[0].unsafe, false);
    await db.exec("reset role");
    const lesson = {
      ...authoredCatalog().lessons.find((l) => l.id === "day-1")!,
      simple:
        "A reviewed publication test revision. All other original fields are retained.",
    };
    await db.query(
      "select public.save_curriculum_draft($1::jsonb,1,'{}',1,1)",
      [JSON.stringify(lesson)],
    );
    await assert.rejects(
      db.query("select public.save_curriculum_draft($1::jsonb,1,'{}',1,1)", [
        JSON.stringify(lesson),
      ]),
      /CONFLICT/,
    );
    await db.exec("set role authenticated");
    assert.equal(
      (await (await publishedCurriculumResponse(read)).json()).lessons.find(
        (l: { id: string }) => l.id === "day-1",
      ).simple,
      authoredCatalog().lessons.find((l) => l.id === "day-1")!.simple,
    );
    await db.exec(
      "reset role;select public.publish_curriculum_revision('day-1',2,1);select public.publish_curriculum_revision('day-1',2,1);set role authenticated",
    );
    const published = await (await publishedCurriculumResponse(read)).json();
    assert.equal(published.versions["day-1"], 2);
    assert.equal(
      published.lessons.find((l: { id: string }) => l.id === "day-1").simple,
      lesson.simple,
    );
    await db.exec("reset role");
    await assert.rejects(
      db.query(
        "update public.lesson_versions set content='{}' where lesson_id='day-1' and revision=1",
      ),
      /immutable/,
    );
    const after = await db.query(
      "select (select jsonb_agg(t) from learner_fixture t) progress,(select jsonb_agg(t) from studio_fixture t) studio",
    );
    assert.deepEqual(after.rows, before.rows);
    await db.exec("set role anon");
    await assert.rejects(
      db.query("select public.read_published_curriculum()"),
      /permission denied/,
    );
    await assert.rejects(
      db.query("select * from public.lessons"),
      /permission denied/,
    );
    await db.exec("reset role");
    const beforeSupplements = await db.query<{
      id: string;
      content: Record<string, unknown>;
    }>("select id,content from public.lessons order by position");
    await db.exec(
      readFileSync(
        "supabase/migrations/202612140007_published_supplements.sql",
        "utf8",
      ),
    );
    await db.exec(readFileSync("supabase/seeds/curriculum-v2.sql", "utf8"));
    const bundle = JSON.parse(
      readFileSync("content/curriculum-v2.json", "utf8"),
    );
    await db.exec("set role authenticated");
    const supplemented = await (await publishedCurriculumResponse(read)).json();
    for (const old of beforeSupplements.rows) {
      const delivered = supplemented.lessons.find(
        (l: { id: string }) => l.id === old.id,
      );
      const { supplements, ...original } = delivered;
      assert.deepEqual(original, old.content);
      assert.deepEqual(
        supplements,
        bundle.lessons.find((l: { id: string }) => l.id === old.id).supplements,
      );
    }
    await assert.rejects(
      db.query("select public.publish_curriculum_supplements('{}')"),
      /permission denied/,
    );
    await db.exec("reset role");
    const replay = await db.query<{ count: number }>(
      "select public.publish_curriculum_supplements($1::jsonb) count",
      [JSON.stringify(bundle)],
    );
    assert.equal(replay.rows[0].count, 0);
    await db.exec(
      readFileSync("supabase/migrations/202612140008_worked_cases.sql", "utf8"),
    );
    await db.exec(readFileSync("supabase/seeds/curriculum-v3.sql", "utf8"));
    await db.exec("set role authenticated");
    const withCases = await (await publishedCurriculumResponse(read)).json();
    const v3 = JSON.parse(readFileSync("content/curriculum-v3.json", "utf8"));
    assert.deepEqual(withCases.order, supplemented.order);
    for (const lesson of withCases.lessons.filter(
      (l: any) => l.supplements?.workedCases,
    ))
      assert.deepEqual(
        lesson.supplements.workedCases,
        v3.lessons.find((l: any) => l.id === lesson.id).supplements.workedCases,
      );
    for (const lesson of withCases.lessons) {
      const { workedCases, ...oldSupplements } = lesson.supplements ?? {};
      const old = supplemented.lessons.find(
        (l: { id: string }) => l.id === lesson.id,
      );
      assert.deepEqual(oldSupplements, old.supplements ?? {});
    }
    await assert.rejects(
      db.query("select public.publish_worked_cases('{}')"),
      /permission denied/,
    );
    await db.exec("reset role");
    assert.equal(
      (
        await db.query<{ count: number }>(
          "select public.publish_worked_cases($1::jsonb) count",
          [JSON.stringify(v3)],
        )
      ).rows[0].count,
      0,
    );
    await db.exec(
      readFileSync("supabase/migrations/202612140009_finish_v4.sql", "utf8"),
    );
    const v4 = JSON.parse(readFileSync("content/curriculum-v4.json", "utf8"));
    await db.exec("set role authenticated");
    await assert.rejects(
      db.query("select public.publish_finish_v4('{}','{}')"),
      /permission denied/,
    );
    await db.exec("reset role");
    const oldHistory = await db.query(
      "select lesson_id,revision,content,published_at from public.lesson_versions order by lesson_id,revision",
    );
    await db.exec(
      "begin; update public.lessons set content=jsonb_set(content,'{title}','\"Unreviewed editorial change\"') where id='day-23'",
    );
    await assert.rejects(
      db.query("select public.publish_finish_v4($1::jsonb,$2::jsonb)", [
        JSON.stringify(v4),
        JSON.stringify(v3),
      ]),
      /CONFLICT/,
    );
    await db.exec("rollback");
    const publishFinal = () =>
      db.query<{ count: number }>(
        "select public.publish_finish_v4($1::jsonb,$2::jsonb) count",
        [JSON.stringify(v4), JSON.stringify(v3)],
      );
    assert.equal((await publishFinal()).rows[0].count, 4);
    assert.equal((await publishFinal()).rows[0].count, 0);
    await db.exec("set role authenticated");
    const finalCatalog = await (await publishedCurriculumResponse(read)).json();
    assert.deepEqual(finalCatalog.order, v4.order);
    for (const lesson of finalCatalog.lessons) {
      const changed = ["day-20", "day-21", "day-23", "day-24"].includes(
        lesson.id,
      );
      assert.deepEqual(
        lesson,
        (changed ? v4 : withCases).lessons.find((x: any) => x.id === lesson.id),
      );
      assert.equal(
        finalCatalog.versions[lesson.id],
        (changed ? v4 : withCases).versions[lesson.id],
      );
    }
    await db.exec("reset role");
    const newHistory = await db.query(
      "select lesson_id,revision,content,published_at from public.lesson_versions order by lesson_id,revision",
    );
    assert.deepEqual(
      newHistory.rows.filter((row: any) =>
        oldHistory.rows.some(
          (old: any) =>
            old.lesson_id === row.lesson_id && old.revision === row.revision,
        ),
      ),
      oldHistory.rows,
    );
    assert.deepEqual(
      (
        await db.query(
          "select (select jsonb_agg(t) from learner_fixture t) progress,(select jsonb_agg(t) from studio_fixture t) studio",
        )
      ).rows,
      before.rows,
    );
  } finally {
    await db.close();
  }
});

test("delivery fails closed and does not leak SQL errors or substitute bundled content", async () => {
  for (const load of [
    async () => ({ data: null, error: { message: "private SQL detail" } }),
    async () => ({ data: { lessons: [{ published: false }] }, error: null }),
    async () => {
      throw new Error("private transport detail");
    },
  ]) {
    const response = await publishedCurriculumResponse(load);
    assert.equal(response.status, 503);
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
    const text = await response.text();
    assert.ok(
      !text.includes("private SQL") && !text.includes("transport detail"),
    );
    assert.ok(!text.includes("day-1"));
  }
});
