"use client";
import { booksFor, bookPolicy, bookReviewed } from "@/lib/curriculum/books";
import { craftDecision, craftRoutesFor } from "@/lib/curriculum/craft-routes";
import { figuresFor, workedFigurePolicy } from "@/lib/curriculum/figures";
import { WorkedFigure } from "./WorkedFigure";

/** Original drawn figures for this lesson. Renders nothing when none apply. */
export function LessonFigures({ lessonId }: { lessonId: string }) {
  const figures = figuresFor(lessonId);
  if (!figures.length) return null;
  return (
    <section aria-label="Worked figures drawn for this lesson">
      <h2>Draw it yourself: worked figures</h2>
      <p>
        Original diagrams authored for this Academy, not frames lifted from a
        film or a tutorial. Copy the geometry on paper before you copy anything
        else; the drawing is a check on your understanding, not a picture to
        finish.
      </p>
      {figures.map((figure) => (
        <div key={figure.id}>
          <WorkedFigure id={figure.id} caption={figure.caption} />
          <p>
            <strong>{figure.title}.</strong> {figure.note}
          </p>
        </div>
      ))}
      <p className="caption">{workedFigurePolicy}</p>
    </section>
  );
}

/** Book citations: deliberately not links, and never a scanned copy. */
export function LessonBooks({ lessonId }: { lessonId: string }) {
  const references = booksFor(lessonId);
  if (!references.length) return null;
  return (
    <section aria-label="Book references for this lesson">
      <h2>Book references (not links)</h2>
      <p>
        Where to read further in print for this day. These are citations, not
        downloads: this Academy does not host, scan or quote the books. Borrow
        locally, buy, or use a library. Edition and page numbers vary, so the
        guidance below names topics instead.
      </p>
      {references.map(({ book, note }) => (
        <article key={book.id}>
          <h3>
            {book.title} — {book.authors}
          </h3>
          <p>
            {book.publisher} · cited {bookReviewed}
          </p>
          <p>
            <strong>Why it is worth reading:</strong> {book.why}
          </p>
          <p>
            <strong>Where to look:</strong> {book.lookAt.join("; ")}.
          </p>
          <p>
            <strong>For this lesson:</strong> {note}
          </p>
          <p className="caption">
            <strong>Caution:</strong> {book.caution}
          </p>
        </article>
      ))}
      <p className="caption">{bookPolicy}</p>
    </section>
  );
}

/** Tool-free route for the generator-heavy stages. */
export function CraftRoute({ lessonId }: { lessonId: string }) {
  const units = craftRoutesFor(lessonId);
  if (!units.length) return null;
  return (
    <section aria-label="Craft-first route for this lesson">
      <h2>Craft-first route (no generator needed)</h2>
      <p>{craftDecision}</p>
      {units.map((unit) => (
        <article key={unit.id}>
          <h3>{unit.title}</h3>
          <p>
            <strong>The claim:</strong> {unit.claim}
          </p>
          <p>
            <strong>Principles:</strong>
          </p>
          <ul>
            {unit.principles.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
          <p>
            <strong>Do this instead:</strong>
          </p>
          <ol>
            {unit.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            <strong>How you know it worked:</strong>
          </p>
          <ul>
            {unit.checks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
          <p>
            <strong>Adult route:</strong> {unit.adult}
          </p>
          <p>
            <strong>Younger route:</strong> {unit.young}
          </p>
        </article>
      ))}
      <p className="caption">
        Completing the craft route is practice evidence for this day. It is not
        mastery, not a certificate, and not a substitute for the household
        review of your saved work.
      </p>
    </section>
  );
}
