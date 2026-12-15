/** Private learner-scoped unfinished work, not submissions or competency evidence. */
export type FormDrafts = Record<string, unknown>;
export function validateFormDrafts(
  value: unknown,
): asserts value is FormDrafts | undefined {
  if (value === undefined) return;
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    Object.getPrototypeOf(value) !== Object.prototype ||
    Object.keys(value).length > 600
  )
    throw new Error("Invalid form draft collection");
  const walk = (v: unknown, depth: number): void => {
    if (depth > 16) throw new Error("Form draft is too deeply nested");
    if (
      v === null ||
      typeof v === "boolean" ||
      (typeof v === "number" && Number.isFinite(v))
    )
      return;
    if (typeof v === "string" && v.length <= 250000) return;
    if (Array.isArray(v)) {
      if (v.length > 5000) throw new Error("Form draft array too large");
      v.forEach((x) => walk(x, depth + 1));
      return;
    }
    if (
      v &&
      typeof v === "object" &&
      Object.getPrototypeOf(v) === Object.prototype
    ) {
      for (const [k, x] of Object.entries(v)) {
        if (["__proto__", "constructor", "prototype"].includes(k))
          throw new Error("Invalid draft key");
        walk(x, depth + 1);
      }
      return;
    }
    throw new Error("Drafts must be JSON data, not files or credentials");
  };
  for (const [key, v] of Object.entries(value)) {
    if (
      !key ||
      key.length > 500 ||
      ["__proto__", "constructor", "prototype"].includes(key)
    )
      throw new Error("Invalid form draft key");
    walk(v, 0);
  }
  if (new TextEncoder().encode(JSON.stringify(value)).byteLength > 1000000)
    throw new Error(
      "Draft storage limit reached. Save or export work before continuing.",
    );
}

/** Validate restored input shape against the form's own initial schema before rendering it.
 * Empty objects are string dictionaries; empty arrays require an explicit element example.
 * This protects map/split/input consumers even when otherwise valid JSON was imported.
 */
export function draftMatches(value: unknown, template: unknown): boolean {
  if (template === null) return value === null;
  if (Array.isArray(template)) {
    return (
      Array.isArray(value) &&
      value.length === template.length &&
      value.every(
        (v, i) =>
          draftMatches(v, template[i]) &&
          !(
            template[i] &&
            typeof template[i] === "object" &&
            "id" in template[i] &&
            v.id !== template[i].id
          ),
      )
    );
  }
  if (template && typeof template === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value))
      return false;
    const t = template as Record<string, unknown>,
      v = value as Record<string, unknown>;
    return Object.keys(t).length === 0
      ? Object.values(v).every((x) => typeof x === "string")
      : Object.entries(t).every(
          ([k, x]) => Object.hasOwn(v, k) && draftMatches(v[k], x),
        );
  }
  return (
    typeof value === typeof template &&
    (typeof value !== "number" || Number.isFinite(value))
  );
}
