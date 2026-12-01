import test from"node:test";import assert from"node:assert/strict";import{handMetrics,chooseBid,auctionState,activeModule}from"../../src/engine/engine.js";const h=(C,D,H,S)=>({C,D,H,S});
test("15-17 balanced opens 1NT despite five-card major",()=>{const x=h(["A","K","3"],["K","4","2"],["A","Q","8","7","6"],["4","2"]);assert.equal(handMetrics(x).hp,16);assert.equal(chooseBid({hand:x}).call,"1NT");});
test("balanced 14 does not open 1NT",()=>{const x=h(["A","K","3"],["K","4","2"],["Q","8","7","6"],["Q","4","3"]);assert.equal(handMetrics(x).hp,14);assert.notEqual(chooseBid({hand:x}).call,"1NT");});
test("opponent action after our opening permanently activates STORD",()=>assert.equal(activeModule(auctionState(["1♥","1♠","Pass"],"N"),"S"),"STORD"));
test("opponents opening is MOTHAND, never STORD",()=>assert.equal(activeModule(auctionState(["1♣"],"N"),"E"),"MOTHAND"));
test("exact 1H-(1S): natural qualifying 2C outranks negative double",()=>{const x=h(["A","K","8","4","3"],["K","Q","7","5"],["4","2"],["6"]);assert.equal(chooseBid({hand:x,auction:["1♥","1♠"],dealer:"N",seat:"S"}).call,"2♣");});
test("10 and T aliases trigger duplicate-card validation",()=>assert.throws(()=>handMetrics(h(["10","T","3"],["K","4","2"],["Q","8","7","6"],["Q","4","3"])),/Duplicate/));}
test("three passes activate fourth-hand 11-point opening threshold",()=>{const x=h(["A","K","3"],["Q","4","2"],["J","8","7","6"],["4","3"]);const r=chooseBid({hand:x,auction:["Pass","Pass","Pass"],dealer:"N",seat:"E"});assert.equal(r.call,"1♦");});
test("four-four-four-one tie-break opens the lowest suit",()=>{const x=h(["A","K","3","2"],["Q","4","2","3"],["J","8","7","6"],["4"]);const r=chooseBid({hand:x});assert.equal(r.call,"1♣");});
test("six-card weak two requires no unbid four-card major",()=>{const x=h(["2","3"],["4","6","7","8"],["K","Q","9","5","3","2"],["J","T","9"]);const r=chooseBid({hand:x});assert.notEqual(r.ruleId,"O14_PREEMPT_WEAK_TWO");});
