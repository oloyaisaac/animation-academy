import { test } from "node:test";
import assert from "node:assert/strict";
import Page from "../src/app/page";
test("hosted builds fail closed until learner authentication is implemented", () => {
  const previous = process.env.VERCEL;
  try {
    process.env.VERCEL = "1";
    const page = Page();
    assert.equal(page.type, "main");
    const rendered = JSON.stringify(page.props);
    assert.match(rendered, /Learner sign-in and secure cloud workspaces/);
    assert.doesNotMatch(rendered, /Start your first lesson/);
    delete process.env.VERCEL;
    assert.equal(typeof Page().type, "function");
  } finally {
    if (previous === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = previous;
  }
});
