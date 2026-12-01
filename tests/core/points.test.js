import test from"node:test";import assert from"node:assert/strict";import{handMetrics}from"../../src/core/hand.js";import{supportPoints,ownLongSuitStp}from"../../src/core/points.js";
const h=(C,D,H,S)=>({C,D,H,S});
test("support STP adds side shortness and ninth-trump bonus",()=>{const m=handMetrics(h(["A","K","3","2","4"],["Q","3"],["J","8","7"],["6","5","4"]));const r=supportPoints(m,"C",4);assert.equal(r.fit.guaranteedLength,9);assert.equal(r.ep,2+1);});
test("ten-card fit receives two trump points",()=>{const m=handMetrics(h(["A","K","3","2","4","5"],["Q","3"],["J","8","7"],["6","5"]));const r=supportPoints(m,"C",4);assert.equal(r.fit.guaranteedLength,10);assert.equal(r.ep,2+2);});
test("own six-card suit does not receive partnership trump bonus before fit",()=>{const m=handMetrics(h(["A","K","3","2","4","5"],["Q","3"],["J","8","7"],["6","5"]));const r=ownLongSuitStp(m,"C");assert.equal(r.fitConfirmed,false);assert.equal(r.ep,1+1);});
