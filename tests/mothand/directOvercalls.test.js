import test from"node:test";import assert from"node:assert/strict";import{evaluateMothand}from"../../src/modules/mothand/dispatcher.js";import{auctionState}from"../../src/core/auction.js";
const hand={C:["A","K","3"],D:["K","4","2"],H:["Q","8","7","6"],S:["Q","4","3"]};
test("MOTHAND direct overcall module returns source-tagged candidates after opponent suit opening",()=>{const r=evaluateMothand({state:auctionState(["1♣"],"N"),hand,stoppers:{C:true}});assert.equal(r.status,"CANDIDATES_ONLY");assert.ok(r.candidates.some(c=>c.ruleId==="COMP_OVERCALL_1LEVEL"));});
test("MOTHAND does not infer a direct one-suit overcall after 1NT opening",()=>{const r=evaluateMothand({state:auctionState(["1NT"],"N"),hand});assert.equal(r.status,"SEQUENCE_PENDING");assert.equal(r.candidates.length,0);});
