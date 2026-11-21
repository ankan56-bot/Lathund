import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePartnerAfterOpponentTwoHeartsOverOneNT } from "../../src/competitive/partnerAfterOpponentTwoHeartsOverOneNT.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("only exact 1NT-2H-P sequence",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","3","4"],["J","3","4","5"]);
 assert.equal(evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♠","Pass"],hand:h}).status,"unsupported_sequence");
});
test("2S and new minors show 5+ and 10+ HP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3"],["Q","J","10","9","8"]);
 const r=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♠"));
 const h3=hand(["A","3","4","5","6"],["K","3","4"],["2","3"],["Q","J","3"]);
 const r3=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h3});
 assert.ok(r3.candidates.some(c=>c.action==="3♣"));
 const h2=hand(["A","3","4"],["K","3","4","5","6"],["2","3"],["Q","J","3"]);
 const r2=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h2});
 assert.ok(r2.candidates.some(c=>c.action==="3♦"));
});
test("2NT no-support definition remains manual",()=>{
 const h=hand(["A","K","3","4"],["Q","3","4"],["2","3"],["J","Q","3","4"]);
 const r=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2NT"&&c.status==="manual_review"));
});
test("3H support is 3+ and 8-11 STP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","10"],["2","3","4","5"]);
 const r=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h,stp:10});
 assert.ok(r.candidates.some(c=>c.action==="3♥"&&c.status==="candidate"));
});
test("4H support is 3+ and 12+ STP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","10"],["2","3","4","5"]);
 const r=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h,stp:12});
 assert.ok(r.candidates.some(c=>c.action==="4♥"&&c.status==="candidate"));
});

test("2S requires both 5+ spades and 10+ HP",()=>{
 const qualify=hand(["A","3","4"],["K","3","4"],["2","3"],["Q","J","10","9","8"]);
 const r=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:qualify});
 assert.ok(r.candidates.some(c=>c.action==="2♠"));
 const low=hand(["3","4","5"],["K","3","4"],["2","3"],["A","K","Q","9","8"]);
 const r2=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:low});
 assert.ok(!r2.candidates.some(c=>c.action==="2♠"));
 const fourSpades=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","10","9"]);
 const r3=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:fourSpades});
 assert.ok(!r3.candidates.some(c=>c.action==="2♠"));
});
test("2NT manual range is 11-13 HP with fewer than 3 hearts",()=>{
 const shape=hand(["A","K","3","4"],["Q","3","4"],["2","3"],["J","Q","3","4"]);
 const lowHp=hand(["A","3","4","5"],["Q","3","4"],["2","3"],["J","Q","3","4"]);\n const below=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:lowHp});
 assert.ok(!below.candidates.some(c=>c.action==="2NT"));
 const inRange=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:shape});
 // This fixture has 12 HP and is manual because the source's support definition is unclear.
 assert.ok(inRange.candidates.some(c=>c.action==="2NT"&&c.status==="manual_review"));
});
test("3H and 4H support responses are separated at 12 STP",()=>{
 const support=hand(["A","3","4"],["K","3","4"],["Q","J","10"],["2","3","4","5"]);
 const invite=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:support,stp:11});
 assert.ok(invite.candidates.some(c=>c.action==="3♥"));
 assert.ok(!invite.candidates.some(c=>c.action==="4♥"));
 const game=evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:support,stp:12});
 assert.ok(game.candidates.some(c=>c.action==="4♥"));
 assert.ok(!game.candidates.some(c=>c.action==="3♥"));
});
