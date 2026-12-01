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

test("one-level overcall has strict 10-16 HP and 5-card boundaries",()=>{
 const ten=hand(["2","3"],["J","3","4"],["A","K","Q","3","4"],["5","6","7"]);
 const r=evaluateDirectOvercalls({openingSuit:"C",hand:ten});
 assert.ok(r.candidates.some(c=>c.action==="1♥"));
 const nine=hand(["2","3"],["10","3","4"],["A","K","Q","3","4"],["6","7","8"]);
 const r2=evaluateDirectOvercalls({openingSuit:"C",hand:nine});
 assert.ok(!r2.candidates.some(c=>c.action==="1♥"));
 const seventeen=hand(["A","K","3"],["2","3","4"],["A","K","Q","J","10"],["5","6"]);
 const r17=evaluateDirectOvercalls({openingSuit:"C",hand:seventeen});
 assert.ok(!r17.candidates.some(c=>c.action==="1♥"));
 const short=hand(["A","3","4"],["K","3","4"],["Q","3","4"],["J","3","4","5"]);
 const r3=evaluateDirectOvercalls({openingSuit:"C",hand:short});
 assert.ok(!r3.candidates.some(c=>c.action==="1♥"));
});
test("jump overcall requires 6+ cards and 6-10 HP",()=>{
 const sixHearts=hand(["2","3"],["4","5"],["A","Q","3","4","5","6"],["7","8","9"]);
 const r=evaluateDirectOvercalls({openingSuit:"D",hand:sixHearts});
 assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.ruleId==="COMP_JUMP_OVERCALL"));
 const fiveHearts=hand(["2","3","4"],["5","6"],["A","Q","3","4","5"],["7","8","9"]);
 const r2=evaluateDirectOvercalls({openingSuit:"D",hand:fiveHearts});
 assert.ok(!r2.candidates.some(c=>c.action==="2♥"&&c.ruleId==="COMP_JUMP_OVERCALL"));
});
test("natural 1NT overcall boundaries require balanced 15-17 and stopper",()=>{
 const balanced15=hand(["A","K","3","4"],["Q","J","3"],["Q","3","4"],["K","3","4"]);
 const yes=evaluateDirectOvercalls({openingSuit:"C",hand:balanced15,stoppers:{C:true}});
 assert.ok(yes.candidates.some(c=>c.action==="1NT"));
 const balanced14=hand(["A","K","3","4"],["Q","3","4"],["Q","3","4"],["K","3","4"]);
 const low=evaluateDirectOvercalls({openingSuit:"C",hand:balanced14,stoppers:{C:true}});
 assert.ok(!low.candidates.some(c=>c.action==="1NT"));
 const balanced18=hand(["A","K","Q","3"],["A","K","3"],["Q","3","4"],["3","4","5"]);
 const high=evaluateDirectOvercalls({openingSuit:"C",hand:balanced18,stoppers:{C:true}});
 assert.ok(!high.candidates.some(c=>c.action==="1NT"));
});

test("distributional takeout double requires 3+ in every unbid suit and 0-2 opener suit",()=>{
 const qualify=hand(["2","3"],["A","K","3","4"],["Q","J","3"],["K","3","4","5"]);
 const r=evaluateDirectOvercalls({openingSuit:"C",hand:qualify});
 assert.ok(r.candidates.some(c=>c.action==="X"&&c.ruleId==="COMP_TAKEOUT_DOUBLE_STANDARD"));
 const threeOpening=hand(["2","3","4"],["A","K","3","4"],["Q","J","3"],["K","3","4"]);
 const r2=evaluateDirectOvercalls({openingSuit:"C",hand:threeOpening});
 assert.ok(!r2.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STANDARD"));
 const shortUnbid=hand(["2","3"],["A","K","3","4"],["Q","J","10","9","8"],["K","3"]);
 const r3=evaluateDirectOvercalls({openingSuit:"C",hand:shortUnbid});
 assert.ok(!r3.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STANDARD"));
});

test("one-level overcall legality follows exact opening suit order",()=>{
 const hearts=hand(["2","3"],["K","3","4"],["A","Q","J","3","4"],["5","6","7"]);
 const afterClub=evaluateDirectOvercalls({openingSuit:"C",hand:hearts});
 assert.ok(afterClub.candidates.some(c=>c.action==="1♥"));
 const afterDiamond=evaluateDirectOvercalls({openingSuit:"D",hand:hearts});
 assert.ok(afterDiamond.candidates.some(c=>c.action==="1♥"));
 const spades=hand(["2","3"],["K","3","4"],["5","6","7"],["A","Q","J","3","4"]);
 const afterHeart=evaluateDirectOvercalls({openingSuit:"H",hand:spades});
 assert.ok(afterHeart.candidates.some(c=>c.action==="1♠"));
 const afterSpade=evaluateDirectOvercalls({openingSuit:"S",hand:spades});
 assert.ok(!afterSpade.candidates.some(c=>c.action.startsWith("1")&&c.action!=="1NT"));
});
test("jump overcall strength boundaries are 6-10 HP",()=>{
 const ten=hand(["2","3"],["A","3","4","5","6","7"],["K","3","4"],["Q","J"]);
 const r=evaluateDirectOvercalls({openingSuit:"C",hand:ten});
 assert.ok(r.candidates.some(c=>c.action==="2♦"&&c.ruleId==="COMP_JUMP_OVERCALL"));
 const eleven=hand(["2","3"],["A","K","3","4","5","6"],["Q","J","3","4"],["J"]);
 const r2=evaluateDirectOvercalls({openingSuit:"C",hand:eleven});
 assert.ok(!r2.candidates.some(c=>c.action==="2♦"&&c.ruleId==="COMP_JUMP_OVERCALL"));
});

test("standard distributional double is 12-16; balanced 17 stays strong-branch manual",()=>{
 const balanced16=hand(["2","3"],["A","K","3","4"],["Q","J","3"],["A","Q","3","4"]);
 const r16=evaluateDirectOvercalls({openingSuit:"C",hand:balanced16});
 assert.ok(r16.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STANDARD"));
 assert.ok(!r16.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STRONG"));
 const balanced17=hand(["2","3"],["A","K","3","4"],["Q","J","3"],["A","K","3","4"]);
 const r17=evaluateDirectOvercalls({openingSuit:"C",hand:balanced17});
 assert.ok(!r17.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STANDARD"));
 assert.ok(r17.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STRONG"&&c.status==="manual_review"));
});

test("natural 2C over 1D is non-jump and restricted to 10-16 HP",()=>{
 const ten=hand(["A","K","3","4","5","6"],["2","3"],["Q","J","3"],["4","5"]);
 const r=evaluateDirectOvercalls({openingSuit:"D",hand:ten});
 assert.ok(r.candidates.some(c=>c.action==="2♣"&&c.ruleId==="COMP_OVERCALL_2LEVEL_NONJUMP"));
 const nine=hand(["A","K","3","4","5","6"],["2","3"],["Q","3","4"],["5","6"]);
 const r2=evaluateDirectOvercalls({openingSuit:"D",hand:nine});
 assert.ok(!r2.candidates.some(c=>c.action==="2♣"&&c.ruleId==="COMP_OVERCALL_2LEVEL_NONJUMP"));
 const seventeen=hand(["A","K","Q","3","4","5"],["K","3"],["Q","J","3"],["Q","3"]);
 const r3=evaluateDirectOvercalls({openingSuit:"D",hand:seventeen});
 assert.ok(!r3.candidates.some(c=>c.action==="2♣"&&c.ruleId==="COMP_OVERCALL_2LEVEL_NONJUMP"));
});

test("balanced 18+ strong takeout double is a candidate",()=>{
 const balanced18=hand(["2","3"],["A","K","J","3"],["Q","J","3"],["A","K","3","4"]);
 const r=evaluateDirectOvercalls({openingSuit:"C",hand:balanced18});
 assert.ok(r.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STRONG"&&c.status==="candidate"));
 assert.ok(!r.candidates.some(c=>c.ruleId==="COMP_TAKEOUT_DOUBLE_STANDARD"));
});

test("10 HP overlap between natural 1H and jump 2H remains manual",()=>{const x=hand(["2"],["K","3"],["A","Q","8","7","6","5"],["J","4","5","6"]);const r=evaluateDirectOvercalls({openingSuit:"D",hand:x});assert.ok(r.candidates.some(c=>c.action==="1♥"&&c.status==="candidate"));assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"&&c.details.overlap==="NATURAL_1LEVEL"));});
test("7-card jump level overlap is manual rather than selecting 2H or 3H",()=>{const x=hand(["J","2"],["K","3"],["A","J","8","7","6","5","4"],["5","6"]);const r=evaluateDirectOvercalls({openingSuit:"D",hand:x});assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="candidate"));assert.ok(r.candidates.some(c=>c.action==="3♥"&&c.status==="manual_review"&&c.details.overlap==="LOWER_JUMP_LEVEL"));});
test("8-card jump level overlap keeps higher jump manual",()=>{const x=hand(["J","2"],["K","3"],["A","J","8","7","6","5","4","3"],["5"]);const r=evaluateDirectOvercalls({openingSuit:"D",hand:x});assert.ok(r.candidates.some(c=>c.action==="3♥"&&c.status==="manual_review"&&c.details.overlap==="LOWER_JUMP_LEVEL"));assert.ok(r.candidates.some(c=>c.action==="4♥"&&c.status==="manual_review"&&c.details.overlap==="LOWER_JUMP_LEVEL"));});
