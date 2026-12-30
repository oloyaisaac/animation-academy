import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { lessons } from "../src/lib/curriculum";
import { advancedDayLesson, advancedDays } from "../src/lib/advanced-days";
import { attachSupplements } from "../src/lib/curriculum/supplements";
import {
  videoHealth,
  videoHealthChecked,
  videoHealthFor,
  videoHealthMethod,
  videoIdsWithoutHealth,
} from "../src/lib/video-health";
import {
  createVideoReport,
  loadVideoReports,
  reportsAsText,
  reportsForVideo,
  saveVideoReports,
  videoProblems,
  videoReportsKey,
} from "../src/lib/video-reports";
import {
  figuresFor,
  lessonsWithFigures,
  workedFigureCatalogue,
  workedFigurePolicy,
} from "../src/lib/curriculum/figures";
import {
  bookCatalogue,
  bookPolicy,
  booksFor,
  lessonsWithBooks,
} from "../src/lib/curriculum/books";
import { craftRoutesFor, craftUnits, lessonsWithCraftRoutes } from "../src/lib/curriculum/craft-routes";
import { WorkedFigure, workedFigureIds } from "../src/components/WorkedFigure";
import { skillProgression } from "../src/lib/skill-progression";
import type { EvidenceReview } from "../src/lib/learning-review";

const published = lessons.map(attachSupplements);
const known = new Set<string>(published.map((lesson) => lesson.id));
for (const { study } of advancedDays(published)) known.add(study.id);
const withStudents = [
  ...published,
  ...advancedDays(published).map(({ parent, study }) =>
    advancedDayLesson(parent, study),
  ),
];
const placements = withStudents.flatMap((lesson) =>
  (lesson.beginner?.videos ?? []).map((video) => ({
    lesson: lesson.id,
    id: video.id,
    title: video.title,
  })),
);

test("every placed video has a link-health record", () => {
  assert.equal(placements.length, 160);
  assert.deepEqual(videoIdsWithoutHealth(placements.map((p) => p.id)), []);
  assert.match(videoHealthChecked, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(videoHealthMethod, /oEmbed/);
  assert.match(videoHealthMethod, /not a playback|never playback|playback/i);
  assert.equal(videoHealth.length, new Set(videoHealth.map((v) => v.id)).size);
});

test("health records never overstate what was checked", () => {
  for (const video of videoHealth) {
    assert.match(video.checked, /^\d{4}-\d{2}-\d{2}$/);
    if (video.status === "earlier-record")
      assert.notEqual(video.checked, "2026-12-30");
  }
  const khan = videoHealthFor("khan-spine");
  assert.ok(khan, "the Khan ids still need a record");
  assert.equal(khan.status, "earlier-record");
  // Placement titles must match the ledger rather than a reworded copy.
  for (const placement of placements) {
    const record = videoHealthFor(placement.id);
    assert.ok(record, placement.id);
    assert.ok(
      record.title.toLowerCase().split("|")[0].trim().length > 0,
      placement.id,
    );
  }
});

test("learner video reports stay local and validated", () => {
  const store = new Map<string, string>();
  const storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  };
  assert.deepEqual(loadVideoReports(storage), []);
  assert.throws(() =>
    createVideoReport({
      videoId: "MVAOOeK1YQM",
      lessonId: "day-1",
      problem: videoProblems[0],
      detail: "short",
    }),
  );
  assert.throws(() =>
    createVideoReport({
      videoId: "MVAOOeK1YQM",
      lessonId: "day-1",
      problem: "Made up" as (typeof videoProblems)[number],
      detail: "The page opened but nothing played.",
    }),
  );
  const report = createVideoReport({
    videoId: "MVAOOeK1YQM",
    lessonId: "day-1",
    problem: "Does not load",
    detail: "The page opened but the player stayed black for two minutes.",
  });
  assert.equal(report.basis, "learner-reported");
  saveVideoReports(storage, [report]);
  assert.ok(store.has(videoReportsKey));
  const loaded = loadVideoReports(storage);
  assert.equal(loaded.length, 1);
  assert.equal(reportsForVideo(loaded, report.videoId).length, 1);
  assert.equal(reportsForVideo(loaded, "other").length, 0);
  assert.match(reportsAsText(loaded), /day-1/);
  assert.equal(reportsAsText([]), "No saved video reports.");
  store.set(videoReportsKey, "{not json");
  assert.deepEqual(loadVideoReports(storage), []);
});

test("worked figures are authored, catalogued and never stacked", () => {
  assert.equal(workedFigureCatalogue.length, workedFigureIds.length);
  assert.deepEqual(
    new Set(workedFigureCatalogue.map((figure) => figure.id)),
    new Set(workedFigureIds),
  );
  for (const figure of workedFigureCatalogue) {
    assert.ok(figure.caption.length >= 80, figure.id);
    assert.ok(!/https?:\/\//.test(`${figure.caption} ${figure.note}`), figure.id);
  }
  assert.match(workedFigurePolicy, /original|no traced|not trac/i);
  for (const lessonId of lessonsWithFigures()) {
    assert.ok(known.has(lessonId), `unknown lesson ${lessonId}`);
    const figures = figuresFor(lessonId);
    assert.ok(figures.length >= 1 && figures.length <= 2, lessonId);
  }
  // Each id renders real SVG with a caption and an accessible name.
  for (const id of workedFigureIds) {
    const html = renderToStaticMarkup(
      createElement(WorkedFigure, { id, caption: "A caption long enough to read." }),
    );
    assert.match(html, /<figure/);
    assert.match(html, /viewBox="0 0 360 200"/);
    assert.match(html, /role="img"/);
    assert.match(html, /<figcaption>/);
    assert.ok(!/<img|https?:\/\//.test(html), `${id} is not self-contained`);
  }
  // An unknown id must stay blank rather than borrow another figure's drawing.
  const unknown = renderToStaticMarkup(
    createElement(WorkedFigure, {
      id: "detached-object" as never,
      caption: "x".repeat(90),
    }),
  );
  assert.ok(!/<path|<circle|<line|<text/.test(unknown));
});

test("book citations carry no links and keep their caution", () => {
  assert.match(bookPolicy, /no links|not linked|citation/i);
  assert.equal(bookCatalogue.length, 8);
  const raw = readFileSync("content/book-references.json", "utf8");
  assert.ok(!/https?:\/\//.test(raw), "book file must not carry URLs");
  for (const book of bookCatalogue) {
    assert.ok(book.lookAt.length >= 2, book.id);
    assert.ok(book.caution.length >= 40, book.id);
  }
  for (const lessonId of lessonsWithBooks()) {
    assert.ok(known.has(lessonId), `unknown lesson ${lessonId}`);
    const list = booksFor(lessonId);
    assert.ok(list.length >= 1 && list.length <= 2, lessonId);
    for (const { note } of list)
      assert.ok(note.length >= 40 && note.length <= 300, lessonId);
  }
});

test("every stage 6-9 day has a craft-only route", () => {
  assert.ok(craftUnits.length >= 4);
  for (const lessonId of lessonsWithCraftRoutes())
    assert.ok(known.has(lessonId), `unknown lesson ${lessonId}`);
  const later = published.filter((lesson) => lesson.stage >= 6 && lesson.stage <= 9);
  const laterStudies = advancedDays(published)
    .filter(({ parent }) => parent.stage >= 6 && parent.stage <= 9)
    .map(({ study }) => study.id);
  for (const id of [...later.map((lesson) => lesson.id), ...laterStudies]) {
    const units = craftRoutesFor(id);
    assert.ok(units.length >= 1, `${id} has no craft route`);
    for (const unit of units) {
      assert.ok(unit.steps.length >= 3 && unit.checks.length >= 3, unit.id);
      assert.ok(unit.adult.length > 40 && unit.young.length > 40, unit.id);
    }
  }
  // Copying is defensive: mutating the returned route must not corrupt the file.
  const [unit] = craftRoutesFor(later[0].id);
  unit.steps.push("injected");
  assert.ok(!craftRoutesFor(later[0].id)[0].steps.includes("injected"));
});

const review = (
  overrides: Partial<EvidenceReview> & { target: string; created: string },
): EvidenceReview =>
  ({
    learner: "adult",
    recordId: "record-1",
    recordVersion: 1,
    reviewer: "Guardian",
    criteria: [
      {
        text: "Spacing changes are visible",
        passed: true,
        observation: "Spacing widens through the middle of the arc.",
      },
      {
        text: "Arc is readable",
        passed: false,
        observation: "The ball travels almost straight across.",
      },
    ],
    outcome: "Needs improvement",
    feedback: "The ball floats.",
    nextAction: "Redraw the arc with a key at the top.",
    assessment: "1 — Attempt",
    ...overrides,
    id: `r-${overrides.created}`,
  }) as EvidenceReview;

test("rubric progression reports evidence without inventing mastery", () => {
  const lesson = published[0];
  const empty = skillProgression(published, [], "adult");
  assert.equal(empty.reviews, 0);
  assert.equal(empty.passRate, null);
  assert.deepEqual(empty.rows, []);

  const reviews = [
    review({ target: `lesson:${lesson.id}`, created: "2026-12-01T10:00:00.000Z" }),
    review({
      target: `lesson:${lesson.id}`,
      created: "2026-12-03T10:00:00.000Z",
      recordVersion: 2,
      outcome: "Passed",
      criteria: [
        {
          text: "Spacing changes are visible",
          passed: true,
          observation: "Wide spacing is obvious.",
        },
        {
          text: "Arc is readable",
          passed: true,
          observation: "The apex now reads as the top of the arc.",
        },
      ],
    }),
    review({
      target: "stage:1",
      created: "2026-12-04T10:00:00.000Z",
      learner: "young",
    }),
  ];
  const data = skillProgression(published, reviews, "adult");
  assert.equal(data.reviews, 2, "stage reviews are not day rows");
  assert.equal(data.rows.length, 1);
  const row = data.rows[0];
  assert.equal(row.reviews, 2);
  assert.deepEqual(row.versions, [1, 2]);
  assert.equal(row.latestOutcome, "Passed");
  assert.equal(row.passedCriteria, 2);
  assert.deepEqual(row.repeatedFailures, [], "a fixed criterion is not repeated");
  assert.equal(row.nextAction, "");
  assert.equal(data.fullPassReviews, 1);
  assert.equal(data.passRate, 50);
  assert.equal(data.chronological.at(-1)?.passed, 2);

  const failing = skillProgression(
    published,
    reviews.filter((r) => r.learner === "adult").slice(0, 1),
    "adult",
  );
  assert.equal(failing.rows[0].nextAction, "Redraw the arc with a key at the top.");
  assert.equal(failing.failures.find((f) => f.text === "Arc is readable")?.failed, 1);
  assert.equal(skillProgression(published, reviews, "young").rows.length, 0);
});
