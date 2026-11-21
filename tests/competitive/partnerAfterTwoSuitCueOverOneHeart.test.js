import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePartnerAfterTwoSuitCueOverOneHeart } from "../../src/competitive/partnerAfterTwoSuitCueOverOneHeart.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("only exact 1H-2H cue-bid context",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 assert.equal(evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♠","2♥","Pass"],hand:h}).status,"unsupported_sequence");
});
test("2NT is lower-suit ask",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2NT"));
});
test("2S preference remains manual when metric ambiguous",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♠"&&c.status==="manual_review"));
});
test("3S requires 3+ support and 8-10 STP",()=>{
 const h=hand(["A","3","4"],["K","3","4","5"],["Q","3","4"],["J","Q","3"]);
 const r=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:h,stp:9});
 assert.ok(r.candidates.some(c=>c.action==="3♠"&&c.status==="candidate"));
});
test("4S requires 3+ support and 11+ STP",()=>{
 const h=hand(["A","3","4"],["K","3","4","5"],["Q","3","4"],["J","Q","3"]);
 const r=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:h,stp:11});
 assert.ok(r.candidates.some(c=>c.action==="4♠"&&c.status==="candidate"));
});

test("3S invitational and 4S game support thresholds do not overlap",()=>{
 const support=hand(["A","3","4"],["K","3","4","5"],["Q","3","4"],["J","Q","3"]);
 const below=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:support,stp:7});
 assert.ok(!below.candidates.some(c=>c.action==="3♠"));
 const invite=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:support,stp:10});
 assert.ok(invite.candidates.some(c=>c.action==="3♠"));
 assert.ok(!invite.candidates.some(c=>c.action==="4♠"));
 const game=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:support,stp:11});
 assert.ok(game.candidates.some(c=>c.action==="4♠"));
 assert.ok(!game.candidates.some(c=>c.action==="3♠"));
});

test("2S preference remains manual when HP is over 10 but STP is missing",()=>{
 const highHp=hand(["A","K","Q"],["A","K","Q"],["J","10"],["9","8","7","6","5"]);
 const r=evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:highHp});
 assert.ok(r.handMetrics.hp>10);
 assert.ok(r.candidates.some(c=>c.action==="2♠"&&c.status==="manual_review"));
});
