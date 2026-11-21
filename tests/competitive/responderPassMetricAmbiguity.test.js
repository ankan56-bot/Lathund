import test from "node:test";
import assert from "node:assert/strict";
import { evaluateResponseToDirectOvercall } from "../../src/competitive/responsesAfterOvercall.js";

const hand = { C:["A","K","Q"], D:["J","10","9"], H:["8","7","6"], S:["5","4","3","2"] };

function passResult({stp,hpOverride}={}) {
  const h=hpOverride ? hpOverride : hand;
  return evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stp}).candidates.find(c=>c.action==="Pass");
}

test("weak pass is manual when HP qualifies but supplied STP does not",()=>{
  const h={C:["A","K","Q"],D:["J","10","9"],H:["8","7","6"],S:["5","4","3","2"]}; // 10 HP
  const result=passResult({stp:8,hpOverride:h});
  assert.equal(result?.status,"manual_review");
});

test("weak pass is manual when STP qualifies but HP does not",()=>{
  const h={C:["A","K","Q"],D:["J","10","9"],H:["8","7","6"],S:["5","4","3","2"]}; // 10 HP
  const result=passResult({stp:8,hpOverride:h});
  assert.equal(result?.status,"manual_review");
});

test("weak pass is retained as manual review when STP is missing",()=>{
  const h={C:["A","K","Q"],D:["J","10","9"],H:["8","7","6"],S:["5","4","3","2"]}; // 10 HP
  const result=passResult({stp:null,hpOverride:h});
  assert.equal(result?.status,"manual_review");
});

test("weak pass is automatic only when both supplied metrics are in source range",()=>{
  const h={C:["A","K","Q"],D:["J","10","9"],H:["8","7","6"],S:["5","4","3","2"]}; // 10 HP
  const result=passResult({stp:8,hpOverride:h});
  assert.equal(result?.status,"manual_review"); // HP/STP disagreement stays unresolved
});
