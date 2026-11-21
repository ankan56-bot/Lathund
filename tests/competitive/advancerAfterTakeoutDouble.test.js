import test from "node:test";
import assert from "node:assert/strict";
import { evaluateAdvancerAfterTakeoutDouble } from "../../src/competitive/advancerAfterTakeoutDouble.js";

const hand=(C,D,H,S)=>({C,D,H,S});

test("exact 1D-X-Pass responder sequence accepts weak major response",()=>{
 const h=hand(["2","3","4"],["5","6","7"],["A","3","4","5"],["8","9","10","J"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1♥"&&c.ruleId==="COMP_ADV_1LEVEL_MAJOR"));
});

test("NT response requires diamond stopper",()=>{
 const h=hand(["A","3","4"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1NT"&&c.status==="manual_review"));
 const yes=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h,stoppers:{D:true}});
 assert.ok(yes.candidates.some(c=>c.action==="1NT"&&c.status==="candidate"));
});

test("cue-bid is forcing with 10+ HP",()=>{
 const h=hand(["A","K","3"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♦"&&c.details.forcing));
});

test("STP-based jump response is manual when STP not supplied",()=>{
 const h=hand(["2","3","4"],["5","6","7"],["A","3","4","5","6"],["8","9","10"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"));
});

test("unsupported opening sequence is not generalized",()=>{
 const h=hand(["A","3","4"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"H",hand:h});
 assert.equal(r.status,"unsupported_sequence");
});
