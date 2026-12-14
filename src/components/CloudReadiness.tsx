"use client";
import { useCallback, useEffect, useRef, useState } from "react";
export default function CloudReadiness() {
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [step, setStep] = useState("");
  const started = useRef(false);
  const check = useCallback(async () => {
    setBusy(true);
    setError("");
    setStep("");
    try {
      const response = await fetch("/api/readiness", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
        signal: AbortSignal.timeout(65000),
      });
      const result = await response.json();
      if (response.status === 401) {
        window.location.replace("/login");
        return;
      }
      if (!response.ok || !result.ready) {
        setStep(result.step || "Cloud connection");
        throw new Error(result.error || "Connection check failed");
      }
      window.location.replace("/app");
    } catch (e) {
      setError(
        e instanceof Error && e.name === "TimeoutError"
          ? "The connection check timed out. Your work was not replaced. Please retry."
          : e instanceof Error
            ? e.message
            : "Connection check failed. Please retry.",
      );
      setBusy(false);
    }
  }, []);
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      void check();
    }
  }, [check]);
  return (
    <main className="private-gate">
      <section className="private-gate-card">
        <span className="eyebrow">YOUR PRIVATE CLOUD WORKSPACE</span>
        <h1>
          {busy
            ? "Checking your cloud connection…"
            : "Your workspace could not be opened"}
        </h1>
        {busy ? (
          <p role="status">
            Running real account-saving, read-back and private-file checks. The
            Academy opens automatically when they pass.
          </p>
        ) : (
          <>
            <p className="error" role="alert">
              <strong>{step}</strong>
              <br />
              {error}
            </p>
            <button className="btn primary" onClick={() => void check()}>
              Retry connection check
            </button>
          </>
        )}
        <p className="caption">
          Your learning and production content is not changed or imported. A
          tiny private diagnostic file is used to verify storage. No account
          password or SMTP changes are required.
        </p>
        <nav className="auth-links">
          <a href="/account">Account settings & sign out</a>
          <a href="/forgot-password">Password recovery</a>
        </nav>
      </section>
    </main>
  );
}
