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
  if (JSON.stringify(value).length > 1000000)
    throw new Error(
      "Draft storage limit reached. Save or export work before continuing.",
    );
}
