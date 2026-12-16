"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export type AuthMode = "login" | "register" | "recover" | "reset";
export default function AuthForm({ mode: _mode }: { mode: AuthMode }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("error")) {
      setMessage(
        "Sign-in was cancelled, expired or unavailable. Please try again in this browser.",
      );
      setFailed(true);
    }
  }, []);
  async function signIn(action: "google" | "magiclink", email?: string) {
    setBusy(true);
    setMessage("");
    setFailed(false);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, email }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Sign-in unavailable. Please retry.");
      if (action === "google") {
        if (!data.url) throw new Error("Google sign-in is not configured yet.");
        window.location.assign(data.url);
      } else setMessage(data.message);
    } catch (e) {
      setFailed(true);
      setMessage(
        e instanceof Error
          ? e.message
          : "Connection unavailable. Please retry.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="private-gate">
      <section className="private-gate-card">
        <span className="eyebrow">ANIMATION ACADEMY</span>
        <h1>Your creative space.</h1>
        <p>
          Learn without an account. Sign in as the adult owner to sync progress
          across devices and access private projects and files.
        </p>
        <button
          className="btn primary"
          disabled={busy}
          onClick={() => void signIn("google")}
        >
          {busy ? "Please wait…" : "Continue with Google"}
        </button>
        {message && <p role={failed ? "alert" : "status"}>{message}</p>}
        <nav className="auth-links">
          <Link href="/">Continue learning without signing in</Link>
        </nav>
        <details>
          <summary>Already have an account?</summary>
          <p>
            Use the same verified Google email as your existing account. If
            unsure, use an email sign-in link first, then connect Google in
            Account settings. Never create a replacement account to recover
            missing work.
          </p>
          <form
            className="account-form"
            onSubmit={(e) => {
              e.preventDefault();
              void signIn(
                "magiclink",
                String(new FormData(e.currentTarget).get("email")),
              );
            }}
          >
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <button className="btn outline" disabled={busy}>
              Email me a sign-in link
            </button>
          </form>
        </details>
        <p className="caption">
          No Animation Academy password needed. Browser-local work stays on this
          device and is never imported into an account automatically. Younger
          learners use the adult-managed account.
        </p>
      </section>
    </main>
  );
}
