import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ownedState, sameCloudContents, type CloudSnapshot } from "./snapshot";
export const READINESS_STEPS = [
  "Authenticated session",
  "Learner profiles",
  "Cloud save and independent read-back",
  "Private file upload and download",
  "Anonymous records blocked",
  "Private file public access blocked",
] as const;
export class ReadinessError extends Error {
  constructor(
    public step: string,
    message: string,
  ) {
    super(message);
  }
}
function rejectedHTTP(status: number) {
  return [400, 401, 403, 404].includes(status);
}
export async function verifyCloudReadiness(
  db: SupabaseClient,
  userId: string,
  accessToken: string,
  options: {
    url: string;
    key: string;
    fetcher?: typeof fetch;
    onStep?: (step: string) => void;
  },
) {
  let step: string = READINESS_STEPS[0];
  const passed: string[] = [];
  const done = () => {
    passed.push(step);
    options.onStep?.(step);
  };
  // Each request is bounded; a network outage must never be mistaken for denied access.
  const fetcher: typeof fetch = async (input, init) =>
    (options.fetcher || fetch)(input, {
      ...init,
      signal: init?.signal || AbortSignal.timeout(10000),
      cache: "no-store",
    });
  const independent = createClient(options.url, options.key, {
    global: {
      headers: { Authorization: `Bearer ${accessToken}` },
      fetch: fetcher,
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  const anonymous = createClient(options.url, options.key, {
    global: { fetch: fetcher },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  try {
    const identity = await independent.auth.getUser(accessToken);
    if (identity.error || identity.data.user?.id !== userId)
      throw new Error("Sign-in could not be validated. Sign in again.");
    done();
    step = READINESS_STEPS[1];
    const { error: init } = await db.rpc("bootstrap_academy");
    if (init) throw new Error(init.message);
    done();
    step = READINESS_STEPS[2];
    let saved = false;
    for (let attempt = 0; attempt < 2; attempt++) {
      const before = await db.rpc("load_academy_state");
      if (before.error || !before.data)
        throw new Error(
          before.error?.message || "Cloud data could not be loaded",
        );
      const snapshot = before.data as CloudSnapshot;
      const state = ownedState(snapshot, userId);
      const operation = crypto.randomUUID();
      // Re-save exactly the server snapshot. Never replace/import browser state or change learning work.
      const write = await db.rpc("save_academy_state", {
        expected_revision: snapshot.profile.sync_revision,
        operation_id: operation,
        payload: state,
      });
      if (write.error) {
        if (write.error.message.includes("CONFLICT") && attempt === 0) continue;
        throw new Error(write.error.message);
      }
      const after = await independent.rpc("load_academy_state");
      if (after.error || !after.data)
        throw new Error(after.error?.message || "Cloud read-back failed");
      const result = after.data as CloudSnapshot;
      // Another tab may save between the two requests; retry safely rather than blessing ambiguous evidence.
      if (result.profile.last_operation !== operation) {
        if (attempt === 0) continue;
        throw new Error(
          "Another tab is saving. Close it and retry the connection check.",
        );
      }
      if (
        result.profile.sync_revision !== write.data ||
        !sameCloudContents(state, ownedState(result, userId))
      )
        throw new Error(
          "Cloud read-back did not match. Your original records were retained.",
        );
      saved = true;
      break;
    }
    if (!saved)
      throw new Error("The account changed during verification. Please retry.");
    done();
    step = READINESS_STEPS[3];
    const path = `${userId}/.academy-connection-check-v1.txt`;
    const contents = "Animation Academy private connection check v1\n";
    const existing = await independent.storage
      .from("academy-private")
      .download(path);
    if (!existing.data) {
      const upload = await db.storage
        .from("academy-private")
        .upload(path, contents, { contentType: "text/plain", upsert: false });
      if (upload.error) {
        const retry = await independent.storage
          .from("academy-private")
          .download(path);
        if (!retry.data || (await retry.data.text()) !== contents)
          throw new Error("Private upload failed: " + upload.error.message);
      }
    }
    const file = await independent.storage
      .from("academy-private")
      .download(path);
    if (file.error || !file.data || (await file.data.text()) !== contents)
      throw new Error("Private file read-back failed.");
    done();
    step = READINESS_STEPS[4];
    const rows = await anonymous.from("profiles").select("id").eq("id", userId);
    if (rows.error) {
      if (![401, 403].includes(rows.status))
        throw new Error("Anonymous database denial could not be verified.");
    } else if (!Array.isArray(rows.data) || rows.data.length !== 0)
      throw new Error(
        "Private account records are readable anonymously. Access remains locked.",
      );
    done();
    step = READINESS_STEPS[5];
    const denied = await anonymous.storage
      .from("academy-private")
      .download(path);
    if (
      denied.data ||
      !denied.error ||
      !rejectedHTTP(Number((denied.error as { status?: number }).status))
    )
      throw new Error("Anonymous private-file denial could not be verified.");
    const publicURL = anonymous.storage
      .from("academy-private")
      .getPublicUrl(path).data.publicUrl;
    const publicRead = await fetcher(publicURL);
    if (!rejectedHTTP(publicRead.status))
      throw new Error("Private-file public URL denial could not be verified.");
    done();
    return { passed, checkedAt: new Date().toISOString() };
  } catch (e) {
    throw new ReadinessError(
      step,
      e instanceof Error ? e.message : "Cloud connection check failed",
    );
  }
}
