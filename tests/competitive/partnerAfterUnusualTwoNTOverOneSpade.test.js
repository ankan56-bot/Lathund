import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePartnerAfterUnusualTwoNTOverOneSpade } from "../../src/competitive/partnerAfterUnusualTwoNTOverOneSpade.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("exact 1S-2NT unusual sequence only",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","3","4"],["J","3","4","5"]);
 assert.equal(evaluatePartnerAfterUnusualTwoNTOverOneSpade({auction:["1♥","2NT","Pass"],hand:h}).status,"unsupported_sequence");
});
test("all calls stay manual because unusual 2NT is disabled",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","10","9","8","7"],["2"]);
 const r=evaluatePartnerAfterUnusualTwoNTOverOneSpade({auction:["1♠","2NT","Pass"],hand:h});
 assert.equal(r.activation,"manual_review_only");
 assert.ok(r.candidates.every(c=>c.status==="manual_review"));
 assert.ok(r.candidates.some(c=>c.action==="3♥"));
});
test("3NT needs explicit stoppers in both majors",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterUnusualTwoNTOverOneSpade({auction:["1♠","2NT","Pass"],hand:h,stoppers:{H:true,S:true}});
 assert.ok(r.candidates.some(c=>c.action==="3NT"&&c.status==="manual_review"));
});
test("minor preference and support candidates are manual only",()=>{
 const h=hand(["A","3","4"],["K","Q","3","4"],["2","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterUnusualTwoNTOverOneSpade({auction:["1♠","2NT","Pass"],hand:h,stp:10});
 assert.ok(r.candidates.some(c=>c.action==="3♣"&&c.status==="manual_review"));
 assert.ok(r.candidates.some(c=>c.action==="4♦"&&c.status==="manual_review"));
 assert.ok(r.candidates.some(c=>c.action==="5♣"&&c.status==="manual_review"));
});
