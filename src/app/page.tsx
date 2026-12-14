import Academy from "@/components/Academy";
import { LockKeyhole, ShieldCheck } from "lucide-react";

export default function Page() {
  // Vercel's Hobby protection does not cover every production alias.
  // Fail closed on ALL hosted builds until proper learner authentication exists.
  // Do not introduce a public bypass query parameter or client-side password.
  if (process.env.VERCEL === "1") {
    return (
      <main className="private-gate">
        <div className="private-gate-card">
          <span className="private-gate-icon">
            <LockKeyhole size={30} />
          </span>
          <span className="eyebrow">ANIMATION ACADEMY</span>
          <h1>
            A private space for
            <br />
            your creative journey.
          </h1>
          <p>
            Learner sign-in and secure cloud workspaces are still being
            configured. The hosted academy is locked until those safeguards are
            ready.
          </p>
          <div className="notice">
            <ShieldCheck size={20} />
            <span>
              No learner files or production work are available through this
              page.
            </span>
          </div>
          <p className="caption">
            The browser-local working release can be reviewed in the authorized
            Arena live preview. This page is not a completed academy deployment.
          </p>
        </div>
      </main>
    );
  }
  return <Academy />;
}
