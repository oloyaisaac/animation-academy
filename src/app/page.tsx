import Academy from "@/components/Academy";

/** Public authored course and device-local practice only; never loads private cloud state. */
export default function Page() {
  return (
    <>
      <aside className="notice" aria-label="Local learning mode">
        Learning without an account · Progress and files stay in this browser,
        not synced or backed up.{" "}
        <a href="/login">Continue with Google for private cloud work</a>
      </aside>
      <Academy />
    </>
  );
}
