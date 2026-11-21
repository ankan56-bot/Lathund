import test from "node:test";
import assert from "node:assert/strict";
import { evaluateResponseToDirectOvercall } from "../../src/competitive/responsesAfterOvercall.js";

const hand=(C,D,H,S)=>({C,D,H,S});

test("exact 1D-1H-Pass responder sequence supports weak raise by STP",()=>{
  const h=hand(["2","3"],["4","5","6"],["A","K","3"],["7","8","9","10","J"]);
  const result=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stp:9});
  assert.ok(result.candidates.some(c=>c.action==="2♥"&&c.status==="candidate"));
});

test("new suit response to overcall uses exact source minimum",()=>{
  const h=hand(["A","3","4","5","6"],["2","3"],["4","5","6","J"],["K","Q"]);
  const result=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h});
  assert.ok(result.candidates.some(c=>c.action==="2♣"&&c.ruleId==="COMP_RESP_NEW_SUIT_2LEVEL"));
});

test("diamond stopper is required for notrump response; unknown stopper is manual",()=>{
  const h=hand(["A","3","4"],["2","3","4","5"],["K","3","4"],["Q","3","4"],["2"]);
  const result=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h});
  assert.ok(result.candidates.some(c=>c.action==="1NT"&&c.status==="manual_review"));
  const withStopper=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stoppers:{D:true}});
  assert.ok(withStopper.candidates.some(c=>c.action==="1NT"&&c.status==="candidate"));
});

test("2NT after direct overcall is not generalized as Stenberg",()=>{
  const h=hand(["A","K","3"],["Q","3","4"],["A","K","3"],["Q","3","4","2"]);
  const result=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stp:15});
  assert.ok(result.candidates.some(c=>c.action==="2NT"&&c.status==="manual_review"));
});

test("different sequence is explicitly unsupported",()=>{
  const h=hand(["A","3","4"],["2","3","4"],["K","3","4"],["Q","3","4"]);
  const result=evaluateResponseToDirectOvercall({openingSuit:"C",overcallSuit:"H",hand:h});
  assert.equal(result.status,"unsupported_sequence");
});

test("weak pass remains manual when source HP/STP metric is not supplied",()=>{
 const h=hand(["2","3","4"],["5","6","7"],["8","9","10"],["2","3","4","5"]);
 const r=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="Pass"&&c.status==="manual_review"));
});

test("weak and invitational heart raises have strict STP boundaries",()=>{
 const support=hand(["A","3","4"],["K","3","4"],["Q","J","3"],["2","3","4","5"]);
 const weak=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:support,stp:10});
 assert.ok(weak.candidates.some(c=>c.action==="2♥"));
 assert.ok(!weak.candidates.some(c=>c.action==="3♥"));
 const invite=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:support,stp:11});
 assert.ok(invite.candidates.some(c=>c.action==="3♥"));
 assert.ok(!invite.candidates.some(c=>c.action==="2♥"));
 const below=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:support,stp:5});
 assert.ok(!below.candidates.some(c=>c.action==="2♥"));
});
test("4H remains manual because source threshold is unspecified",()=>{
 const h=hand(["A","K","3"],["Q","3","4"],["K","Q","J","10"],["2","3","4"]);
 const r=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stp:30});
 assert.ok(r.candidates.some(c=>c.action==="4♥"&&c.status==="manual_review"));
});
