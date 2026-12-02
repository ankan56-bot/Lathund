import test from "node:test";
import assert from "node:assert/strict";
import { handMetrics } from "../../src/core/hand.js";
import { chooseOpening } from "../../src/modules/ostord/opening.js";

const hand = (C, D, H, S) => ({ C, D, H, S });

test("strict 1NT opening is 15-17 HP and balanced", () => {
  const fifteen = hand(["A", "K", "2"], ["Q", "3", "2"], ["J", "4", "3"], ["2", "3", "4", "5"]);
  const metrics = handMetrics(fifteen);
  assert.equal(metrics.hp, 15);
  assert.equal(metrics.balanced, true);
  assert.deepEqual(chooseOpening(metrics), {
    type: "BID", level: 1, strain: "NT", ruleId: "O14_OPEN_1NT"
  });
});

test("14 balanced HP does not open 1NT", () => {
  const fourteen = hand(["A", "K", "2"], ["Q", "3", "2"], ["J", "4", "3"], ["2", "3", "4", "5"]);
  // Remove the jack and replace it with a spot card to make 14 HP.
  fourteen.H = ["10", "4", "3"];
  const metrics = handMetrics(fourteen);
  assert.equal(metrics.hp, 14);
  assert.notEqual(chooseOpening(metrics).ruleId, "O14_OPEN_1NT");
});

test("balanced 18 HP is outside the strict 1NT range", () => {
  const eighteen = hand(["A", "K", "2"], ["A", "3", "2"], ["Q", "4", "3"], ["2", "3", "4", "5"]);
  const metrics = handMetrics(eighteen);
  assert.equal(metrics.hp, 18);
  assert.notEqual(chooseOpening(metrics).ruleId, "O14_OPEN_1NT");
});
