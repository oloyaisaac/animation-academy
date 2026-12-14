import Link from "next/link";
import { Film, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="private-gate">
      <section className="private-gate-card">
        <span className="private-gate-icon">
          <Film size={30} />
        </span>
        <span className="eyebrow">ANIMATION ACADEMY · 404</span>
        <h1>We can’t find this frame.</h1>
        <p>
          This page may have moved, or the address may be incomplete. Your saved
          work hasn’t changed.
        </p>
        <Link className="btn primary" href="/">
          <ArrowLeft size={16} /> Back to the academy
        </Link>
      </section>
    </main>
  );
}
