import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import Page from "../src/app/page";
test("public hosted entry renders local Academy without private cloud transport; private routes remain protected", () => {
  const page = Page();
  assert.ok(page);
  const source = readFileSync("src/app/page.tsx", "utf8");
  assert.match(source, /<Academy/);
  assert.doesNotMatch(source, /CloudAcademy|serverSupabase|load_academy_state/);
  assert.match(source, /not synced or backed up/);
  const proxy = readFileSync("src/proxy.ts", "utf8");
  assert.match(proxy, /getUser/);
  assert.match(proxy, /\/app\/:path/);
  assert.match(proxy, /\/account\/:path/);
});
test("passwordless auth retains owner identity, origin checks, PKCE callback and existing-account-only email recovery", () => {
  const route = readFileSync("src/app/api/auth/route.ts", "utf8");
  assert.match(route, /assertWrite\(request\)/);
  assert.match(route, /signInWithOAuth/);
  assert.match(route, /linkIdentity/);
  assert.match(route, /action === "linkGoogle"\) await authenticated/);
  assert.match(route, /shouldCreateUser: false/);
  assert.doesNotMatch(
    route,
    /signInWithPassword|signUp\(|resetPasswordForEmail|updateUser\(/,
  );
  const callback = readFileSync("src/app/auth/callback/route.ts", "utf8");
  assert.match(callback, /exchangeCodeForSession/);
  assert.doesNotMatch(callback, /searchParams.get\("next"\)/);
  const server = readFileSync("src/lib/cloud/server.ts", "utf8");
  assert.match(server, /httpOnly: true/);
  assert.match(server, /sameSite: "lax"/);
});
