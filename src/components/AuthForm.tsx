"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export type AuthMode = "login" | "register" | "recover" | "reset";
export default function AuthForm({ mode }: { mode: AuthMode }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("error");
    if (error) {
      setMessage(error.slice(0, 300));
      setFailed(true);
    }
  }, []);
  const titles = {
    login: "Welcome back to your creative space.",
    register: "Start your private creative journey.",
    recover: "Find your way back.",
    reset: "Choose a new password.",
  };
  return (
    <main className="private-gate">
      <section className="private-gate-card">
        <span className="eyebrow">ANIMATION ACADEMY · SECURE ACCOUNT</span>
        <h1>{titles[mode]}</h1>
        <p>
          {mode === "register"
            ? "An adult creates the account. Add a younger learner by nickname—no separate child email is needed."
            : mode === "recover"
              ? "We’ll send a recovery link if the account exists."
              : "Your learner work belongs to your authenticated account."}
        </p>
        <form
          className="account-form"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setMessage("");
            setFailed(false);
            const form = new FormData(e.currentTarget);
            try {
              const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  action: mode,
                  email: form.get("email"),
                  password: form.get("password"),
                }),
              });
              const data = await res.json();
              if (!res.ok)
                throw new Error(data.error || "Account request failed");
              setMessage(data.message);
              if (mode === "login" || mode === "reset")
                window.location.assign("/app");
            } catch (e) {
              setFailed(true);
              setMessage(
                e instanceof Error ? e.message : "Network error. Please retry.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {mode !== "reset" && (
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          )}
          {mode !== "recover" && (
            <label>
              {mode === "reset" ? "New password" : "Password"}
              <input
                name="password"
                type="password"
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                required
                minLength={mode === "login" ? 1 : 12}
                maxLength={128}
              />
            </label>
          )}
          {mode === "register" && (
            <label>
              <input type="checkbox" required /> I am the adult account owner
              and will supervise the younger learner.
            </label>
          )}
          <button className="btn primary" disabled={busy}>
            {busy
              ? "Please wait…"
              : {
                  login: "Log in",
                  register: "Create account",
                  recover: "Send recovery link",
                  reset: "Update password",
                }[mode]}
          </button>
          {message && (
            <p
              role={failed ? "alert" : "status"}
              className={failed ? "error" : "notice"}
            >
              {message}
            </p>
          )}
        </form>
        <nav className="auth-links">
          <Link href="/login">Log in</Link>
          <Link href="/register">Create account</Link>
          <Link href="/forgot-password">Forgot password?</Link>
        </nav>
        <p className="caption">
          Cloud activation is security-gated. Existing local records are never
          imported or deleted automatically.
        </p>
      </section>
    </main>
  );
}
