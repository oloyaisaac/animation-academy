"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Academy from "./Academy";
import {
  type AcademyState,
  reviewImport,
  mergeProgress,
  collectFileIds,
  validateState,
  canonical,
} from "@/lib/cloud/model";
import { CloudSync, type SyncStatus } from "@/lib/cloud/sync";
import {
  downloadText,
  loadFile,
  storeCloudFile,
  type StoredFile,
} from "@/lib/storage";
import { readThemePreference } from "@/lib/theme";

type CloudData = {
  revision: number;
  account: { id: string; email: string; name: string };
  learners: { id: string; track: string; display_name: string }[];
  shared: unknown[];
  state: AcademyState;
};
async function responseJSON(response: Response) {
  const d = await response.json();
  if (!response.ok)
    throw new Error(
      `${response.status === 409 ? "CONFLICT: " : ""}${d.error || "Cloud request failed"}`,
    );
  return d;
}
export default function CloudAcademy() {
  const [data, setData] = useState<CloudData>();
  const [status, setStatus] = useState<SyncStatus>("saved");
  const [error, setError] = useState("");
  const [local, setLocal] = useState<AcademyState>();
  const [review, setReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [imported, setImported] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const latest = useRef<AcademyState>(undefined);
  const sync = useRef<CloudSync<AcademyState>>(undefined);
  const reload = useCallback(async () => {
    try {
      const d: CloudData = await responseJSON(
        await fetch("/api/cloud", { cache: "no-store" }),
      );
      validateState(d.state);
      d.state.theme = readThemePreference();
      sync.current?.dispose();
      latest.current = d.state;
      setData(d);
      setError("");
      setStatus("saved");
      setEpoch((e) => e + 1);
      sync.current = new CloudSync(
        d.revision,
        async (body) => {
          const r = await responseJSON(
            await fetch("/api/cloud", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            }),
          );
          return r.revision;
        },
        (s, e) => {
          setStatus(s);
          setError(e);
        },
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Cloud load failed");
    }
  }, []);
  useEffect(() => {
    void reload();
    try {
      const raw = localStorage.getItem("animation-academy-v1");
      if (raw) {
        const s = JSON.parse(raw);
        validateState(s);
        if (
          s.records.length ||
          s.profiles.adult.completed.length ||
          s.profiles.young.completed.length ||
          s.profiles.adult.minutes ||
          s.profiles.young.minutes ||
          Object.keys(s.profiles.adult.answers).length ||
          Object.keys(s.profiles.young.answers).length ||
          collectFileIds(s).length
        )
          setLocal(s);
      }
    } catch {
      setError(
        "Local backup could not be reviewed. Originals are unchanged. Export it from the local preview before importing.",
      );
    }
    return () => sync.current?.dispose();
  }, [reload]);
  useEffect(() => {
    const protect = (e: BeforeUnloadEvent) => {
      if (status !== "saved") {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", protect);
    return () => window.removeEventListener("beforeunload", protect);
  }, [status]);
  const changed = useCallback((state: AcademyState) => {
    if (JSON.stringify(latest.current) === JSON.stringify(state)) return;
    latest.current = state;
    sync.current?.enqueue(state);
  }, []);
  async function importLocal() {
    if (!data || !local || !latest.current) return;
    setBusy(true);
    setError("");
    try {
      const cloud = latest.current;
      const result = reviewImport(local, cloud);
      if (result.conflicts.length)
        throw new Error("Conflicting IDs: " + result.conflicts.join(", "));
      const profiles = {
        adult: mergeProgress(local.profiles.adult, cloud.profiles.adult),
        young: mergeProgress(local.profiles.young, cloud.profiles.young),
      };
      const added = structuredClone(result.additions);
      const files = new Map<string, StoredFile>();
      for (const id of collectFileIds(local.records)) {
        const blob = await loadFile(id);
        if (!blob)
          throw new Error(
            `Local file ${id} is missing. Restore the original before importing.`,
          );
        const find = (v: unknown): StoredFile | undefined => {
          if (!v || typeof v !== "object") return;
          const x = v as StoredFile;
          if (
            x.id === id &&
            typeof x.name === "string" &&
            typeof x.type === "string" &&
            typeof x.size === "number"
          )
            return x;
          for (const val of Object.values(v)) {
            const f = find(val);
            if (f) return f;
          }
        };
        const meta = find(local.records)!;
        if (blob.size !== meta.size)
          throw new Error("Local file size mismatch");
        files.set(
          id,
          await storeCloudFile(
            new File([blob], meta.name, { type: meta.type }),
            id,
          ),
        );
      }
      const rewrite = (v: unknown): unknown => {
        if (Array.isArray(v)) return v.map(rewrite);
        if (v && typeof v === "object") {
          const x = v as StoredFile;
          if (files.has(x.id) && typeof x.size === "number")
            return { ...x, ...files.get(x.id) };
          return Object.fromEntries(
            Object.entries(v).map(([k, val]) => [k, rewrite(val)]),
          );
        }
        return v;
      };
      const state = {
        ...cloud,
        records: [
          ...cloud.records,
          ...(rewrite(added) as AcademyState["records"]),
        ],
        profiles,
      };
      const r = await responseJSON(
        await fetch("/api/cloud", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            state,
            revision: sync.current!.revision,
            operation: crypto.randomUUID(),
          }),
        }),
      );
      const verified: CloudData = await responseJSON(
        await fetch("/api/cloud", { cache: "no-store" }),
      );
      if (
        verified.revision !== r.revision ||
        reviewImport(state, verified.state).conflicts.length ||
        state.records.some(
          (x) => !verified.state.records.some((y) => y.id === x.id),
        ) ||
        canonical(state.profiles) !== canonical(verified.state.profiles)
      )
        throw new Error(
          "Import read-back differs. Originals remain safe; reload cloud before retrying.",
        );
      setImported(true);
      setReview(false);
      await reload();
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Import failed. Originals unchanged.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (!data)
    return (
      <main className="private-gate">
        <section className="private-gate-card">
          <h1>
            {error
              ? "Unable to load cloud work"
              : "Opening your private workspace…"}
          </h1>
          <p role="alert">{error}</p>
          <button className="btn outline" onClick={() => void reload()}>
            Retry cloud load
          </button>
          <a href="/account">Account settings</a>
        </section>
      </main>
    );
  const summary = local
    ? reviewImport(local, latest.current || data.state)
    : undefined;
  return (
    <>
      <div className="cloud-toolbar">
        <span>{data.account.email}</span>
        <strong role="status">
          {busy
            ? "Importing and verifying…"
            : status === "saved"
              ? "Saved to cloud"
              : status === "saving"
                ? "Saving to cloud…"
                : status === "conflict"
                  ? "Cloud conflict — changes not saved"
                  : "Save failed — changes not saved"}
        </strong>
        <a href="/account">Account & sign out</a>
        <button
          className="btn outline"
          onClick={() =>
            downloadText(
              "academy-cloud-backup.json",
              JSON.stringify(latest.current, null, 2),
              "application/json",
            )
          }
        >
          Export current work
        </button>
        {status === "failed" && (
          <button
            className="btn primary"
            onClick={() => void sync.current?.retry()}
          >
            Retry save
          </button>
        )}
        {status === "conflict" && (
          <button
            className="btn outline"
            onClick={() => {
              if (
                window.confirm(
                  "Export current work first. Reloading replaces unsaved changes in this tab. Continue?",
                )
              )
                void reload();
            }}
          >
            Reload cloud copy
          </button>
        )}
        {local && !imported && (
          <button
            className="btn outline"
            disabled={status !== "saved" || busy}
            onClick={() => setReview((x) => !x)}
          >
            Review local import
          </button>
        )}
      </div>
      {error && (
        <div className="import-review error" role="alert">
          {error}
        </div>
      )}
      {imported && (
        <p className="import-review" role="status">
          Import verified in cloud. Original browser records and files were
          retained.
        </p>
      )}
      {review && local && summary && (
        <section className="import-review">
          <h2>Review local import</h2>
          <p>
            Destination: {data.account.email}. Adult progress →{" "}
            {data.learners.find((l) => l.track === "adult")?.display_name};
            younger progress →{" "}
            {data.learners.find((l) => l.track === "young")?.display_name}.
            Shared Studio records belong to this adult-owned workspace. No other
            account receives access.
          </p>
          <p>
            {summary.additions.length} new records · {summary.duplicates.length}{" "}
            identical records skipped · {summary.conflicts.length} conflicting
            IDs (blocks import). Existing cloud progress must be empty or
            identical. All referenced files and history will be transferred and
            read back before success.
          </p>
          <ul>
            {summary.additions.map((r) => (
              <li key={r.id}>
                {r.kind}: {r.title} · {r.history.length} revisions
              </li>
            ))}
          </ul>
          <button
            className="btn outline"
            onClick={() =>
              downloadText(
                "academy-local-original-backup.json",
                JSON.stringify(local, null, 2),
                "application/json",
              )
            }
          >
            Export original local metadata
          </button>
          <button
            className="btn primary"
            disabled={busy || status !== "saved" || !!summary.conflicts.length}
            onClick={() => void importLocal()}
          >
            Import into this account & verify
          </button>
          <p className="caption">
            Original IndexedDB files stay in this browser. This metadata export
            is not a binary file archive. Nothing is deleted automatically.
          </p>
        </section>
      )}
      {data.shared.length > 0 && (
        <section className="import-review">
          <h2>Projects shared with this account (read only)</h2>
          <p>
            Membership is enforced in PostgreSQL. Editing another account’s
            project is not enabled in this adapter.
          </p>
          <button
            className="btn outline"
            onClick={() =>
              downloadText(
                "authorized-shared-records.json",
                JSON.stringify(data.shared, null, 2),
                "application/json",
              )
            }
          >
            Export authorized shared records
          </button>
        </section>
      )}
      <fieldset
        disabled={busy}
        style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}
      >
        <Academy
          key={`${data.account.id}-${epoch}`}
          cloud={{
            initialState: data.state,
            onChange: changed,
            names: Object.fromEntries(
              data.learners.map((l) => [l.track, l.display_name]),
            ),
          }}
        />
      </fieldset>
    </>
  );
}
