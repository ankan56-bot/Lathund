import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePartnerAfterTwoLevelOvercall } from "../../src/competitive/partnerAfterTwoLevelOvercall.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("rejects all but exact 1S-2D-P context",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4","2"]);
 assert.equal(evaluatePartnerAfterTwoLevelOvercall({auction:["1♥","2♦","Pass"],hand:h}).status,"unsupported_sequence");
});
test("2H requires 5+ and 10+ HP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","10","9","8"],["2","3"]);
 const r=evaluatePartnerAfterTwoLevelOvercall({auction:["1♠","2♦","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♥"));
});
test("cue-bid 2S is forcing candidate at 10+ HP",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterTwoLevelOvercall({auction:["1♠","2♦","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♠"));
});
test("2NT requires 10-12 and spade stopper",()=>{
 const h=hand(["A","3","4"],["K","3","4","5"],["Q","3","4"],["J","3","4","2"]);
 const r=evaluatePartnerAfterTwoLevelOvercall({auction:["1♠","2♦","Pass"],hand:h,stoppers:{S:true}});
 assert.ok(r.candidates.some(c=>c.action==="2NT"));
});
test("3D support needs 3+ and supplied 8-11 STP",()=>{
 const h=hand(["A","3","4"],["K","Q","3","4"],["2","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterTwoLevelOvercall({auction:["1♠","2♦","Pass"],hand:h,stp:10});
 assert.ok(r.candidates.some(c=>c.action==="3♦"));
 assert.ok(!r.candidates.some(c=>c.action==="3♦"&&c.status==="manual_review"));
});
test("3NT needs 13-16 HP and stopper",()=>{
 const h=hand(["A","K","Q","3"],["A","3","4"],["2","3","4"],["Q","3","4"]);
 const r=evaluatePartnerAfterTwoLevelOvercall({auction:["1♠","2♦","Pass"],hand:h,stoppers:{S:true}});
 assert.ok(r.candidates.some(c=>c.action==="3NT"));
});
