import books from "../../../content/book-references.json";

/**
 * Book citations. Deliberately **not** links: no publisher URL, no store, no
 * scanned copy, no "free PDF". A citation names the book, edition and the part
 * worth reading, plus the caution that applies to it.
 */
export type BookRecord = {
  id: string;
  title: string;
  authors: string;
  publisher: string;
  why: string;
  lookAt: string[];
  caution: string;
};
export type BookReference = { book: BookRecord; note: string };
export type BookFile = {
  format: 1;
  reviewed: string;
  policy: string;
  books: BookRecord[];
  lessons: Record<string, { book: string; note: string }[]>;
};

const text = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;
const date = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

export function validateBookReferences(value: unknown) {
  const file = value as BookFile;
  if (
    !file ||
    file.format !== 1 ||
    !date(file.reviewed) ||
    !text(file.policy) ||
    !Array.isArray(file.books) ||
    !file.books.length ||
    !file.lessons ||
    typeof file.lessons !== "object"
  )
    throw new Error("Invalid book reference file");
  const ids = new Set<string>();
  for (const book of file.books) {
    if (
      !book ||
      !text(book.id) ||
      !/^[a-z0-9-]{1,80}$/.test(book.id) ||
      ids.has(book.id) ||
      ![book.title, book.authors, book.publisher, book.why, book.caution].every(
        text,
      ) ||
      !Array.isArray(book.lookAt) ||
      book.lookAt.length < 2 ||
      !book.lookAt.every(text) ||
      book.caution.length < 40
    )
      throw new Error(`Invalid book record: ${book?.id}`);
    ids.add(book.id);
  }
  for (const [lessonId, entries] of Object.entries(file.lessons)) {
    if (!/^[a-z0-9-]{1,100}$/.test(lessonId))
      throw new Error(`Invalid book lesson id: ${lessonId}`);
    if (!Array.isArray(entries) || !entries.length || entries.length > 2)
      throw new Error(`Books per lesson must be one or two: ${lessonId}`);
    for (const entry of entries)
      if (
        !entry ||
        !ids.has(entry.book) ||
        !text(entry.note) ||
        entry.note.length < 40 ||
        entry.note.length > 300
      )
        throw new Error(`Invalid book note on ${lessonId}`);
  }
}

validateBookReferences(books);
const file = books as BookFile;
const byId = new Map(file.books.map((book) => [book.id, book]));
const byLesson = new Map<string, BookReference[]>(
  Object.entries(file.lessons).map(([lessonId, entries]) => [
    lessonId,
    entries.map((entry) => ({ book: byId.get(entry.book)!, note: entry.note })),
  ]),
);

export const bookPolicy = file.policy;
export const bookReviewed = file.reviewed;
export const bookCatalogue: BookRecord[] = file.books;
export function booksFor(lessonId: string): BookReference[] {
  return (byLesson.get(lessonId) ?? []).map((entry) => ({
    book: { ...entry.book, lookAt: [...entry.book.lookAt] },
    note: entry.note,
  }));
}
export function lessonsWithBooks(): string[] {
  return [...byLesson.keys()];
}
export function booksUsedInLessons(): BookRecord[] {
  return file.books.filter((book) =>
    Object.values(file.lessons).some((entries) =>
      entries.some((entry) => entry.book === book.id),
    ),
  );
}
