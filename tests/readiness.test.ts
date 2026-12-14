import { test } from "node:test";
import assert from "node:assert/strict";
import {
  issueReadiness,
  validReadiness,
  READINESS_TTL,
} from "../src/lib/cloud/readiness-receipt";
import {
  verifyCloudReadiness,
  READINESS_STEPS,
  ReadinessError,
} from "../src/lib/cloud/readiness";
import { ownedState } from "../src/lib/cloud/snapshot";
import type { SupabaseClient } from "@supabase/supabase-js";
const user = "11111111-1111-4111-8111-111111111111";
const progress = () => ({
  completed: [],
  minutes: 0,
  answers: {},
  reflections: {},
  dates: [],
});
const snapshot = () => ({
  profile: {
    id: user,
    display_name: "Owner",
    sync_revision: 0,
    last_operation: null as string | null,
  },
  learners: ["adult", "young"].map((track) => ({
    id: track,
    guardian_id: user,
    track,
    display_name: track,
    progress: progress(),
  })),
  projects: [],
  records: [],
});
test("receipt binds account/session/version, expires and rejects tampering", () => {
  const now = 1800000000000;
  const receipt = issueReadiness(user, "private-session", now);
  assert.equal(validReadiness(receipt, user, "private-session", now), true);
  for (const [id, session] of [
    ["other", "private-session"],
    [user, "rotated-session"],
  ])
    assert.equal(validReadiness(receipt, id, session, now), false);
  assert.equal(
    validReadiness(
      receipt,
      user,
      "private-session",
      now + READINESS_TTL * 1000,
    ),
    false,
  );
  assert.equal(
    validReadiness(receipt + "0", user, "private-session", now),
    false,
  );
  assert.equal(
    validReadiness(receipt.replace("v1", "v2"), user, "private-session", now),
    false,
  );
});
test("snapshot refuses another account or learner", () => {
  const s = snapshot();
  assert.equal(ownedState(s, user).records.length, 0);
  assert.throws(() => ownedState(s, "other"));
  s.learners[0].guardian_id = "other";
  assert.throws(() => ownedState(s, user));
});
async function run(mode = "ok") {
  const s = snapshot();
  let uploaded = false;
  let saves = 0;
  const original = JSON.stringify(s.learners);
  const body = "Animation Academy private connection check v1\n";
  const db = {
    rpc: async (
      name: string,
      args?: { operation_id: string; payload: unknown },
    ) => {
      if (name === "bootstrap_academy") return { error: null };
      if (name === "load_academy_state") return { data: structuredClone(s) };
      saves++;
      if (mode === "save-failure")
        return { error: { message: "Storage unavailable" } };
      assert.deepEqual(args?.payload, ownedState(s, user));
      s.profile.sync_revision++;
      s.profile.last_operation = args!.operation_id;
      return { data: s.profile.sync_revision };
    },
    storage: {
      from: () => ({
        upload: async () => {
          uploaded = true;
          return { error: null };
        },
      }),
    },
  } as unknown as SupabaseClient;
  const fetcher: typeof fetch = async (input, init) => {
    const url = String(input);
    const auth = new Headers(init?.headers).get("authorization");
    const signed = auth === "Bearer validated-access";
    const json = (value: unknown, status = 200) =>
      new Response(JSON.stringify(value), {
        status,
        headers: { "Content-Type": "application/json" },
      });
    if (url.includes("/auth/v1/user"))
      return json({ id: mode === "wrong-user" ? "other" : user });
    if (url.includes("/rpc/load_academy_state")) {
      const copy = structuredClone(s);
      if (mode === "read-mismatch") copy.learners[0].progress.minutes = 99;
      return json(copy);
    }
    if (url.includes("/rest/v1/profiles"))
      return json(mode === "public-record" ? [{ id: user }] : []);
    if (url.includes("/storage/v1/object/public/"))
      return new Response("", { status: mode === "public-file" ? 200 : 400 });
    if (url.includes("/storage/v1/object/")) {
      if (mode === "network-failure" && !signed)
        throw new Error("Network unreachable");
      return signed && uploaded
        ? new Response(body)
        : json({ message: "not found" }, 400);
    }
    throw new Error("Unexpected URL " + url);
  };
  const result = await verifyCloudReadiness(db, user, "validated-access", {
    url: "https://example.supabase.co",
    key: "anonymous-key",
    fetcher,
  });
  assert.equal(JSON.stringify(s.learners), original);
  assert.equal(saves, 1);
  return result;
}
test("readiness performs real protocol checks and preserves learning content", async () => {
  assert.deepEqual((await run()).passed, [...READINESS_STEPS]);
});
for (const mode of [
  "save-failure",
  "read-mismatch",
  "public-record",
  "public-file",
  "network-failure",
  "wrong-user",
])
  test(`readiness fails closed on ${mode}`, async () => {
    await assert.rejects(run(mode), ReadinessError);
  });
