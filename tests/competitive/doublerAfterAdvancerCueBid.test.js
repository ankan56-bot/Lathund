import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDoublerAfterAdvancerCueBid } from "../../src/competitive/doublerAfterAdvancerCueBid.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("cue bid asks doubler to show a four-card heart suit",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","3","4"],["5","6","7"]);
 const r=evaluateDoublerAfterAdvancerCueBid({openingSuit:"D",advancerBid:"2♦",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♥"));
});
test("2 spades shows four cards and denies hearts",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","3","4"]);
 const r=evaluateDoublerAfterAdvancerCueBid({openingSuit:"D",advancerBid:"2♦",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♠"));
});
test("2NT needs no major, 12-14 HP and stopper",()=>{
 const h=hand(["A","K","Q","3"],["K","3","4"],["2","3","4"],["Q","3","4"]);
 const r=evaluateDoublerAfterAdvancerCueBid({openingSuit:"D",advancerBid:"2♦",hand:h,stoppers:{D:true}});
 assert.ok(r.candidates.some(c=>c.action==="2NT"));
});
test("3 clubs requires four clubs and denies majors",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["2","3","4"],["5","6","7"]);
 const r=evaluateDoublerAfterAdvancerCueBid({openingSuit:"D",advancerBid:"2♦",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="3♣"));
});
test("other cue-bid contexts are unsupported",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","3","4"],["J","3","4","5"]);
 assert.equal(evaluateDoublerAfterAdvancerCueBid({openingSuit:"H",advancerBid:"2♦",hand:h}).status,"unsupported_sequence");
});
