import { redirect } from "next/navigation";
import { authenticated, cloudConfigured } from "@/lib/cloud/server";
import CloudAcademy from "@/components/CloudAcademy";
import CloudReadiness from "@/components/CloudReadiness";
import { cookies } from "next/headers";
import {
  READINESS_COOKIE,
  validReadiness,
} from "@/lib/cloud/readiness-receipt";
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
  let identity;
  try {
    identity = await authenticated();
  } catch {
    redirect("/login");
  }
  const { db, user } = identity;
  const {
    data: { session },
  } = await db.auth.getSession();
  const receipt = (await cookies()).get(READINESS_COOKIE)?.value;
  if (
    !session?.refresh_token ||
    !validReadiness(receipt, user.id, session.refresh_token)
  )
    return <CloudReadiness />;
  return <CloudAcademy />;
}
