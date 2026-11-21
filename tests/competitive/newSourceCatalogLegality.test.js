import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root=process.cwd();
const catalogs=[
 "tests/fixtures/mothand/weak_preempt_2d_2s_context_mapping.json",
 "tests/fixtures/mothand/interference_over_1nt_2d_2s.json",
 "tests/fixtures/mothand/response_after_preempt_overcall_3d_3h.json",
 "tests/fixtures/mothand/defense_vs_3_4_level_preempts_legal_windows.json",
 "tests/fixtures/mothand/partner_response_after_1nt_2c.json",
 "tests/fixtures/mothand/repeated_takeout_double_trigger_boundary.json"
].map(p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8")));


const exactLegalWindows={
 "3C":["3D","3H","3S","3NT","4C","4D","4H","4S","4NT"],
 "3D":["3H","3S","3NT","4C","4D","4H","4S","4NT"],
 "3H":["3S","3NT","4C","4D","4H","4S","4NT"],
 "3S":["3NT","4C","4D","4H","4S","4NT"],
 "4C":["4D","4H","4S","4NT","5C","5D","5H","5S","5NT"],
 "4D":["4H","4S","4NT","5C","5D","5H","5S","5NT"],
 "4H":["4S","4NT","5C","5D","5H","5S","5NT"],
 "4S":["4NT","5C","5D","5H","5S","5NT"]
};

const rank=call=>{
 const m=call.match(/^([1-7])(C|D|H|S|NT)$/);
 if(!m)return null;
 const suitOrder={C:0,D:1,H:2,S:3,NT:4};
 return Number(m[1])*5+suitOrder[m[2]];
};
const highest=auction=>auction.filter(x=>rank(x)!==null).map(rank).reduce((a,b)=>Math.max(a,b),0);

test("new source catalogs contain unique candidate calls and no below-contract candidates",()=>{
 for(const catalog of catalogs){
  for(const context of (catalog.contexts||[catalog])){
   if(context.opening&&context.calls){
    assert.deepEqual(context.calls.map(x=>x.bid),["Pass","X",...exactLegalWindows[context.opening]],"legal window mismatch for "+context.opening);
   }
   const auction=context.auction||context.sequence||(context.opening?[context.opening]:catalog.auction);
   if(!auction)continue;
   const current=highest(auction);
   const bids=(context.candidates||context.calls||[]).filter(x=>x.status==="manual_review").map(x=>x.bid);
   assert.equal(new Set(bids).size,bids.length,"duplicate candidate calls in "+JSON.stringify(auction));
   for(const bid of bids){
    const candidateRank=rank(bid);
    if(candidateRank!==null)assert.ok(candidateRank>current,bid+" is not above the current contract in "+JSON.stringify(auction));
   }
  }
 }
});
