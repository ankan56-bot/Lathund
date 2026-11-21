import test from "node:test";
import assert from "node:assert/strict";
import { evaluateOpenerPartnerAfterTakeoutDouble } from "../../src/competitive/openerPartnerAfterTakeoutDouble.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("only exact 1D-X-1H context is accepted",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","3","4"],["J","3","4","5"]);
 assert.equal(evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♥","X","1♠"],hand:h}).status,"unsupported_sequence");
});
test("pass is always available in this exact source sequence",()=>{
 const h=hand(["2","3","4"],["5","6","7"],["8","9","10"],["J","Q","K","A"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="Pass"));
});
test("1S requires four cards and 6-10 HP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","10","9"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1♠"));
});
test("1NT requires balanced 6-10 and diamond stopper",()=>{
 const h=hand(["A","K","3","4"],["Q","3","4","5"],["2","3","4"],["5","6"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h,stoppers:{D:true}});
 assert.ok(r.candidates.some(c=>c.action==="1NT"));
 const no=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h,stoppers:{D:false}});
 assert.ok(!no.candidates.some(c=>c.action==="1NT"));
});
test("club suit responses use supplied STP bands",()=>{
 const h=hand(["A","K","Q","3","4"],["2","3"],["4","5","6"],["7","8","9"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h,stp:11});
 assert.ok(r.candidates.some(c=>c.action==="3♣"));
 assert.ok(!r.candidates.some(c=>c.action==="2♣"));
});
test("spade jump response requires 5+ and 11-12 STP",()=>{
 const h=hand(["A","3","4"],["K","3"],["2","3","4"],["Q","J","10","9","8"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h,stp:11});
 assert.ok(r.candidates.some(c=>c.action==="3♠"));
});
test("missing STP stays manual for suit responses",()=>{
 const h=hand(["A","3","4","5","6"],["K","3","4"],["2","3","4"],["Q","J"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♣"&&c.status==="manual_review"));
});

test("club continuation STP bands are tested at weak and jump levels",()=>{
 const clubs=hand(["A","K","Q","3","4"],["2","3"],["2","3","4"],["5","6","7"]);
 const weak=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:clubs,stp:6});
 assert.ok(weak.candidates.some(c=>c.action==="2♣"));
 const below=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:clubs,stp:5});
 assert.ok(!below.candidates.some(c=>c.action==="2♣"));
 const jump=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:clubs,stp:11});
 assert.ok(jump.candidates.some(c=>c.action==="3♣"));
});
test("spade jump response uses 11-12 STP and five-card suit",()=>{
 const spades=hand(["2","3","4"],["K","3"],["2","3","4"],["A","K","Q","J","10"]);
 const jump=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:spades,stp:11});
 assert.ok(jump.candidates.some(c=>c.action==="3♠"));
 const below=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:spades,stp:10});
 assert.ok(!below.candidates.some(c=>c.action==="3♠"));
});

test("10 STP overlap between 2C and 3C is manual for both",()=>{
 const clubs=hand(["A","K","Q","3","4"],["2","3"],["2","3","4"],["5","6","7"]);
 const r=evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:clubs,stp:10});
 assert.ok(r.candidates.some(c=>c.action==="2♣"&&c.status==="manual_review"));
 assert.ok(r.candidates.some(c=>c.action==="3♣"&&c.status==="manual_review"));
 assert.ok(!r.candidates.some(c=>c.action==="2♣"&&c.status==="candidate"));
 assert.ok(!r.candidates.some(c=>c.action==="3♣"&&c.status==="candidate"));
});
