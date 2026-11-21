import test from "node:test";
import assert from "node:assert/strict";
import { evaluatePartnerAfterOpponentTwoClubsOverOneNT } from "../../src/competitive/partnerAfterOpponentTwoClubsOverOneNT.js";
const hand=(C,D,H,S)=>({C,D,H,S});
test("exact opponent 2C over 1NT sequence only",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 assert.equal(evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1♥","2♣","Pass"],hand:h}).status,"unsupported_sequence");
});
test("2D is longest-major ask and pass is available",()=>{
 const h=hand(["A","3","4","5"],["K","3","4"],["Q","3","4"],["J","3","4"]);
 const r=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:h});
 assert.ok(r.candidates.some(c=>c.action==="2♦"));
 assert.ok(r.candidates.some(c=>c.action==="Pass"));
});
test("weak major support remains manual due source caveat",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","10","9"],["2","3","4"]);
 const r=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:h,stp:7});
 assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"));
});
test("3H invitational uses 4+ support and 9-11 STP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["Q","J","10","9"],["2","3","4"]);
 const r=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:h,stp:10});
 assert.ok(r.candidates.some(c=>c.action==="3♥"&&c.status==="candidate"));
});
test("4S game response uses 4+ support and 12+ STP",()=>{
 const h=hand(["A","3","4"],["K","3","4"],["2","3","4"],["Q","J","10","9"]);
 const r=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:h,stp:13});
 assert.ok(r.candidates.some(c=>c.action==="4♠"&&c.status==="candidate"));
});

test("weak major responses remain manual only and require 4+ support",()=>{
 const fourHearts=hand(["A","3","4"],["K","3","4"],["Q","J","10","9"],["2","3","4"]);
 const r=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:fourHearts,stp:8});
 assert.ok(r.candidates.some(c=>c.action==="2♥"&&c.status==="manual_review"));
 const threeHearts=hand(["A","3","4"],["K","3","4"],["Q","J","10"],["2","3","4","5"]);
 const r2=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:threeHearts,stp:8});
 assert.ok(!r2.candidates.some(c=>c.action==="2♥"));
});
test("3H invitational and 4H game STP bands have strict boundaries",()=>{
 const support=hand(["A","3","4"],["K","3","4"],["Q","J","10","9"],["2","3","4"]);
 const below=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:support,stp:8});
 assert.ok(!below.candidates.some(c=>c.action==="3♥"));
 const invite=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:support,stp:9});
 assert.ok(invite.candidates.some(c=>c.action==="3♥"));
 const game=evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:support,stp:12});
 assert.ok(game.candidates.some(c=>c.action==="4♥"));
});
