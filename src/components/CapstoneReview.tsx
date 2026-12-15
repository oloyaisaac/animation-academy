"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import type { RecordData } from "@/lib/studio";
import {
  capstoneGates,
  emptyCapstoneReview,
  validateCapstoneReview,
  type CapstoneGateReview,
} from "@/lib/capstone-review";
export default function CapstoneReview({
  initial,
  records,
  learner,
  onSave,
}: {
  initial?: CapstoneGateReview[];
  records: RecordData[];
  learner: string;
  onSave: (rows: CapstoneGateReview[]) => void;
}) {
  const [rows, setRows] = useDraftState(
    "capstone:rows",
    initial ?? emptyCapstoneReview(),
  );
  const [message, setMessage] = useState("");
  const evidence = records.filter(
    (r) => (r.owner === learner || r.owner === "shared") && !r.capstoneReview,
  );
  function update(id: string, patch: Partial<CapstoneGateReview>) {
    setRows((previous) =>
      previous.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    );
    setMessage("Unsaved changes.");
  }
  return (
    <section
      className="content-card story-lab"
      aria-label="Short and feature evidence gates"
    >
      <h2>Short and feature evidence gates</h2>
      <p>
        Separate evidence indexes, not automatic artifact validation or
        professional certification. Link a saved Studio/workspace record and
        inspect its actual files. A record title does not prove its contents
        meet a gate. Household review requires a specific observation; changing
        the evidence version requires review again. Save before leaving.
      </p>
      {capstoneGates.map((g, i) => {
        const r = rows[i];
        const current = records.find((e) => e.id === r.recordId);
        return (
          <details key={g.id}>
            <summary>
              {g.path}: {g.title} · {r.decision}
            </summary>
            <label className="form-label">
              Evidence for {g.id}
              <select
                value={r.recordId}
                onChange={(e) => {
                  const selected = evidence.find(
                    (r) => r.id === e.target.value,
                  );
                  update(g.id, {
                    recordId: selected?.id ?? "",
                    version: selected?.version ?? 0,
                    decision: "Open",
                  });
                }}
              >
                <option value="">No evidence selected</option>
                {evidence.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.title} · v{e.version} · {e.status}
                  </option>
                ))}
              </select>
            </label>
            {r.recordId && (
              <p>
                Linked review version {r.version}.{" "}
                {current?.version !== r.version
                  ? "Evidence changed or is unavailable; select current evidence and review again."
                  : "Current record version matches. Contents still need human inspection."}
              </p>
            )}
            <label className="form-label">
              Decision for {g.id}
              <select
                value={r.decision}
                onChange={(e) =>
                  update(g.id, {
                    decision: e.target.value as CapstoneGateReview["decision"],
                  })
                }
              >
                {["Open", "Needs revision", "Household reviewed"].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
            <label className="form-label">
              Observation for {g.id}
              <textarea
                value={r.note}
                maxLength={5000}
                onChange={(e) => update(g.id, { note: e.target.value })}
              />
            </label>
          </details>
        );
      })}
      <button
        className="btn outline"
        onClick={() => {
          try {
            const result = validateCapstoneReview(rows, records, learner);
            onSave(rows);
            setMessage(
              `Save requested. Short: ${result.short}/6; Feature: ${result.feature}/5 household-reviewed gates. This is not certification, release approval or proof of a completed feature.`,
            );
          } catch (e) {
            setMessage((e as Error).message);
          }
        }}
      >
        Save separate pathway review
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
