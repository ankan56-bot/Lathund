import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact balancing sequence: 1♥ – Pass – Pass – ? */
export function evaluateBalancingAfterOneHeart({auction,hand,stoppers={}}){
 const exact=["1♥","Pass","Pass"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])){
  return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1♥–Pass–Pass–? is implemented."};
 }
 const m=handMetrics(hand),actions=[];
 if(m.lengths.S>=5&&m.hp>=8&&m.hp<=14) actions.push(candidate("1♠","candidate","COMP_BAL_1S","Source: 5+ spades, 8–14 HP in balancing position.",{hp:m.hp,spades:m.lengths.S}));
 if(m.balanced&&m.hp>=12&&m.hp<=14) actions.push(candidate("1NT","candidate","COMP_BAL_1NT","Source: balanced, 12–14 HP.",{hp:m.hp,shape:m.lengths}));
 for(const suit of ["C","D"]){
  if(m.lengths[suit]>=6&&m.hp>=8&&m.hp<=14) actions.push(candidate(suit==="C"?"2♣":"2♦","candidate","COMP_BAL_2LEVEL_MINOR","Source: 6+ minor, 8–14 HP.",{hp:m.hp,length:m.lengths[suit]}));
  if(m.lengths[suit]>=7&&m.hp>=12&&m.hp<=14) actions.push(candidate(suit==="C"?"3♣":"3♦","manual_review","COMP_BAL_3LEVEL_MINOR","Source: 7-card minor, 12–14 HP overlaps the 6+ minor 2-level band; level priority is not specified.",{hp:m.hp,length:m.lengths[suit]}));
 }
 if(m.lengths.S>=6&&m.hp>=12&&m.hp<=14) actions.push(candidate("2♠","candidate","COMP_BAL_2S","Source: 6 spades, 12–14 HP.",{hp:m.hp,spades:m.lengths.S}));
 if(m.lengths.S>=7&&m.hp>=12&&m.hp<=14) actions.push(candidate("3♠","manual_review","COMP_BAL_3S","Source: 7 spades, 12–14 HP overlaps the 6+ spade 2-level band; level priority is not specified.",{hp:m.hp,spades:m.lengths.S}));
 if(m.balanced&&m.hp>=19&&m.hp<=21){
  if(stoppers.H===true) actions.push(candidate("2NT","candidate","COMP_BAL_2NT","Source: balanced, heart stopper, 19–21 HP.",{hp:m.hp,stopper:"H"}));
  else if(stoppers.H!==false) actions.push(candidate("2NT","manual_review","COMP_BAL_2NT","HP/shape fit; heart stopper not supplied.",{hp:m.hp,stopperRequired:"H"}));
 }
 // Source branches are not sufficiently resolved to activate these calls.
 const unbid=["C","D","S"];
 if(m.hp>=9&&m.hp<=14&&unbid.every(s=>m.lengths[s]>=3)) actions.push(candidate("X","manual_review","COMP_BAL_DOUBLE_9_14","Source branch A: approx. 9–14 HP and 3+ cards in unbid suits; source wording/context needs validation.",{hp:m.hp,lengths:m.lengths}));
 if(m.hp>=15) actions.push(candidate("X","manual_review","COMP_BAL_DOUBLE_15_PLUS","Source branch B: 15+ HP; exact shape/context not specified.",{hp:m.hp,lengths:m.lengths}));
 if(m.lengths.S>=5&&m.lengths.C>=5&&m.hp>=11||m.lengths.S>=5&&m.lengths.D>=5&&m.hp>=11) actions.push(candidate("2♥","manual_review","COMP_BAL_2H_55","Source describes 5–5 spades and a minor, 11+ HP; exact cue-bid meaning needs validation.",{hp:m.hp,spades:m.lengths.S,clubs:m.lengths.C,diamonds:m.lengths.D}));
 return {sequence:"1♥–Pass–Pass–?",handMetrics:m,stoppers,candidates:actions};
}
