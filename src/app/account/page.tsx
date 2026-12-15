import { redirect } from "next/navigation";
import { authenticated, cloudConfigured } from "@/lib/cloud/server";
import AccountPanel from "@/components/AccountPanel";
export const dynamic = "force-dynamic";
export default async function Account() {
  if (!cloudConfigured())
    return (
      <main className="private-gate">
        <section className="private-gate-card">
          <h1>Cloud configuration pending</h1>
          <p>
            No account data was changed. The private setup gate remains in
            place.
          </p>
        </section>
      </main>
    );
  let email = "";
  let accountId = "";
  try {
    const { user } = await authenticated();
    email = user.email || "";
    accountId = user.id;
  } catch {
    redirect("/login");
  }
  return <AccountPanel email={email} accountId={accountId} />;
}
