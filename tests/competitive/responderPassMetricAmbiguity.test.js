import test from "node:test";
import assert from "node:assert/strict";
import { evaluateResponseToDirectOvercall } from "../../src/competitive/responsesAfterOvercall.js";

const hp8 = { C:["A","5","4"], D:["Q","6","3"], H:["J","8","7"], S:["J","10","9","2"] };
const hp10 = { C:["A","K","Q"], D:["J","6","3"], H:["8","7","6"], S:["5","4","2","3"] };

function passStatus(hand, stp) {
  return evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand,stp})
    .candidates.find(c=>c.action==="Pass")?.status;
}

test("weak pass is manual when HP qualifies but supplied STP does not",()=>{
  assert.equal(passStatus(hp8,9),"manual_review");
});

test("weak pass is manual when STP qualifies but HP does not",()=>{
  assert.equal(passStatus(hp10,8),"manual_review");
});

test("weak pass remains manual when STP is missing and HP is outside range",()=>{
  assert.equal(passStatus(hp10,null),"manual_review");
});

test("weak pass is automatic only when both HP and STP are within 0–8",()=>{
  assert.equal(passStatus(hp8,8),"candidate");
});
