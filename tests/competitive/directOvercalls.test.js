import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDirectOvercalls } from "../../src/competitive/directOvercalls.js";

const hand = (C,D,H,S) => ({ C, D, H, S });

test("one-level natural overcall: 10-16 HP and 5+ cards", () => {
  const result = evaluateDirectOvercalls({
    openingSuit: "C",
    hand: hand(["A","K"], ["Q","J","9"], ["A","10","8","7","6"], ["2"])
  });
  assert.ok(result.candidates.some(c => c.action === "1♥" && c.ruleId === "COMP_OVERCALL_1LEVEL"));
});

test("natural 1NT requires explicit stopper input", () => {
  const balanced15 = hand(["A","Q","3"], ["K","J","4"], ["Q","3"], ["K","4","2"]);
  const missing = evaluateDirectOvercalls({ openingSuit: "C", hand: balanced15 });
  assert.ok(missing.candidates.some(c => c.action === "1NT" && c.status === "manual_review"));
  const withStopper = evaluateDirectOvercalls({ openingSuit: "C", hand: balanced15, stoppers: { C: true } });
  assert.ok(withStopper.candidates.some(c => c.action === "1NT" && c.status === "candidate"));
});

test("distributional takeout double requires 12+ and 3+ in all unbid suits, opener suit <=2", () => {
  const qualifies = hand(["2"], ["A","Q","9"], ["K","J","8"], ["A","Q","7"]);
  const result = evaluateDirectOvercalls({ openingSuit: "C", hand: qualifies });
  assert.ok(result.candidates.some(c => c.action === "X" && c.ruleId === "COMP_TAKEOUT_DOUBLE_STANDARD"));
});

test("strong balanced 17-point takeout double is kept manual due source ambiguity", () => {
  const balanced17 = hand(["A","K","3"], ["A","Q","4"], ["K","J","3"], ["Q","4","2"]);
  const result = evaluateDirectOvercalls({ openingSuit: "H", hand: balanced17 });
  assert.ok(result.candidates.some(c => c.action === "X" && c.ruleId === "COMP_TAKEOUT_DOUBLE_STRONG" && c.status === "manual_review"));
});

test("pass is always included and no final action is selected", () => {
  const result = evaluateDirectOvercalls({ openingSuit: "S", hand: hand(["2"], ["3"], ["4"], ["5"]) });
  assert.ok(result.candidates.some(c => c.action === "Pass"));
  assert.equal(result.selectedAction, undefined);
});
