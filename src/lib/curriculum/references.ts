import library from "../../../content/reference-library.json";
import mapping from "../../../content/lesson-references.json";

/**
 * Optional further-reading links attached to authored lessons.
 *
 * These are study aids, not completion requirements. A record may only be added
 * after the public page was actually retrieved; the record must say what the
 * page contains and what the check did not establish (installation, region,
 * pricing, playback, rights of third-party assets).
 */
export const referenceKinds = [
  "Official manual",
  "Official help",
  "Official documentation",
  "Official requirements",
  "Educational unit",
  "Educational video",
  "Textbook chapter",
  "Rights guidance",
  "Licence page",
  "Production example",
] as const;
export type ReferenceKind = (typeof referenceKinds)[number];
export type ReferenceLink = {
  id: string;
  kind: ReferenceKind;
  title: string;
  publisher: string;
  url: string;
  verified: string;
  what: string;
  scope: string;
};
export type LessonReference = { link: ReferenceLink; note: string };

const text = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= 1200;
const date = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
const httpsURL = (value: unknown) => {
  try {
    const url = new URL(String(value));
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
};

type RawLessonEntry = { id: string; note: string };
type RawMapping = {
  format: number;
  verified: string;
  lessons: Record<string, RawLessonEntry[]>;
};

const rawLibrary = library as { format?: unknown; links?: unknown };
const rawMapping = mapping as unknown as RawMapping;

/** Structural validation of the link catalogue. Not a substitute for re-checking a page. */
export function validateReferenceLibrary(value: unknown) {
  const record = value as { format?: unknown; links?: unknown };
  if (!record || record.format !== 1 || !Array.isArray(record.links))
    throw new Error("Invalid reference library");
  if (record.links.length > 400) throw new Error("Reference library is too large");
  const ids = new Set<string>();
  const urls = new Set<string>();
  for (const link of record.links as ReferenceLink[]) {
    if (
      !link ||
      !text(link.id) ||
      !/^[a-z0-9-]{1,80}$/.test(link.id) ||
      ids.has(link.id)
    )
      throw new Error("Invalid or duplicate reference id");
    if (!referenceKinds.includes(link.kind))
      throw new Error(`Unsupported reference kind: ${link.id}`);
    if (!httpsURL(link.url) || urls.has(link.url))
      throw new Error(`Invalid or duplicate reference URL: ${link.id}`);
    if (
      ![
        link.title,
        link.publisher,
        link.what,
        link.scope,
        link.verified,
      ].every(text) ||
      !date(link.verified)
    )
      throw new Error(`Incomplete reference record: ${link.id}`);
    if (link.what.length < 40 || link.scope.length < 40)
      throw new Error(`Reference needs a real description and check scope: ${link.id}`);
    ids.add(link.id);
    urls.add(link.url);
  }
}

/** Structural validation of the per-lesson attachments and their notes. */
export function validateLessonReferences(value: unknown, linkIds: Set<string>) {
  const record = value as RawMapping;
  if (
    !record ||
    record.format !== 1 ||
    !date(record.verified) ||
    !record.lessons ||
    typeof record.lessons !== "object"
  )
    throw new Error("Invalid lesson reference mapping");
  for (const [lessonId, entries] of Object.entries(record.lessons)) {
    if (!/^[a-z0-9-]{1,100}$/.test(lessonId))
      throw new Error(`Invalid reference lesson id: ${lessonId}`);
    if (!Array.isArray(entries) || entries.length < 2 || entries.length > 4)
      throw new Error(`Each lesson needs two to four references: ${lessonId}`);
    const used = new Set<string>();
    for (const entry of entries) {
      if (
        !entry ||
        !text(entry.id) ||
        !text(entry.note) ||
        entry.note.length < 40 ||
        entry.note.length > 300
      )
        throw new Error(`Invalid reference note: ${lessonId}`);
      if (!linkIds.has(entry.id))
        throw new Error(`Unknown reference ${entry.id} on ${lessonId}`);
      if (used.has(entry.id))
        throw new Error(`Duplicate reference ${entry.id} on ${lessonId}`);
      used.add(entry.id);
    }
  }
}

validateReferenceLibrary(rawLibrary);
const linkIds = new Set(
  (rawLibrary.links as ReferenceLink[]).map((link) => link.id),
);
validateLessonReferences(rawMapping, linkIds);

export const referenceLinks: ReferenceLink[] = rawLibrary.links as ReferenceLink[];
export const referenceChecked = rawMapping.verified;
const linksById = new Map(referenceLinks.map((link) => [link.id, link]));
const referencesByLesson = new Map<string, LessonReference[]>(
  Object.entries(rawMapping.lessons).map(([lessonId, entries]) => [
    lessonId,
    entries.map((entry) => ({
      link: { ...linksById.get(entry.id)! },
      note: entry.note,
    })),
  ]),
);

/** References for a stable lesson/advanced-study id. Unknown ids return an empty list. */
export function referencesFor(lessonId: string): LessonReference[] {
  return (referencesByLesson.get(lessonId) ?? []).map((entry) => ({
    link: { ...entry.link },
    note: entry.note,
  }));
}
export function lessonsWithReferences(): string[] {
  return [...referencesByLesson.keys()];
}
export function unusedReferenceIds(): string[] {
  const used = new Set(
    Object.values(rawMapping.lessons).flatMap((entries) =>
      entries.map((entry) => entry.id),
    ),
  );
  return referenceLinks.map((link) => link.id).filter((id) => !used.has(id));
}
