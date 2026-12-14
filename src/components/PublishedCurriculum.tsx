"use client";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { validateCatalog, type Catalog } from "@/lib/curriculum/catalog";
export default function PublishedCurriculum({
  children,
}: {
  children: (catalog: Catalog) => ReactNode;
}) {
  const [catalog, setCatalog] = useState<Catalog>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/curriculum", {
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      });
      const body = await response.json();
      if (!response.ok)
        throw new Error(body.error || "Published curriculum unavailable");
      validateCatalog(body);
      setCatalog(body);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Curriculum connection failed");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void reload();
  }, [reload]);
  if (catalog?.lessons.length) return children(catalog);
  return (
    <section className="content-card" aria-label="Published curriculum">
      <h2>
        {loading
          ? "Loading published lessons…"
          : error
            ? "Unable to load published lessons"
            : "No published lessons yet"}
      </h2>
      {loading ? (
        <p role="status">
          Retrieving your curriculum from the database. Your learning and Studio
          records are unchanged.
        </p>
      ) : (
        <>
          <p role={error ? "alert" : "status"}>
            {error ||
              "An editor has not published any lessons. Drafts are not available to learners."}
          </p>
          <button className="btn outline" onClick={() => void reload()}>
            Retry curriculum load
          </button>
        </>
      )}
    </section>
  );
}
