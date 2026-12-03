import test from "node:test";
import assert from "node:assert/strict";
import { evaluateDirectOvercalls } from "../../src/competitive/directOvercalls.js";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/direct_overcalls_v13_levels.json"),"utf8"));
const hand=(C,D,H,S)=>({C,D,H,S});

test("simple two-level overcalls are not classified as jump overcalls",()=>{
 const h=hand(["A","K","3","4","5","6"],["Q","3","4"],["J","3"],["2","3"]);
 const r=evaluateDirectOvercalls({openingSuit:"S",hand:h});
 assert.ok(r.candidates.some(x=>x.action==="2♣"&&x.ruleId==="COMP_OVERCALL_2LEVEL_NONJUMP"&&x.status==="candidate"));
 assert.ok(!r.candidates.some(x=>x.action==="2♣"&&x.ruleId==="COMP_JUMP_OVERCALL"));
});

test("two-level simple overcall is available after 1-heart opening for lower suits",()=>{
 const h=hand(["2","3","4"],["A","K","Q","J","5","6"],["7","8"],["9","10"]);
 const r=evaluateDirectOvercalls({openingSuit:"H",hand:h});
 assert.ok(r.candidates.some(x=>x.action==="2♦"&&x.ruleId==="COMP_OVERCALL_2LEVEL_NONJUMP"));
});

test("jump overcall at level 2 needs 6 cards and 6-10 HP",()=>{
 const h=hand(["2","3"],["A","Q","3","4","5","6"],["7","8"],["9","10","J"]);
 const r=evaluateDirectOvercalls({openingSuit:"C",hand:h});
 assert.ok(r.candidates.some(x=>x.action==="2♦"&&x.ruleId==="COMP_JUMP_OVERCALL"&&x.details.level===2));
});

test("jump overcall at level 3 needs 7 cards and 6-10 HP",()=>{
 const h=hand(["A","K","Q","3","4","5","6"],["2","3"],["7","8"],["9","10"]);
 const r=evaluateDirectOvercalls({openingSuit:"S",hand:h});
 assert.ok(r.candidates.some(x=>x.action==="3♣"&&x.ruleId==="COMP_JUMP_OVERCALL"&&x.details.level===3));
});

test("jump overcall at level 4 needs 8 cards and 6-10 HP",()=>{
 const h=hand(["2","3"],["A","Q","3","4","5","6","7","8"],["4","5"],["9"]);
 const r=evaluateDirectOvercalls({openingSuit:"S",hand:h});
 assert.ok(r.candidates.some(x=>x.action==="4♦"&&x.ruleId==="COMP_JUMP_OVERCALL"&&x.status==="manual_review"&&x.details.level===4));
});

test("five-card 11+ simple overcall branch remains manual, never candidate",()=>{
 const h=hand(["A","K","Q","J","3"],["A","2","3"],["4","5","6"],["7","8"]);
 const r=evaluateDirectOvercalls({openingSuit:"S",hand:h});
 assert.ok(r.candidates.some(x=>x.action==="2♣"&&x.ruleId==="COMP_OVERCALL_2LEVEL_5CARD_ALTERNATIVE"&&x.status==="manual_review"));
 assert.ok(!r.candidates.some(x=>x.action==="2♣"&&x.status==="candidate"));
});

test("machine-readable direct-overcall level fixtures match evaluator outputs",()=>{
 for(const item of fixture.cases){
  const h=Object.fromEntries(["C","D","H","S"].map(s=>[s,(item.hand[s]||"").split("")]));
  const opening=item.auction[0][1];
  const result=evaluateDirectOvercalls({openingSuit:opening,hand:h});
  const suitSymbols={C:"♣",D:"♦",H:"♥",S:"♠"};
  const call=item.auction[1];
  const displayCall=call.endsWith("NT")?call:call[0]+suitSymbols[call[1]];
  const found=result.candidates.find(x=>x.action===displayCall&&x.ruleId===item.expected.ruleId);
  assert.ok(found,`missing ${item.id} candidate`);
  assert.equal(found.status,item.expected.status,item.id);
  assert.equal(found.details.level,item.expected.level,item.id);
  assert.equal(found.details.jump,item.expected.jump,item.id);
  assert.equal(found.details.hp,item.expected.hp,item.id);
  assert.equal(found.details.suitLength,item.expected.length,item.id);
 }
});

test("randomized direct-overcall candidates are legal, unique and stable-status",()=>{
 const suits=["C","D","H","S"], ranks=["A","K","Q","J","10","9","8","7","6","5","4","3","2"];
 let seed=0x4e534f56;
 const rng=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const symbols={C:"♣",D:"♦",H:"♥",S:"♠"};
 const rank={C:1,D:2,H:3,S:4,NT:5};
 for(let i=0;i<1000;i++){
  const deck=suits.flatMap(s=>ranks.map(r=>({s,r})));
  for(let k=deck.length-1;k>0;k--){const j=Math.floor(rng()*(k+1));[deck[k],deck[j]]=[deck[j],deck[k]];}
  const h={C:[],D:[],H:[],S:[]};
  for(const c of deck.slice(0,13))h[c.s].push(c.r);
  const opening=suits[Math.floor(rng()*4)];
  const result=evaluateDirectOvercalls({openingSuit:opening,hand:h});
  const actions=result.candidates.map(c=>c.action);
  assert.equal(new Set(actions).size,actions.length,"duplicate candidate actions");
  for(const c of result.candidates){
   assert.ok(["candidate","manual_review"].includes(c.status));
   if(c.action==="Pass"||c.action==="X")continue;
   const m=c.action.match(/^(\d+)([♣♦♥♠]|NT)$/);
   assert.ok(m,"invalid contract action "+c.action);
   const level=Number(m[1]), suit=m[2]==="NT"?"NT":Object.keys(symbols).find(s=>symbols[s]===m[2]);
   assert.ok(level*5+rank[suit]>5+rank[opening],"illegal "+c.action+" over 1"+symbols[opening]);
  }
 }
});
