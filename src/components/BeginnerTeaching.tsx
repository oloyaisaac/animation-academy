"use client";
import { useEffect, useState } from "react";
import type { BeginnerLesson } from "../lib/curriculum/beginner";
import { referenceChecked, referencesFor } from "../lib/curriculum/references";
import {
  videoHealthChecked,
  videoHealthFor,
  videoHealthMethod,
} from "../lib/video-health";
import {
  createVideoReport,
  loadVideoReports,
  reportsAsText,
  reportsForVideo,
  saveVideoReports,
  videoProblems,
  type VideoProblem,
  type VideoReport,
} from "../lib/video-reports";

export function BeginnerTeaching({ pack }: { pack: BeginnerLesson }) {
  const hasTranscriptCases = pack.worked.some((w) =>
    w.title.startsWith("Transcript case:"),
  );
  return (
    <section aria-label="Complete beginner study notes">
      <h2>Start here: what, why and where it is used</h2>
      {pack.introduction.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {hasTranscriptCases && (
        <p className="notice">
          <a href="#worked-examples">
            AI animation transcript case included below
          </a>
          . These are worked examples from the supplied videos, not verified
          current tool or pricing advice.
        </p>
      )}
      <p>
        <strong>Before you start:</strong> {pack.prerequisites}
      </p>
      <h3>By the end you should be able to</h3>
      <ul>
        {pack.objectives.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <p>
        These are study targets, not awarded skills. Pause between concepts;
        watching or ticking a box does not establish mastery.
      </p>
      {pack.concepts.map((c) => (
        <article key={c.title}>
          <h3>{c.title}</h3>
          <p>
            <strong>Meaning:</strong> {c.definition}{" "}
            {c.plain !== c.definition ? c.plain : ""}
          </p>
          <p>
            <strong>Why it matters:</strong> {c.purpose}
          </p>
          <p>
            <strong>How it works:</strong> {c.mechanics}
          </p>
          <p>
            <strong>Example:</strong> {c.example}
          </p>
          <p>
            <strong>Try it:</strong> {c.practice}
          </p>
          <p>
            <strong>Common mistake:</strong> {c.mistake}
          </p>
          <p>
            <strong>Look for:</strong> {c.success}
          </p>
        </article>
      ))}
      <h2>{pack.demonstration.title}</h2>
      <p>{pack.demonstration.tool}</p>
      <p>
        <strong>Materials:</strong> {pack.demonstration.materials.join("; ")}
      </p>
      <ol>
        {pack.demonstration.steps.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>
      <p>
        <strong>Expected output:</strong> {pack.demonstration.expected}
      </p>
      <h3>If it is not working</h3>
      <ul>
        {pack.demonstration.troubleshooting.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <h2 id="worked-examples">Worked poor/improved examples</h2>
      {pack.worked.map((w) => (
        <article key={w.title}>
          <h3>{w.title}</h3>
          <p>
            <strong>Poor attempt:</strong> {w.poor}
          </p>
          <p>
            <strong>Improved attempt:</strong> {w.improved}
          </p>
          <p>
            <strong>Why the revision helps:</strong> {w.why}
          </p>
        </article>
      ))}
      <h2>Vocabulary in use</h2>
      <dl>
        {pack.vocabulary.map((v) => (
          <div key={v.term}>
            <dt>
              <strong>{v.term}</strong>
            </dt>
            <dd>
              {v.definition} Example: {v.example}
            </dd>
          </div>
        ))}
      </dl>
      <h2>Choose revision from your evidence</h2>
      <p>
        Use the mistake or weakest reviewed criterion to choose one repair. Save
        a new evidence version and use the revision form below; do not replace
        the original submission.
      </p>
      <ul>
        {pack.revisionGuide.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
function VideoReportForm({
  videoId,
  lessonId,
}: {
  videoId: string;
  lessonId: string;
}) {
  const [reports, setReports] = useState<VideoReport[]>([]);
  const [problem, setProblem] = useState<VideoProblem>(videoProblems[0]);
  const [detail, setDetail] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    setReports(loadVideoReports(window.localStorage));
  }, []);
  const mine = reportsForVideo(reports, videoId);
  return (
    <details>
      <summary>
        Something wrong with this video? Record it for yourself
        {mine.length ? ` (${mine.length} saved)` : ""}
      </summary>
      <p className="caption">
        This note stays in this browser. Nothing is sent to YouTube, to this
        Academy or to anyone else, and it does not verify the problem for another
        learner. Use it to remember what failed here, then try the paper
        demonstration above.
      </p>
      <label className="form-label">
        What went wrong here
        <select
          value={problem}
          onChange={(event) => setProblem(event.target.value as VideoProblem)}
        >
          {videoProblems.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="form-label">
        What you saw
        <textarea
          value={detail}
          onChange={(event) => setDetail(event.target.value)}
          rows={2}
          placeholder="For example: the page opened but the player stayed black."
        />
      </label>
      <button
        className="btn outline"
        onClick={() => {
          try {
            const report = createVideoReport({
              videoId,
              lessonId,
              problem,
              detail,
            });
            const next = [...reports, report];
            saveVideoReports(window.localStorage, next);
            setReports(next);
            setDetail("");
            setMessage("Saved in this browser. The lesson is unchanged.");
          } catch (error) {
            setMessage(
              error instanceof Error ? error.message : "Could not save that.",
            );
          }
        }}
      >
        Save this video problem
      </button>
      <button
        className="btn outline"
        onClick={() => {
          const text = reportsAsText(reports);
          void navigator.clipboard?.writeText(text).then(
            () => setMessage("All saved reports copied as text."),
            () => setMessage("Copy failed; select the text below instead."),
          );
        }}
      >
        Copy all my video reports
      </button>
      {message && <p role="status">{message}</p>}
      {mine.length > 0 && (
        <ul>
          {mine.map((report) => (
            <li key={report.id}>
              {report.created.slice(0, 10)} · {report.problem} ·{" "}
              {report.detail}
            </li>
          ))}
        </ul>
      )}
      <p className="caption">
        Link-health method: {videoHealthMethod}
      </p>
    </details>
  );
}

export function BeginnerVideos({
  pack,
  lessonId,
}: {
  pack: BeginnerLesson;
  lessonId: string;
}) {
  return (
    <div aria-label="Verified daily video selections">
      <p>
        Topic-specific video selections. Pause to predict, then do the watch
        task. Links are optional: the paper demonstration above is complete
        without streaming. An adult can supervise viewing; no learner account is
        required.
      </p>
      {pack.videoGaps?.map((gap) => (
        <p className="notice" key={gap}>
          {gap}
        </p>
      ))}
      {pack.videos.map((v) => (
        <article key={v.id}>
          <h3>{v.title}</h3>
          <p>
            {v.creator} · {v.duration} · Page checked {v.verified}
          </p>
          {/^[A-Za-z0-9_-]{11}$/.test(v.id) && (
            <details>
              <summary>Load embedded video: {v.title}</summary>
              <div className="video-embed">
                <iframe
                  title={v.title}
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  loading="lazy"
                  allowFullScreen
                  sandbox="allow-scripts allow-same-origin allow-presentation"
                />
              </div>
            </details>
          )}
          <a
            className="resource-link"
            href={v.url}
            target="_blank"
            rel="noreferrer"
          >
            Open {v.title} on its host
          </a>
          <p className="caption">
            {videoHealthFor(v.id)?.status === "live-confirmed"
              ? `Public link re-checked ${videoHealthChecked}: the host still returns this title by ${videoHealthFor(v.id)?.author}. That is not a playback test, a full watch or a regional availability check.`
              : `Link recorded ${videoHealthFor(v.id)?.checked ?? v.verified}; not re-checked in the 2026-12-30 pass. Treat this video as unconfirmed until watched.`}
          </p>
          <p>
            <strong>Watch for:</strong> {v.observe}
          </p>
          <p>
            <strong>Then try:</strong> {v.task}
          </p>
          <p className="caption">
            {v.caution} Verification scope: {v.scope}
          </p>
          <VideoReportForm videoId={v.id} lessonId={lessonId} />
        </article>
      ))}
    </div>
  );
}

/**
 * Optional further reading for one stable lesson or advanced-study id.
 * Renders nothing when no verified links exist, so old ids keep working.
 */
export function BeginnerReferences({ lessonId }: { lessonId: string }) {
  const references = referencesFor(lessonId);
  if (!references.length) return null;
  return (
    <section
      className="lesson-references"
      aria-label="Further reading for this lesson"
    >
      <h2>Further reading for this lesson</h2>
      <p>
        Two or three optional outside pages, each labelled with what it
        clarifies here. They are not required: the paper demonstration above
        works without any link, and opening a page never completes the lesson or
        awards a skill. Every page was checked on the date shown; outside sites
        can move or change afterwards.
      </p>
      {references.map(({ link, note }) => (
        <article key={link.id}>
          <h3>{link.title}</h3>
          <p>
            {link.publisher} · {link.kind} · page checked {link.verified}
          </p>
          <a
            className="resource-link"
            href={link.url}
            target="_blank"
            rel="noreferrer noopener"
          >
            Open {link.title} in a new tab
          </a>
          <p>
            <strong>How it clarifies this lesson:</strong> {note}
          </p>
          <p className="caption">
            What the page contains: {link.what} Check scope: {link.scope}
          </p>
        </article>
      ))}
      <p className="caption">
        Further-reading links last reviewed {referenceChecked}. A listed link
        does not prove installation, streaming, account access, current pricing
        or permission to reuse someone else&apos;s asset.
      </p>
    </section>
  );
}
