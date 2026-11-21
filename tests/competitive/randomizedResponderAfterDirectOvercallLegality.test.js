import test from "node:test";
import assert from "node:assert/strict";
import { evaluateResponseToDirectOvercall } from "../../src/competitive/responsesAfterOvercall.js";

const suits=["C","D","H","S"],ranks=["A","K","Q","J","10","9","8","7","6","5","4","3","2"];
const rankBid=b=>{
 const m=b.match(/^([1-7])([♣♦♥♠]|NT)$/);if(!m)return null;
 const order={"♣":0,"♦":1,"♥":2,"♠":3,"NT":4};
 return Number(m[1])*5+order[m[2]];
};
function rng(seed){let x=seed>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};}
function hand(random){const deck=suits.flatMap(s=>ranks.map(r=>({s,r})));for(let i=deck.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}const h={C:[],D:[],H:[],S:[]};for(const c of deck.slice(0,13))h[c.s].push(c.r);return h;}

test("randomized direct-overcall responder candidates remain unique and auction-legal",()=>{
 const random=rng(0x44524f31);
 for(let i=0;i<1000;i++){
  const h=hand(random),stp=[null,0,5,8,10,12,13,16,20,24,30][Math.floor(random()*11)];
  const result=evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand:h,stp,stoppers:{D:random()<.5}});
  const bids=result.candidates.map(c=>c.action);
  assert.equal(new Set(bids).size,bids.length,"duplicate bid generated");
  for(const bid of bids){const r=rankBid(bid);if(r!==null)assert.ok(r>9,bid+" not above 1H");}
 }
});
