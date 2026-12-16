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
  async function signIn(email: string) {
    setBusy(true);
    setMessage("");
    setFailed(false);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "magiclink", email }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Sign-in unavailable. Please retry.");
      setMessage(data.message);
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
        <p>
          Enter the email for your existing account. We’ll send a secure sign-in
          link. Open it in this same browser.
        </p>
        <form
          className="account-form"
          onSubmit={(e) => {
            e.preventDefault();
            void signIn(String(new FormData(e.currentTarget).get("email")));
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
          <button className="btn primary" disabled={busy}>
            {busy ? "Please wait…" : "Email me a sign-in link"}
          </button>
        </form>
        {message && <p role={failed ? "alert" : "status"}>{message}</p>}
        <nav className="auth-links">
          <Link href="/">Continue learning without signing in</Link>
        </nav>
        <p className="caption">
          No Animation Academy password needed. Browser-local work stays on this
          device and is never imported into an account automatically. Younger
          learners use the adult-managed account.
        </p>
      </section>
    </main>
  );
}
