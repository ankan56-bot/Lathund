import{ORDER}from"../../core/hand.js";import{lowestLegalBid}from"../../core/bids.js";
/* STÖRD family A: exact 1H-(1S)-? vertical slice only. */
export function familyA({state,m}){
 const opening=state.firstContract;
 const over=state.calls.map((c,i)=>({c,seat:state.callSeats[i]})).find(x=>x.c.type==="BID"&&x.seat!==state.firstContractSeat&&x.c.strain!=="NT");
 if(!over||opening.strain!=="H"||opening.level!==1||over.c.strain!=="S"||over.c.level!==1)
  return{type:"PASS",ruleId:"S_A_UNIMPLEMENTED_SEQUENCE_FALLBACK"};
 const candidates=[];
 // Source priority: in 1H-(1S), natural 2C/2D with the documented two-level
 // strength and length take priority over a negative double.
 for(const s of["C","D"]){const b=lowestLegalBid(s,state),n=m.lengths[s];if(b?.level===2&&((n>=6&&m.hp>=10)||(n>=4&&m.hp>=11)))candidates.push({...b,ruleId:"S_A_1H_1S_NATURAL_MINOR"});}
 if(candidates.length){candidates.sort((a,b)=>m.lengths[b.strain]-m.lengths[a.strain]||ORDER[a.strain]-ORDER[b.strain]);return candidates[0];}
 // If the natural minor action does not apply, 8+ HP shows minor interest by negative double.
 if(m.hp>=8)return{type:"DOUBLE",doubleType:"NEGATIVE",ruleId:"S_A_1H_1S_NEGATIVE_DOUBLE"};
 return{type:"PASS",ruleId:"S_A_1H_1S_PASS"};
}