"use client";
import { useState } from "react";
import Link from "next/link";
export default function AccountPanel({ email }: { email: string }) {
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
      setMessage(d.message);
      if (action === "logout") window.location.assign("/login");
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
              <input name="name" required maxLength={100} />
            </label>
            <button className="btn outline" disabled={busy}>
              Save {track} nickname
            </button>
          </form>
        ))}
        <p role="status">{message}</p>
        <nav className="auth-links">
          <Link href="/app">Return to Academy</Link>
          <Link href="/forgot-password">Reset password</Link>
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
