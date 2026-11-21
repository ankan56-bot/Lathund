import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture = JSON.parse(fs.readFileSync(path.join(process.cwd(), "tests/fixtures/mothand/responsive_double_1d_x_2d.json"), "utf8"));

test("responsive double catalog is exact-context and manual-only", () => {
  assert.deepEqual(fixture.sequence_context, ["1D", "X", "2D", "?"]);
  assert.equal(fixture.status, "source_review_only");
  assert.ok(fixture.candidates.every(c => c.status === "manual_review"));
});

test("responsive-double source candidates and caveats are retained", () => {
  const bids = fixture.candidates.map(c => c.bid);
  for (const b of ["Pass", "X", "2H", "2S", "3C", "3H", "3S", "4H", "4S"]) assert.ok(bids.includes(b));
  assert.ok(fixture.guardrails.includes("Pass threshold unspecified"));
  assert.ok(fixture.guardrails.includes("STP bands overlap at 11"));
  assert.ok(fixture.guardrails.includes("No automatic double semantics"));
});
