import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDirectOvercalls } from "../../src/competitive/directOvercalls.js";

const hand = (C,D,H,S) => ({ C, D, H, S });

test("one-level natural overcall: 10-16 HP and 5+ cards", () => {
  const result = evaluateDirectOvercalls({
    openingSuit: "C",
    hand: hand(["A","K"], ["Q","J","9"], ["A","10","8","7","6","5","4"], ["2"])
  });
  assert.ok(result.candidates.some(c => c.action === "1♥" && c.ruleId === "COMP_OVERCALL_1LEVEL"));
});

test("natural 1NT requires explicit stopper input", () => {
  const balanced15 = hand(["A","3","2"], ["K","Q","J"], ["Q","3","2"], ["K","4","3","2"]);
  const missing = evaluateDirectOvercalls({ openingSuit: "C", hand: balanced15 });
  assert.ok(missing.candidates.some(c => c.action === "1NT" && c.status === "manual_review"));
  const withStopper = evaluateDirectOvercalls({ openingSuit: "C", hand: balanced15, stoppers: { C: true } });
  assert.ok(withStopper.candidates.some(c => c.action === "1NT" && c.status === "candidate"));
});

test("distributional takeout double requires 12+ and 3+ in all unbid suits, opener suit <=2", () => {
  const qualifies = hand(["2","3"], ["A","Q","9","3"], ["K","J","8"], ["A","Q","7","3"]);
  const result = evaluateDirectOvercalls({ openingSuit: "C", hand: qualifies });
  assert.ok(result.candidates.some(c => c.action === "X" && c.ruleId === "COMP_TAKEOUT_DOUBLE_STANDARD"));
});

test("strong balanced 17-point takeout double is kept manual due source ambiguity", () => {
  const balanced17 = hand(["A","K","Q","4"], ["A","J","4","3"], ["K","4","3"], ["5","2"]);
  const result = evaluateDirectOvercalls({ openingSuit: "H", hand: balanced17 });
  assert.ok(result.candidates.some(c => c.action === "X" && c.ruleId === "COMP_TAKEOUT_DOUBLE_STRONG" && c.status === "manual_review"));
});

test("2 clubs over 1 diamond is classified non-jump, not jump", () => {
  const sixClubs = hand(["A","K","Q","J","9","8"], ["2","3"], ["4","5"], ["6","7","8"]);
  const result = evaluateDirectOvercalls({ openingSuit: "D", hand: sixClubs });
  assert.ok(result.candidates.some(c => c.action === "2♣" && c.ruleId === "COMP_OVERCALL_2LEVEL_NONJUMP"));
  assert.ok(!result.candidates.some(c => c.action === "3♣" && c.ruleId === "COMP_JUMP_OVERCALL"));
});

test("pass is always included and no final action is selected", () => {
  const result = evaluateDirectOvercalls({ openingSuit: "S", hand: hand(["2","3","4"], ["5","6","7"], ["8","9","10"], ["J","Q","K","A"]) });
  assert.ok(result.candidates.some(c => c.action === "Pass"));
  assert.equal(result.selectedAction, undefined);
});

test("rejects an incomplete hand", () => {
  assert.throws(() => evaluateDirectOvercalls({ openingSuit: "C", hand: hand(["A"], ["K"], ["Q"], ["J"]) }), /13 cards/);
});

test("two-suited 2NT is detected but stays manual", () => {
  const fiveFive = hand(["2","3"], ["A","K","Q","J","9"], ["A","K","Q","J","9"], ["4"]);
  const result = evaluateDirectOvercalls({ openingSuit: "C", hand: fiveFive });
  assert.ok(result.candidates.some(c => c.action === "2NT" && c.ruleId === "COMP_UNUSUAL_2NT_5_5" && c.status === "manual_review"));
});
