import test from "node:test";
import assert from "node:assert/strict";
import {
  evaluateDirectOvercalls,
  evaluateAdvancerAfterTakeoutDouble,
  evaluateDoublerRebidAfterWeakResponse,
  evaluateDoublerAfterAdvancerCueBid,
  evaluateBalancingAfterOneHeart,
  evaluateOpenerPartnerAfterTakeoutDouble,
  evaluatePartnerAfterTwoLevelOvercall,
  evaluatePartnerAfterOpponentTwoClubsOverOneNT,
  evaluatePartnerAfterOpponentTwoHeartsOverOneNT,
  evaluatePartnerAfterTwoSuitCueOverOneHeart,
  evaluatePartnerAfterUnusualTwoNTOverOneSpade,
  evaluateResponseToDirectOvercall,
  evaluateOpenerRebidAfterNewSuit
} from "../../src/competitive/index.js";

const suits=["C","D","H","S"], ranks=["A","K","Q","J","10","9","8","7","6","5","4","3","2"];
function makeRandom(seed){
 let x=seed>>>0;
 return ()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};
}
function randomHand(rng){
 const deck=suits.flatMap(s=>ranks.map(r=>({s,r})));
 for(let i=deck.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
 const cards=deck.slice(0,13), h={C:[],D:[],H:[],S:[]};
 for(const c of cards)h[c.s].push(c.r);
 return h;
}
test("randomized stress: 1000 valid hands across all exact-sequence evaluators",()=>{
 const rng=makeRandom(0x4e535631), stpValues=[null,0,5,8,10,12,15,18,21,24,30,36];
 const evaluators=[
  h=>evaluateDirectOvercalls({openingSuit:suits[Math.floor(rng()*4)],hand:h,stoppers:{C:rng()<.5,D:rng()<.5,H:rng()<.5,S:rng()<.5}}),
  h=>evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{D:rng()<.5}}),
  h=>evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{D:rng()<.5}}),
  h=>evaluateDoublerAfterAdvancerCueBid({openingSuit:"D",advancerBid:"2♦",hand:h,stoppers:{D:rng()<.5}}),
  h=>evaluateBalancingAfterOneHeart({auction:["1♥","Pass","Pass"],hand:h,stoppers:{H:rng()<.5}}),
  h=>evaluateOpenerPartnerAfterTakeoutDouble({auction:["1♦","X","1♥"],hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{D:rng()<.5}}),
  h=>evaluatePartnerAfterTwoLevelOvercall({auction:["1♠","2♦","Pass"],hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{S:rng()<.5}}),
  h=>evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction:["1NT","2♣","Pass"],hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)]}),
  h=>evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction:["1NT","2♥","Pass"],hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)]}),
  h=>evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:["1♥","2♥","Pass"],hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)]}),
  h=>evaluatePartnerAfterUnusualTwoNTOverOneSpade({auction:["1♠","2NT","Pass"],hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{H:rng()<.5,S:rng()<.5}}),
  h=>evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{D:rng()<.5}}),
  h=>evaluateOpenerRebidAfterNewSuit({hand:h,stp:stpValues[Math.floor(rng()*stpValues.length)],stoppers:{D:rng()<.5}})
 ];
 let evaluations=0;
 for(let i=0;i<1000;i++){
  const h=randomHand(rng);
  assert.equal(suits.reduce((n,s)=>n+h[s].length,0),13);
  for(const evaluate of evaluators){
   const result=evaluate(h);
   assert.ok(result&&typeof result==="object");
   if(result.candidates){
    assert.ok(Array.isArray(result.candidates));
    for(const c of result.candidates){
     assert.ok(typeof c.action==="string");
     assert.ok(["candidate","manual_review","excluded"].includes(c.status));
    }
   }
   evaluations++;
  }
 }
 assert.equal(evaluations,13000);
});
