"use client";
import { useDraftState } from "./FormDrafts";
import { useState } from "react";
import {
  emptyDeliveryReview,
  validateDeliveryReview,
  type DeliveryReview,
  type DeliveryFile,
} from "@/lib/delivery-review";
export default function DeliveryWorkbench({
  initial,
  onSave,
}: {
  initial?: DeliveryReview;
  onSave: (review: DeliveryReview) => void;
}) {
  const [review, setReview] = useDraftState(
    "delivery:review",
    initial ?? emptyDeliveryReview(),
  );
  const [message, setMessage] = useState("");
  const update = (index: number, patch: Partial<DeliveryFile>) => {
    setReview((r) => ({
      ...r,
      files: r.files.map((f, i) => (i === index ? { ...f, ...patch } : f)),
    }));
    setMessage("Unsaved changes.");
  };
  return (
    <section
      className="content-card story-lab"
      aria-label="Two-format delivery review"
    >
      <h2>Two-format delivery review</h2>
      <p>
        Enter properties measured from actual exported files. Default dimensions
        are planning suggestions, not inspected metadata. This form saves a
        Studio Episode assembly Draft; it does not render, inspect uploads,
        clear rights or approve release. Leave QA unchecked if not performed.
      </p>
      {review.files.map((f, i) => (
        <fieldset key={f.orientation}>
          <legend>{f.orientation} export</legend>
          <label className="form-label">
            {f.orientation} output reference
            <input
              value={f.reference}
              maxLength={2000}
              onChange={(e) => update(i, { reference: e.target.value })}
            />
          </label>
          {(["width", "height", "fps", "seconds"] as const).map((key) => (
            <label className="form-label" key={key}>
              {f.orientation} {key}
              <input
                type="number"
                value={f[key]}
                min={key === "seconds" ? 0 : 1}
                step={key === "fps" || key === "seconds" ? "any" : 1}
                onChange={(e) => update(i, { [key]: Number(e.target.value) })}
              />
            </label>
          ))}
          <label className="form-label">
            {f.orientation} codec, audio and QA observations
            <textarea
              value={f.notes}
              maxLength={5000}
              onChange={(e) => update(i, { notes: e.target.value })}
            />
          </label>
        </fieldset>
      ))}
      {(["captions", "playback", "rights"] as const).map((key) => (
        <label className="check-field" key={key}>
          <input
            type="checkbox"
            checked={review[key]}
            onChange={(e) => {
              setReview((r) => ({ ...r, [key]: e.target.checked }));
              setMessage("Unsaved changes.");
            }}
          />
          {key === "captions"
            ? "Both caption versions reviewed"
            : key === "playback"
              ? "Both full exported files played and checked"
              : "Adult rights/privacy review performed"}
        </label>
      ))}
      <label className="form-label">
        Source/archive manifest and version notes
        <textarea
          rows={4}
          value={review.sourceManifest}
          maxLength={10000}
          onChange={(e) => {
            setReview((r) => ({ ...r, sourceManifest: e.target.value }));
            setMessage("Unsaved changes.");
          }}
        />
      </label>
      <button
        className="btn outline"
        onClick={() => {
          try {
            const warnings = validateDeliveryReview(review);
            onSave(review);
            setMessage(
              `Draft save requested. ${warnings.length ? warnings.join(" ") : "All entered declarations present; human release review still required."} This is not approval.`,
            );
          } catch (e) {
            setMessage((e as Error).message);
          }
        }}
      >
        Save delivery review draft
      </button>
      <p role="status">{message}</p>
      <details>
        <summary>Editor access and hardware research · 2026-12-14</summary>
        <p>
          <a
            href="https://docs.kdenlive.org/en/getting_started/installation.html"
            target="_blank"
            rel="noreferrer"
          >
            Kdenlive official installation guide
          </a>{" "}
          retrieved; requirements section read:64-bit Windows10(1809+) or Linux
          listed; minimum RAM4GB SD,8GB HD,16GB4K and CPU guidance1/4/8 cores by
          workflow. Page contains differing macOS statements in overview/detail;
          verify the exact current package/OS. Use a security-supported OS, not
          an old OS simply because listed. Proxy/preview reduction can help, not
          guarantee performance. Local hardware was not tested.
        </p>
        <p>
          <a
            href="https://www.blackmagicdesign.com/products/davinciresolve"
            target="_blank"
            rel="noreferrer"
          >
            Blackmagic Design DaVinci Resolve
          </a>{" "}
          public overview retrieved: free download and separate Studio edition
          advertised at US$295; local tax/region price and installer eligibility
          not verified. Official support/readme route returned a support listing
          rather than extractable current hardware minimums. Resolve hardware/OS
          requirements therefore remain UNVERIFIED here: adult must check the
          chosen installer’s release notes, terms and machine before use. No
          purchase or Resolve install required; existing verified Kdenlive
          quickstart remains in Resources. Public-page access is not proof of
          successful installation or regional downloads.
        </p>
      </details>
    </section>
  );
}
