import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDoublerRebidAfterWeakResponse } from "../../src/competitive/doublerRebidAfterWeakResponse.js";

const hand=(C,D,H,S)=>({C,D,H,S});

test("exact sequence rejects unsupported opening or response",()=>{
 const h=hand(["A","K","3"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
 assert.equal(evaluateDoublerRebidAfterWeakResponse({openingSuit:"H",responseSuit:"H",hand:h}).status,"unsupported_sequence");
 assert.equal(evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"S",hand:h}).status,"unsupported_sequence");
});

test("strong 1S rebid requires 5+ spades and 17+ HP",()=>{
 const h=hand(["3","4"],["A","3","4"],["K","Q","3"],["A","K","Q","J","10"]);
 const r=evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1♠"&&c.status==="candidate"));
});

test("1NT rebid requires balanced 18-20 and diamond stopper",()=>{
 const h=hand(["A","K","3","4"],["A","K","3"],["Q","J","3"],["Q","3","4"]);
 const r=evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h,stoppers:{D:true}});
 assert.ok(r.candidates.some(c=>c.action==="1NT"&&c.status==="candidate"));
 const no=evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h,stoppers:{D:false}});
 assert.ok(!no.candidates.some(c=>c.action==="1NT"));
});

test("support rebids require supplied STP and thresholds",()=>{
 const h=hand(["2","3","4","5"],["5","6","7"],["A","K","Q","J"],["8","9"]);
 const manual=evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h});
 assert.ok(manual.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"));
 const checked=evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h,stp:18});
 assert.ok(checked.candidates.some(c=>c.action==="2♥"&&c.status==="candidate"));
 assert.ok(!checked.candidates.some(c=>c.action==="3♥"));
});

test("source pass HP/STP ambiguity stays manual",()=>{
 const h=hand(["A","3","4"],["K","Q","3"],["K","3","4"],["Q","3","4","5"]);
 const r=evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="Pass"&&c.status==="manual_review"));
});
