import test from "node:test";
import assert from "node:assert/strict";
import { evaluateBalancingAfterOneHeart } from "../../src/competitive/balancingAfterOneHeart.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("exact balancing 1H-P-P context only",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","3","4"]);
 assert.equal(evaluateBalancingAfterOneHeart({auction:["1♠","Pass","Pass"],hand:h}).status,"unsupported_sequence");
});
test("balancing 1S shows 5+ and 8-14 HP",()=>{
 const h=hand(["A","3"],["K","3","4"],["2","3","4"],["Q","J","10","9","8"]);
 const r=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1♠"&&c.status==="candidate"));
});
test("balancing 1NT is 12-14 balanced",()=>{
 const h=hand(["A","K","3","4"],["K","3","4"],["2","3","4"],["Q","3","4"]);
 const r=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1NT"));
});
test("balancing 2NT requires 19-21 balanced and heart stopper",()=>{
 const h=hand(["A","K","Q","J"],["A","3","4"],["K","3","4"],["Q","3","4"]);
 const r=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h,stoppers:{H:true}});
 assert.ok(r.candidates.some(c=>c.action==="2NT"));
});
test("unclear balancing double remains manual",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","10","9"]);
 const r=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="X"&&c.status==="manual_review"));
});

test("balancing candidates respect strength and length boundaries",()=>{
 const shortSpade=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","3","4"]);
 const r1=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:shortSpade});
 assert.ok(!r1.candidates.some(c=>c.action==="1♠"));
 const low=hand(["A","3"],["K","3","4"],["2","3","4"],["Q","J","10","9","8"]);
 const r2=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:low});
 assert.ok(!r2.candidates.some(c=>c.action==="1♠"));
 const high=hand(["A","K","Q"],["K","3","4"],["2","3","4"],["Q","J","10","9","8"]);
 const r3=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:high});
 assert.ok(!r3.candidates.some(c=>c.action==="1♠"));
});
test("2NT with unknown stopper is manual; explicit denial rejects it",()=>{
 const h=hand(["A","K","Q","J"],["A","3","4"],["K","3","4"],["Q","3","4"]);
 const unknown=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h});
 assert.ok(unknown.candidates.some(c=>c.action==="2NT"&&c.status==="manual_review"));
 const denied=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h,stoppers:{H:false}});
 assert.ok(!denied.candidates.some(c=>c.action==="2NT"));
});
test("balancing 2♥ two-suited cue remains manual and requires 5-5",()=>{
 const fiveFive=hand(["A","3","4","5","6"],["K","3","4","5","6"],["2"],["Q","J","10","9"]);
 const r=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:fiveFive});
 assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"));
 const no5Minor=hand(["A","3","4"],["K","3","4","5","6"],["2"],["Q","J","10","9","8"]);
 const r2=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:no5Minor});
 assert.ok(!r2.candidates.some(c=>c.action==="2♥"));
});
