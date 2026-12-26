import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { initials, timeAgo, DEMO_NOW } from "../../src/lib/utils.ts";

describe("initials", () => {
  it("returns initials from the first two name parts", () => {
    assert.equal(initials("Priya Nair"), "PN");
  });

  it("normalizes repeated whitespace and ignores empty parts", () => {
    assert.equal(initials("  kartik   suresh katke  "), "KS");
  });

  it("returns an empty string for an empty name", () => {
    assert.equal(initials("   "), "");
  });
});

describe("timeAgo", () => {
  it("uses the fixed demo clock for stable output", () => {
    assert.equal(timeAgo(new Date(DEMO_NOW - 30_000)), "just now");
    assert.equal(timeAgo(new Date(DEMO_NOW - 5 * 60_000)), "5m ago");
    assert.equal(timeAgo(new Date(DEMO_NOW - 3 * 60 * 60_000)), "3h ago");
    assert.equal(timeAgo(new Date(DEMO_NOW - 2 * 24 * 60 * 60_000)), "2d ago");
  });
});
