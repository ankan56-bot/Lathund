import test from "node:test";
import assert from "node:assert/strict";
import { evaluateOpenerRebidAfterNewSuit } from "../../src/competitive/openerRebidAfterOvercall.js";

const hand=(C,D,H,S)=>({C,D,H,S});

test("exact opener rebid sequence returns source-based candidates",()=>{
  const h=hand(["A","K","Q","3"],["A","4"],["K","3","4"],["2","3","4","5"]);
  const r=evaluateOpenerRebidAfterNewSuit({hand:h,stp:12,stoppers:{D:true}});
  assert.equal(r.sequence,"1♦–1♥–Pass–1♠–Pass–?");
  assert.ok(r.candidates.some(c=>c.action==="2♣"&&c.ruleId==="COMP_OPENER_REBID_2C"));
  assert.ok(r.candidates.some(c=>c.action==="2♦"&&c.details.forcing));
  assert.ok(r.candidates.some(c=>c.action==="2♠"&&c.status==="candidate"));
});

test("1NT stopper rebid is manual when stopper unknown",()=>{
  const h=hand(["A","3","4"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
  const r=evaluateOpenerRebidAfterNewSuit({hand:h});
  assert.ok(r.candidates.some(c=>c.action==="1NT"&&c.status==="manual_review"));
});

test("2NT stopper rebid is manual when stopper unknown at 14-16 HP",()=>{
  const h=hand(["A","K","3"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
  const r=evaluateOpenerRebidAfterNewSuit({hand:h});
  assert.ok(r.candidates.some(c=>c.action==="2NT"&&c.status==="manual_review"));
});

test("spade support rebids require explicit STP",()=>{
  const h=hand(["A","3","4"],["K","3","4"],["Q","3","4"],["J","10","9","8"]);
  const r=evaluateOpenerRebidAfterNewSuit({hand:h});
  assert.ok(r.candidates.some(c=>c.action==="2♠"&&c.status==="manual_review"));
  assert.ok(r.candidates.some(c=>c.action==="4♠"&&c.status==="manual_review"));
});

test("splinter actions remain excluded",()=>{
  const h=hand(["A","K","Q","J"],["A","K","Q"],["A","K"],["2","3","4","5"]);
  const r=evaluateOpenerRebidAfterNewSuit({hand:h,stp:22});
  assert.ok(r.excluded.some(x=>x.action==="4♣/4♦"&&x.reason.includes("disabled")));
  assert.ok(!r.candidates.some(c=>c.action==="4♣"||c.action==="4♦"));
});
