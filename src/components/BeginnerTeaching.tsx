import type { BeginnerLesson } from "../lib/curriculum/beginner";
import { referenceChecked, referencesFor } from "../lib/curriculum/references";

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
export function BeginnerVideos({ pack }: { pack: BeginnerLesson }) {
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
          <p>
            <strong>Watch for:</strong> {v.observe}
          </p>
          <p>
            <strong>Then try:</strong> {v.task}
          </p>
          <p className="caption">
            {v.caution} Verification scope: {v.scope}
          </p>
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
