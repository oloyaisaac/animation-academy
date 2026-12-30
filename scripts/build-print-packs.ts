import { mkdirSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { lessons, stages } from "../src/lib/curriculum";
import { advancedDayLesson, advancedDays } from "../src/lib/advanced-days";
import { attachSupplements } from "../src/lib/curriculum/supplements";
import { referencesFor } from "../src/lib/curriculum/references";
import { booksFor } from "../src/lib/curriculum/books";
import { craftRoutesFor } from "../src/lib/curriculum/craft-routes";
import { figuresFor } from "../src/lib/curriculum/figures";
import { videoHealthFor, videoHealthChecked } from "../src/lib/video-health";
import { WorkedFigure } from "../src/components/WorkedFigure";

/**
 * Build the printable, self-contained study packs.
 *
 * Deliberately excludes: gated model answers, embedded video, any script, any
 * external font or image, and anything that requires an account. What prints is
 * the teaching, the exercises, the citation list and the figures — so one stage
 * can be studied on paper with no network at all.
 */
const outDir = "public/packs";
const escapeHTML = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const paragraph = (value: string) => `<p>${escapeHTML(value)}</p>`;
const list = (items: string[], ordered = false) => {
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</${tag}>`;
};

function lessonHTML(lesson: (typeof lessons)[number]) {
  const parts: string[] = [];
  parts.push(`<article class="lesson">`);
  parts.push(
    `<p class="eyebrow">Day ${lesson.day} · stage ${lesson.stage}</p><h2>${escapeHTML(lesson.title)}</h2>`,
  );
  parts.push(`<h3>The idea</h3>${paragraph(lesson.simple)}`);
  parts.push(paragraph(lesson.detailed));
  parts.push(`<h3>By the end you should be able to</h3>${list(lesson.objectives)}`);
  parts.push(`<h3>Before you start</h3>${paragraph(lesson.prerequisites)}`);
  const pack = lesson.beginner;
  if (pack) {
    for (const concept of pack.concepts) {
      parts.push(`<h4>${escapeHTML(concept.title)}</h4>`);
      parts.push(paragraph(concept.definition));
      parts.push(`<p><strong>Why it matters:</strong> ${escapeHTML(concept.purpose)}</p>`);
      parts.push(`<p><strong>Example:</strong> ${escapeHTML(concept.example)}</p>`);
      parts.push(`<p><strong>Try it:</strong> ${escapeHTML(concept.practice)}</p>`);
      parts.push(`<p><strong>Common mistake:</strong> ${escapeHTML(concept.mistake)}</p>`);
    }
    parts.push(`<h3>${escapeHTML(pack.demonstration.title)}</h3>`);
    parts.push(paragraph(pack.demonstration.tool));
    parts.push(`<p><strong>Materials:</strong> ${escapeHTML(pack.demonstration.materials.join("; "))}</p>`);
    parts.push(list(pack.demonstration.steps, true));
    parts.push(`<p><strong>Expected output:</strong> ${escapeHTML(pack.demonstration.expected)}</p>`);
    parts.push(`<h4>If it is not working</h4>${list(pack.demonstration.troubleshooting)}`);
    parts.push(`<h3>Your exercises (35 minutes total)</h3>`);
    for (const exercise of pack.exercises) {
      parts.push(
        `<div class="exercise"><h4>${escapeHTML(exercise.title)} · ${exercise.minutes} min</h4>${paragraph(exercise.prompt)}${list(exercise.steps, true)}<p><strong>Output:</strong> ${escapeHTML(exercise.output)}</p><p><strong>Materials:</strong> ${escapeHTML(exercise.materials.join("; "))}</p><p><strong>Watch out for:</strong> ${escapeHTML(exercise.mistakes.join("; "))}</p><p><strong>Passes when:</strong> ${escapeHTML(exercise.criteria.join("; "))}</p></div>`,
      );
    }
    parts.push(`<h3>Shared work</h3>${paragraph(pack.shared.prompt)}${list(pack.shared.steps, true)}`);
    parts.push(`<h3>Scenario (answer it yourself; the model is not printed)</h3>`);
    parts.push(paragraph(pack.scenario.prompt));
    parts.push(list(pack.scenario.steps, true));
    if (pack.project) {
      parts.push(`<h3>Project</h3>${paragraph(pack.project.prompt)}${list(pack.project.steps, true)}`);
    }
    parts.push(`<h3>Vocabulary</h3>`);
    parts.push(
      `<dl>${pack.vocabulary
        .map(
          (term) =>
            `<dt><strong>${escapeHTML(term.term)}</strong></dt><dd>${escapeHTML(term.definition)} ${escapeHTML(term.example)}</dd>`,
        )
        .join("")}</dl>`,
    );
    parts.push(`<h3>Reasoning questions (models withheld)</h3>`);
    parts.push(list(pack.reasoningQuestions.map((question) => question.prompt), true));
    parts.push(`<h3>Revision guide</h3>${list(pack.revisionGuide)}`);
  } else {
    parts.push(`<h3>Try it, step by step</h3>${list(lesson.steps, true)}`);
    parts.push(`<h3>Assignment</h3>${paragraph(lesson.adult)}`);
    parts.push(`<p><strong>Younger learner:</strong> ${escapeHTML(lesson.young)}</p>`);
    parts.push(`<h3>Shared work</h3>${paragraph(lesson.shared)}`);
    parts.push(`<h3>Words to keep</h3>`);
    parts.push(
      `<dl>${lesson.terms
        .map(
          (term) =>
            `<dt><strong>${escapeHTML(term.term)}</strong></dt><dd>${escapeHTML(term.definition)}</dd>`,
        )
        .join("")}</dl>`,
    );
    parts.push(`<h3>Question worth exploring</h3>${paragraph(lesson.question)}<p class="note">The answer is not printed; answer it in your own words first.</p>`);
  }
  const figures = figuresFor(lesson.id);
  for (const figure of figures) {
    parts.push(`<h3>${escapeHTML(figure.title)}</h3>`);
    parts.push(
      renderToStaticMarkup(createElement(WorkedFigure, { id: figure.id, caption: figure.caption })),
    );
    parts.push(paragraph(figure.note));
  }
  const craft = craftRoutesFor(lesson.id);
  for (const unit of craft) {
    parts.push(`<h3>Craft-first route: ${escapeHTML(unit.title)}</h3>`);
    parts.push(paragraph(unit.claim));
    parts.push(list(unit.steps, true));
    parts.push(list(unit.checks));
    parts.push(`<p><strong>Younger route:</strong> ${escapeHTML(unit.young)}</p>`);
  }
  const bookRefs = booksFor(lesson.id);
  if (bookRefs.length) {
    parts.push(`<h3>Books to read further (citations, not downloads)</h3>`);
    for (const { book, note } of bookRefs) {
      parts.push(
        `<p><strong>${escapeHTML(book.title)}</strong> — ${escapeHTML(book.authors)}. ${escapeHTML(book.publisher)}.</p><p><strong>Where to look:</strong> ${escapeHTML(book.lookAt.join("; "))}. ${escapeHTML(note)}</p>`,
      );
    }
  }
  const refs = referencesFor(lesson.id);
  if (refs.length) {
    parts.push(`<h3>Optional further reading (verified page addresses)</h3>`);
    parts.push(
      `<ol>${refs
        .map(
          ({ link, note }) =>
            `<li><strong>${escapeHTML(link.title)}</strong> — ${escapeHTML(link.publisher)}, checked ${escapeHTML(link.verified)}. ${escapeHTML(link.url)}<br />${escapeHTML(note)}</li>`,
        )
        .join("")}</ol>`,
    );
  }
  if (pack) {
    parts.push(`<h3>Optional videos (not embedded in this pack)</h3>`);
    parts.push(
      `<ul>${pack.videos
        .map(
          (video) =>
            `<li>${escapeHTML(video.title)} — ${escapeHTML(video.creator)}, ${escapeHTML(video.duration)}. ${escapeHTML(video.url)}<br />${escapeHTML(video.observe)}<br /><em>${escapeHTML(
              videoHealthFor(video.id)?.status === "live-confirmed"
                ? `Public link re-checked ${videoHealthChecked}; not a playback or full-watch test.`
                : "Not re-checked recently; treat as unconfirmed.",
            )}</em></li>`,
        )
        .join("")}</ul>`,
    );
  }
  parts.push(`<h3>Save and organize</h3>${paragraph(lesson.submission)}`);
  parts.push(`</article>`);
  return parts.join("\n");
}

const style = `
:root { color-scheme: light; }
* { box-sizing: border-box; }
body { margin: 0 auto; max-width: 44rem; padding: 2rem 1.25rem 4rem; font: 15px/1.65 Georgia, "Times New Roman", serif; color: #111; background: #fff; }
h1, h2, h3, h4 { font-family: Helvetica, Arial, sans-serif; line-height: 1.25; margin: 1.6rem 0 .5rem; }
h2 { font-size: 1.5rem; border-top: 2px solid #111; padding-top: 1rem; }
h3 { font-size: 1.1rem; }
h4 { font-size: .98rem; }
p, li, dd { max-width: 68ch; }
.eyebrow { text-transform: uppercase; letter-spacing: .08em; font-size: .72rem; font-family: Helvetica, Arial, sans-serif; color: #444; margin-bottom: 0; }
.lesson { page-break-before: always; }
.lesson:first-of-type { page-break-before: auto; }
.exercise { border-left: 3px solid #111; padding-left: .9rem; margin: 1rem 0; }
.note, .meta { font-size: .85rem; color: #444; }
table { border-collapse: collapse; width: 100%; font-size: .9rem; }
th, td { border: 1px solid #999; padding: .3rem .45rem; text-align: left; }
figure { margin: 1rem 0; border: 1px solid #999; padding: .6rem; }
figure svg { width: 100%; height: auto; max-width: 34rem; color: #111; }
figcaption { font-size: .85rem; }
ul, ol { padding-left: 1.25rem; }
a { color: #111; }
@media print { body { max-width: none; padding: 0; } a { text-decoration: none; } .no-print { display: none; } }
`;

const header = (title: string, stage: number) => `<header>
<p class="eyebrow">Animation Academy · printable study pack</p>
<h1>${escapeHTML(title)}</h1>
<p class="meta">Stage ${stage} of 12. Generated from the same authored content the app serves; nothing here is a new lesson and nothing awards completion. Model answers, gated scenario feedback, embedded video and account features are deliberately left out so this copy works offline on paper.</p>
<p class="meta">Study at your own pace. Completing a printed exercise is practice evidence only: record it in the app (or in your folder) and it still needs the lesson's knowledge-check answer, self-review and reflection before anything counts as complete.</p>
<p class="meta">Third-party videos and books are cited, not reproduced. Do not redistribute this pack commercially, and do not copy book pages or film frames into it.</p>
</header>`;

mkdirSync(outDir, { recursive: true });
const index: string[] = [];
let lessonCount = 0;

for (const stage of stages) {
  const stageLessons = lessons.filter((lesson) => lesson.stage === stage.id);
  if (!stageLessons.length) continue;
  lessonCount += stageLessons.length;
  const withSupplements = stageLessons.map(attachSupplements);
  const studies = advancedDays(withSupplements)
    .filter(({ parent }) => parent.stage === stage.id)
    .map(({ parent, study }) => advancedDayLesson(parent, study));
  const body = [header(`Stage ${stage.id}: ${stage.title}`, stage.id)]
    .concat([`<p class="meta">${escapeHTML(stage.description)}</p>`])
    .concat(stageLessons.map(lessonHTML))
    .concat(
      studies.length
        ? [
            `<h2>Advanced studies in this stage</h2><p class="meta">${studies.length} longer studies build on the days above. Each is a separate session; none of them replaces the parent lesson's evidence.</p>`,
            ...studies.map(lessonHTML),
          ]
        : [],
    )
    .join("\n");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Stage ${stage.id}: ${escapeHTML(stage.title)} — printable pack</title><style>${style}</style></head><body>${body}<p class="meta no-print"><a href="./index.html">All printable packs</a></p></body></html>`;
  writeFileSync(`${outDir}/stage-${stage.id}.html`, html);
  index.push(
    `<li><a href="./stage-${stage.id}.html">Stage ${stage.id}: ${escapeHTML(stage.title)}</a> — ${stageLessons.length} ${stageLessons.length === 1 ? "day" : "days"}</li>`,
  );
  console.log(`stage-${stage.id}.html: ${stageLessons.length} lessons, ${(html.length / 1024).toFixed(0)} KB`);
}

writeFileSync(
  `${outDir}/index.html`,
  `<!doctype html><html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><title>Printable study packs — Animation Academy</title><style>${style}</style></head><body><header><p class="eyebrow">Animation Academy</p><h1>Printable study packs</h1><p class="meta">One self-contained page per stage: teaching, exercises, original figures, book citations and verified reading addresses. No script, no embedded video, no account. Open a pack and use your browser's Print → Save as PDF if you want a file.</p><p class="meta">These files are generated from the authored content. They exclude gated model answers on purpose.</p></header><ol>${index.join("")}</ol><p class="meta">Generated ${new Date().toISOString().slice(0, 10)} for ${lessonCount} study days.</p></body></html>`,
);

console.log(`Wrote ${outDir} for ${lessonCount} lessons across ${index.length} stages.`);
