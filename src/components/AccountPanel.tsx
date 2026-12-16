"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function AccountPanel({
  email,
  accountId,
}: {
  email: string;
  accountId: string;
}) {
  const empty = { profile: "", adult: "", young: "" };
  const [draft, setDraft] = useState(empty);
  const [loaded, setLoaded] = useState(false);
  const [draftError, setDraftError] = useState("");
  const key = `academy-account-drafts:${accountId}`;
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const v = JSON.parse(raw);
        if (
          !v ||
          !["profile", "adult", "young"].every(
            (k) => typeof v[k] === "string" && v[k].length <= 100,
          )
        )
          throw Error();
        setDraft(v);
      }
    } catch {
      setDraftError(
        "Account nickname drafts could not be restored. No saved account settings were changed.",
      );
    }
    setLoaded(true);
  }, [key]);
  useEffect(() => {
    if (loaded)
      try {
        sessionStorage.setItem(key, JSON.stringify(draft));
      } catch {
        setDraftError(
          "Account draft storage is unavailable. Keep this page open until you submit your nickname changes.",
        );
      }
  }, [draft, loaded, key]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function action(action: string, displayName?: string, track?: string) {
    setBusy(true);
    try {
      const r = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, displayName, track }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      if (action === "linkGoogle" && d.url) {
        window.location.assign(d.url);
        return;
      }
      setMessage(d.message);
      if (action === "profile" || action === "learner")
        setDraft((v) => ({ ...v, [track || "profile"]: "" }));
      if (action === "logout") {
        try {
          sessionStorage.removeItem(key);
        } catch {
          /* Still complete sign-out if browser storage is blocked. */
        }
        window.location.assign("/login");
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Network error");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="private-gate">
      <section className="private-gate-card">
        <span className="eyebrow">YOUR ACCOUNT</span>
        <h1>Account settings</h1>
        <p>Signed in as {email}</p>
        <p>
          Unsubmitted nickname edits are restored only in this signed-in
          account’s current browser tab. They are not applied to account
          settings or synced across devices until you press Save. Passwords and
          consent are never draft-saved.
        </p>
        {draftError && <p role="alert">{draftError}</p>}
        <form
          className="account-form"
          onSubmit={(e) => {
            e.preventDefault();
            void action(
              "profile",
              String(new FormData(e.currentTarget).get("name")),
            );
          }}
        >
          <label>
            Account nickname
            <input
              name="name"
              value={draft.profile}
              onChange={(e) =>
                setDraft((v) => ({ ...v, profile: e.target.value }))
              }
              maxLength={100}
              required
              autoComplete="nickname"
            />
          </label>
          <button className="btn primary" disabled={busy}>
            Save nickname
          </button>
        </form>
        <h2>Learner nicknames</h2>
        <p>
          Both learners belong to this adult account. No younger learner email
          is collected.
        </p>
        {["adult", "young"].map((track) => (
          <form
            key={track}
            className="account-form"
            onSubmit={(e) => {
              e.preventDefault();
              void action(
                "learner",
                String(new FormData(e.currentTarget).get("name")),
                track,
              );
            }}
          >
            <label>
              {track === "adult"
                ? "Adult nickname"
                : "Younger learner nickname"}
              <input
                name="name"
                required
                maxLength={100}
                value={draft[track as "adult" | "young"]}
                onChange={(e) =>
                  setDraft((v) => ({ ...v, [track]: e.target.value }))
                }
              />
            </label>
            <button className="btn outline" disabled={busy}>
              Save {track} nickname
            </button>
          </form>
        ))}
        <p role="status">{message}</p>
        <nav className="auth-links">
          <Link href="/app">Return to Academy</Link>
          <button
            className="btn outline"
            disabled={busy}
            onClick={() => void action("linkGoogle")}
          >
            Connect Google to this account
          </button>
          <button
            className="btn outline"
            disabled={busy}
            onClick={() => void action("logout")}
          >
            Sign out
          </button>
        </nav>
      </section>
    </main>
  );
}
