"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import {
  emptyVariants,
  validateVariantLedger,
  type VariantReview,
} from "@/lib/image-studies";
export default function VariantLedger({
  initial,
  master,
  onSave,
}: {
  initial?: VariantReview[];
  master?: string;
  onSave: (master: string, rows: VariantReview[]) => void;
}) {
  const [rows, setRows] = useDraftState(
    "variants:rows",
    initial ?? emptyVariants(),
  );
  const [reference, setReference] = useDraftState(
    "variants:reference",
    master ?? "",
  );
  const [message, setMessage] = useState("");
  function update(id: string, patch: Partial<VariantReview>) {
    setRows((previous) =>
      previous.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    );
    setMessage("Unsaved changes.");
  }
  return (
    <section
      className="content-card story-lab"
      aria-label="Twenty-variant identity review"
    >
      <h2>Twenty-variant identity review</h2>
      <p>
        Document household review of actual original outputs. References are
        text pointers to uploaded Studio files or numbered paper pages, not
        verified attachments. The app cannot visually verify identity or grant
        professional approval. Save before leaving; reload restores the last
        saved ledger for this learner.
      </p>
      <label className="form-label">
        Master reference and version
        <input
          value={reference}
          maxLength={500}
          onChange={(e) => {
            setReference(e.target.value);
            setMessage("Unsaved changes.");
          }}
        />
      </label>
      {rows.map((r) => (
        <details key={r.id}>
          <summary>
            {r.id}: {r.angle} / {r.action} · {r.decision}
          </summary>
          <label className="form-label">
            Output reference for {r.id}
            <input
              value={r.asset}
              maxLength={2000}
              onChange={(e) => update(r.id, { asset: e.target.value })}
            />
          </label>
          {(["identity", "proportions", "clothes", "face"] as const).map(
            (check) => (
              <label className="check-field" key={check}>
                <input
                  type="checkbox"
                  checked={r[check]}
                  onChange={(e) => update(r.id, { [check]: e.target.checked })}
                />
                {r.id} {check} matches master
              </label>
            ),
          )}
          <label className="form-label">
            Decision for {r.id}
            <select
              value={r.decision}
              onChange={(e) =>
                update(r.id, {
                  decision: e.target.value as VariantReview["decision"],
                })
              }
            >
              {["Unreviewed", "Revise", "Reject", "Approve"].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label className="form-label">
            Review reason for {r.id}
            <textarea
              value={r.reason}
              maxLength={5000}
              onChange={(e) => update(r.id, { reason: e.target.value })}
            />
          </label>
        </details>
      ))}
      <button
        className="btn outline"
        onClick={() => {
          try {
            const count = validateVariantLedger(reference, rows);
            onSave(reference, rows);
            setMessage(
              `Ledger save requested: ${count}/20 documented household approvals. Check save status; not independent certification.`,
            );
          } catch (e) {
            setMessage((e as Error).message);
          }
        }}
      >
        Save identity review ledger
      </button>
      <p role="status">{message}</p>
    </section>
  );
}
