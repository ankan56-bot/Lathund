import test from "node:test";
import assert from "node:assert/strict";
import { evaluateAdvancerAfterTakeoutDouble } from "../../src/competitive/advancerAfterTakeoutDouble.js";

const hand=(C,D,H,S)=>({C,D,H,S});

test("exact 1D-X-Pass responder sequence accepts weak major response",()=>{
 const h=hand(["2","3","4"],["5","6","7"],["A","3","4","5"],["8","9","10"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="1♥"&&c.ruleId==="COMP_ADV_1LEVEL_MAJOR"));
});

test("NT response requires diamond stopper",()=>{
 const h=hand(["A","3","4"],["3","4","5"],["K","3","4"],["Q","3","4","5"]);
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
 const h=hand(["2","3"],["5","6","7"],["A","3","4","5","6"],["8","9","10"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"));
});

test("unsupported opening sequence is not generalized",()=>{
 const h=hand(["A","3","4"],["Q","3","4"],["K","3","4"],["Q","3","4","5"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"H",hand:h});
 assert.equal(r.status,"unsupported_sequence");
});

test("major jump response STP bands have strict limits",()=>{
 const hearts=hand(["A","3","4"],["K","3","4"],["Q","J","10","9","8"],["2","3"]);
 const weak=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:hearts,stp:10});
 assert.ok(weak.candidates.some(c=>c.action==="2♥"));
 assert.ok(!weak.candidates.some(c=>c.action==="3♥"));
 const invite=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:hearts,stp:11});
 assert.ok(invite.candidates.some(c=>c.action==="3♥"));
 const below=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:hearts,stp:5});
 assert.ok(!below.candidates.some(c=>c.action==="2♥"));
});
test("game major response is HP-based and requires five cards",()=>{
 const fiveHearts=hand(["A","K","3"],["Q","3","4"],["K","Q","J","10","9"],["2","3"]);
 const game=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:fiveHearts});
 assert.ok(game.candidates.some(c=>c.action==="4♥"));
 const fourHearts=hand(["A","K","3"],["Q","3","4"],["K","Q","J","10"],["2","3","4"]);
 const no=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:fourHearts});
 assert.ok(!no.candidates.some(c=>c.action==="4♥"));
});
test("strong pass with five diamonds stays manual; fewer than five is not suggested",()=>{
 const fiveDiamonds=hand(["A","K","3"],["Q","J","10","9","8"],["2","3"],["4","5","6"]);
 const r=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:fiveDiamonds});
 assert.ok(r.candidates.some(c=>c.action==="Pass"&&c.status==="manual_review"));
 const fourDiamonds=hand(["A","K","3","4"],["Q","J","10","9"],["2","3"],["5","6","7"]);
 const r2=evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:fourDiamonds});
 assert.ok(!r2.candidates.some(c=>c.action==="Pass"&&c.ruleId==="COMP_ADV_PASS_WITH_OPENER_SUIT"));
});
