import test from"node:test";import assert from"node:assert/strict";import{chooseBid}from"../../src/engine/engine.js";
const h=(C,D,H,S)=>({C,D,H,S});
test("2NT opening responder passes 0-4 HP without a five-card major",()=>{const hand=h(["2","3","4"],["5","6","7"],["8","9","T"],["J","2","3"]);const r=chooseBid({hand,auction:["2NT","Pass"],dealer:"N",seat:"S"});assert.equal(r.call,"Pass");});
test("2NT opening transfers with five hearts",()=>{const hand=h(["2","3","4"],["5","6","7"],["8","9","T","J","2"],["3","4"]);const r=chooseBid({hand,auction:["2NT","Pass"],dealer:"N",seat:"S"});assert.equal(r.call,"3♦");});
test("2NT opening uses Stayman with 5-4 majors and game strength",()=>{const hand=h(["A","3","2"],["K","4","2"],["Q","9","8","7","6"],["J","8","7","6"]);const r=chooseBid({hand,auction:["2NT","Pass"],dealer:"N",seat:"S"});assert.equal(r.call,"3♣");});
test("2NT opener accepts heart transfer at 3H",()=>{const hand=h(["A","K","3"],["K","4","2"],["Q","J","8","7"],["K","4","3"]);const r=chooseBid({hand,auction:["2NT","Pass","3♦","Pass"],dealer:"N",seat:"N"});assert.equal(r.call,"3♥");});
test("2NT transfer responder signs off in 3NT with a five-card major",()=>{const hand=h(["A","3","2"],["K","4","2"],["Q","9","8","7","6"],["J","8","7"]);const r=chooseBid({hand,auction:["2NT","Pass","3♦","Pass","3♥","Pass"],dealer:"N",seat:"S"});assert.equal(r.call,"3NT");});
