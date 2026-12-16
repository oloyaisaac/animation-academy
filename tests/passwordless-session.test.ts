import { test } from "node:test";
import assert from "node:assert/strict";
import { createServerClient } from "@supabase/ssr";

// Real Supabase SDK, mocked auth transport. Not live Google/session acceptance.
test("MOCK PKCE OAuth creates verifier, exchanges code into HTTP-only session, restores and signs out", async () => {
  const jar = new Map<string, string>();
  const cookieOptions: Record<string, unknown>[] = [];
  const user = {
    id: "11111111-1111-4111-8111-111111111111",
    aud: "authenticated",
    role: "authenticated",
    email: "owner@example.invalid",
    app_metadata: { provider: "google" },
    user_metadata: {},
    created_at: new Date().toISOString(),
  };
  const encode = (v: unknown) =>
    Buffer.from(JSON.stringify(v)).toString("base64url");
  const token = `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: user.id, exp: Math.floor(Date.now() / 1000) + 3600, aud: "authenticated" })}.test-signature`;
  const calls: string[] = [];
  const transport: typeof fetch = async (input, init) => {
    const url = String(input);
    calls.push(url);
    if (url.includes("/token")) {
      const body = JSON.parse(String(init?.body));
      assert.equal(body.auth_code, "mock-code");
      assert.ok(body.code_verifier);
      return Response.json({
        access_token: token,
        refresh_token: "mock-refresh-token",
        expires_in: 3600,
        token_type: "bearer",
        user,
      });
    }
    if (url.includes("/user")) return Response.json(user);
    if (url.includes("/logout")) return new Response(null, { status: 204 });
    throw new Error("Unexpected mock request");
  };
  const client = () =>
    createServerClient(
      "https://mock-project.supabase.co",
      "test-publishable-not-a-secret",
      {
        cookieOptions: {
          httpOnly: true,
          secure: true,
          sameSite: "lax",
          path: "/",
        },
        cookies: {
          getAll: () => [...jar].map(([name, value]) => ({ name, value })),
          setAll: (items) => {
            for (const item of items) {
              cookieOptions.push(item.options);
              if (item.value) jar.set(item.name, item.value);
              else jar.delete(item.name);
            }
          },
        },
        global: { fetch: transport },
      },
    );
  const db = client();
  const auth = await db.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: "https://academy.example.invalid/auth/callback",
      skipBrowserRedirect: true,
      queryParams: { prompt: "select_account" },
    },
  });
  assert.equal(auth.error, null);
  const url = new URL(auth.data.url!);
  assert.equal(url.searchParams.get("provider"), "google");
  assert.equal(url.searchParams.get("code_challenge_method"), "s256");
  assert.ok(url.searchParams.get("code_challenge"));
  assert.ok([...jar.keys()].some((k) => k.includes("code-verifier")));
  const exchange = await db.auth.exchangeCodeForSession("mock-code");
  assert.equal(exchange.error, null);
  assert.equal(exchange.data.user?.id, user.id);
  const restored = client();
  assert.equal((await restored.auth.getUser()).data.user?.id, user.id);
  assert.ok(
    cookieOptions.every(
      (o) => o.httpOnly === true && o.secure === true && o.sameSite === "lax",
    ),
  );
  assert.equal((await restored.auth.signOut()).error, null);
  assert.equal((await client().auth.getSession()).data.session, null);
  assert.ok(calls.some((c) => c.includes("/logout")));
});

test("MOCK expired session refresh succeeds; invalid refresh never authenticates a user", async () => {
  const encode = (v: unknown) =>
    Buffer.from(JSON.stringify(v)).toString("base64url");
  const jwt = (exp: number) =>
    `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: "11111111-1111-4111-8111-111111111111", exp })}.${encode("mock-signature")}`;
  const jar = new Map<string, string>();
  let invalid = false,
    refreshes = 0;
  const user = {
    id: "11111111-1111-4111-8111-111111111111",
    aud: "authenticated",
    app_metadata: {},
    user_metadata: {},
    created_at: new Date().toISOString(),
  };
  const db = createServerClient(
    "https://mock-project.supabase.co",
    "test-public-key",
    {
      cookies: {
        getAll: () => [...jar].map(([name, value]) => ({ name, value })),
        setAll: (items) => {
          for (const i of items) {
            if (i.value) jar.set(i.name, i.value);
            else jar.delete(i.name);
          }
        },
      },
      global: {
        fetch: async (input, init) => {
          assert.match(String(input), /token\?grant_type=refresh_token/);
          assert.equal(
            JSON.parse(String(init?.body)).refresh_token,
            "mock-refresh",
          );
          refreshes++;
          return invalid
            ? Response.json(
                {
                  error: "invalid_grant",
                  msg: "Refresh Token Not Found",
                  code: "refresh_token_not_found",
                },
                { status: 400 },
              )
            : Response.json({
                access_token: jwt(Math.floor(Date.now() / 1000) + 3600),
                refresh_token: "mock-refresh",
                expires_in: 3600,
                token_type: "bearer",
                user,
              });
        },
      },
    },
  );
  const expired = jwt(Math.floor(Date.now() / 1000) - 60);
  const refreshed = await db.auth.setSession({
    access_token: expired,
    refresh_token: "mock-refresh",
  });
  assert.equal(refreshed.error, null);
  assert.equal(refreshed.data.user?.id, user.id);
  invalid = true;
  const result = await db.auth.setSession({
    access_token: expired,
    refresh_token: "mock-refresh",
  });
  assert.ok(result.error);
  assert.equal(result.data.user, null);
  assert.equal(refreshes, 2);
});

test("MOCK email link sends PKCE challenge and cannot create a replacement user", async () => {
  const jar = new Map<string, string>();
  let sent = false;
  const db = createServerClient(
    "https://mock-project.supabase.co",
    "test-public-key",
    {
      cookies: {
        getAll: () => [...jar].map(([name, value]) => ({ name, value })),
        setAll: (items) => {
          for (const i of items) jar.set(i.name, i.value);
        },
      },
      global: {
        fetch: async (input, init) => {
          assert.match(String(input), /\/otp\?/);
          const url = new URL(String(input));
          assert.equal(
            url.searchParams.get("redirect_to"),
            "https://academy.example.invalid/auth/callback",
          );
          const body = JSON.parse(String(init?.body));
          assert.equal(body.email, "owner@example.invalid");
          assert.equal(body.create_user, false);
          assert.ok(body.code_challenge);
          assert.equal(body.code_challenge_method, "s256");
          assert.equal("password" in body, false);
          sent = true;
          return Response.json({});
        },
      },
    },
  );
  const result = await db.auth.signInWithOtp({
    email: "owner@example.invalid",
    options: {
      shouldCreateUser: false,
      emailRedirectTo: "https://academy.example.invalid/auth/callback",
    },
  });
  assert.equal(result.error, null);
  assert.ok(sent);
  assert.ok([...jar.keys()].some((k) => k.includes("code-verifier")));
});
