import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixturePath = path.join(process.cwd(), "tests/fixtures/mothand/defense_vs_weak_2h.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

test("weak 2♥ defense source catalog remains manual-review only", () => {
  assert.equal(fixture.status, "source_review_only");
  assert.equal(fixture.sequence_context, "Opponents open 2H");
  assert.ok(fixture.candidates.length >= 7);
  assert.ok(fixture.candidates.every(x => x.status === "manual_review"));
});

test("catalog preserves exact source candidates without suit rotation", () => {
  const bids = fixture.candidates.map(x => x.bid);
  for (const expected of ["X", "2S", "2NT", "3C", "3D", "3H", "3S"]) {
    assert.ok(bids.includes(expected), `missing source action ${expected}`);
  }
  assert.ok(fixture.guardrails.includes("No suit rotation"));
  assert.ok(fixture.guardrails.includes("Weak-opening definition unresolved"));
});

test("approximate source strength remains marked approximate", () => {
  const jump = fixture.candidates.find(x => x.bid === "3S");
  assert.equal(jump.strength.approximate, true);
  const nt = fixture.candidates.find(x => x.bid === "2NT");
  assert.equal(nt.strength.approximate_max, 18);
});
