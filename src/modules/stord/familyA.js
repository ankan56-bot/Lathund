import{SUITS,ORDER}from"../../core/hand.js";import{lowestLegalBid}from"../../core/bids.js";import{side}from"../../core/auction.js";
/* Family A: natural suit overcall. Only source-defined thresholds are activated. */
export function familyA({state,m}){const opening=state.firstContract;
 const over=state.calls.map((c,i)=>({c,seat:state.callSeats[i]})).find(x=>x.c.type==="BID"&&side(x.seat)!==side(state.firstContractSeat)&&x.c.strain!=="NT");
 if(!over)return{type:"PASS",ruleId:"S_A_NO_NATURAL_OVERCall"};
 const opp=over.c,exact=opening.strain==="H"&&opening.level===1&&opp.strain==="S"&&opp.level===1,candidates=[];
 if(exact){for(const s of["C","D"]){const b=lowestLegalBid(s,state),n=m.lengths[s];if(b?.level===2&&((n>=6&&m.hp>=10)||(n>=4&&m.hp>=11)))candidates.push({...b,ruleId:"S_A_1H_1S_NATURAL_MINOR"});}
  if(candidates.length){candidates.sort((a,b)=>m.lengths[b.strain]-m.lengths[a.strain]||ORDER[a.strain]-ORDER[b.strain]);return candidates[0];}
  if(m.hp>=8)return{type:"DOUBLE",doubleType:"NEGATIVE",ruleId:"S_A_1H_1S_NEGATIVE_DOUBLE"};
 }
 const unbidMajors=["H","S"].filter(s=>!state.calls.some(c=>c.type==="BID"&&c.strain===s));
 const doubleMin=opp.level===2?8:opp.level===3?11:null;
 if(doubleMin!==null&&m.hp>=doubleMin&&unbidMajors.some(s=>m.lengths[s]>=4)){
  const exactlyFour=unbidMajors.some(s=>m.lengths[s]===4);
  const fivePlus=unbidMajors.some(s=>m.lengths[s]>=5);
  if(exactlyFour&&!fivePlus)return{type:"DOUBLE",doubleType:"NEGATIVE",ruleId:"S_A_NEGATIVE_DOUBLE_4_CARD_MAJOR"};
 }
 for(const s of SUITS.filter(s=>s!==opening.strain&&s!==opp.strain)){const b=lowestLegalBid(s,state);if(!b)continue;const n=m.lengths[s];
  if(b.level===1&&n>=4&&m.hp>=6)candidates.push({...b,ruleId:"S_A_NEW_SUIT_1LEVEL"});
  if(b.level===2&&((n>=6&&m.hp>=10)||(n>=4&&m.hp>=11)))candidates.push({...b,ruleId:"S_A_NEW_SUIT_2LEVEL"});
  if(b.level===3&&n>=4&&m.hp>=11)candidates.push({...b,ruleId:"S_A_NEW_SUIT_3LEVEL"});
 }
 if(candidates.length){candidates.sort((a,b)=>m.lengths[b.strain]-m.lengths[a.strain]||ORDER[a.strain]-ORDER[b.strain]||a.level-b.level);return candidates[0];}
 return{type:"PASS",ruleId:"S_A_PASS_CONSERVATIVE"};
}