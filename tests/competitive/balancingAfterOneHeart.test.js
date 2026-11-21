import test from "node:test";
import assert from "node:assert/strict";
import { evaluateBalancingAfterOneHeart } from "../../src/competitive/balancingAfterOneHeart.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("exact balancing 1H-P-P context only",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","3","4"]);
 assert.equal(evaluateBalancingAfterOneHeart({auction:["1♠","Pass","Pass"],hand:h}).status,"unsupported_sequence");
});
test("balancing 1S shows 5+ and 8-14 HP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","10","9","8"]);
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
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","10","9","8"]);
 const r=evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="X"&&c.status==="manual_review"));
});
