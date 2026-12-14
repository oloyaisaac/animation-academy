import { redirect } from "next/navigation";
import { authenticated, cloudConfigured } from "@/lib/cloud/server";
import CloudAcademy from "@/components/CloudAcademy";
export const dynamic = "force-dynamic";
export default async function App() {
  if (!cloudConfigured())
    return (
      <main className="private-gate">
        <section className="private-gate-card">
          <h1>Cloud configuration pending</h1>
          <p>
            The private setup gate remains in place. Your local work is
            unchanged.
          </p>
        </section>
      </main>
    );
  try {
    await authenticated();
  } catch {
    redirect("/login");
  }
  // Release only after the live auth, RLS, media and hosted acceptance suite is green.
  if (process.env.CLOUD_AUTH_VERIFIED !== "true")
    return (
      <main className="private-gate">
        <section className="private-gate-card">
          <h1>Security verification in progress</h1>
          <p>
            Your session is authenticated, but cloud Academy activation is
            locked until live security checks pass.
          </p>
          <a className="btn outline" href="/account">
            Account settings & sign out
          </a>
        </section>
      </main>
    );
  return <CloudAcademy />;
}
