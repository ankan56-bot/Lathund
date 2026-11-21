import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact sequence: 1♦ – X – 1♥ – ? (opener's partner responding after takeout double). */
export function evaluateOpenerPartnerAfterTakeoutDouble({auction,hand,stp=null,stoppers={}}){
 const exact=["1♦","X","1♥"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])){
  return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1♦–X–1♥–? is implemented."};
 }
 const m=handMetrics(hand),actions=[candidate("Pass","candidate","COMP_OPENER_PARTNER_PASS","Source permits pass in this exact sequence.")];
 if(m.lengths.S>=4&&m.hp>=6&&m.hp<=10) actions.push(candidate("1♠","candidate","COMP_OPENER_PARTNER_1S_4_6_10","4-card spade suit and 6–10 HP.",{hp:m.hp,spades:m.lengths.S}));
 if(m.balanced&&m.hp>=6&&m.hp<=10){
  if(stoppers.D===true) actions.push(candidate("1NT","candidate","COMP_OPENER_PARTNER_1NT_6_10","Balanced, diamond stopper, 6–10 HP.",{hp:m.hp,stopper:"D"}));
  else if(stoppers.D!==false) actions.push(candidate("1NT","manual_review","COMP_OPENER_PARTNER_1NT_6_10","Balanced and strength fit; diamond stopper not supplied.",{hp:m.hp,stopperRequired:"D"}));
 }
 if(m.lengths.C>=5&&stp!==null&&stp>=6&&stp<=9) actions.push(candidate("2♣","candidate","COMP_OPENER_PARTNER_2C_5_6_10","5+ clubs, 6–9 STP; the source's 10-point overlap with 3♣ is kept manual.",{clubs:m.lengths.C,stp}));
 else if(m.lengths.C>=5&&stp===10) actions.push(candidate("2♣","manual_review","COMP_OPENER_PARTNER_2C_5_6_10","10 STP overlaps source 3♣ band; priority is unresolved.",{clubs:m.lengths.C,stp,conflict:"2♣ 6–10 vs 3♣ 10–12"}));
 else if(m.lengths.C>=5&&stp===null) actions.push(candidate("2♣","manual_review","COMP_OPENER_PARTNER_2C_5_6_10","5+ clubs; STP required to verify 6–10.",{clubs:m.lengths.C,requiredStp:"6–10"}));
 if(m.lengths.S>=5&&stp!==null&&stp>=6&&stp<=10) actions.push(candidate("2♠","candidate","COMP_OPENER_PARTNER_2S_5_6_10","5+ spades, 6–10 STP.",{spades:m.lengths.S,stp}));
 else if(m.lengths.S>=5&&stp===null) actions.push(candidate("2♠","manual_review","COMP_OPENER_PARTNER_2S_5_6_10","5+ spades; STP required to verify 6–10.",{spades:m.lengths.S,requiredStp:"6–10"}));
 if(m.lengths.C>=5&&stp!==null&&stp>=11&&stp<=12) actions.push(candidate("3♣","candidate","COMP_OPENER_PARTNER_3C_5_10_12","5+ clubs, 11–12 STP; the source's 10-point overlap with 2♣ is kept manual.",{clubs:m.lengths.C,stp}));
 else if(m.lengths.C>=5&&stp===10) actions.push(candidate("3♣","manual_review","COMP_OPENER_PARTNER_3C_5_10_12","10 STP overlaps source 2♣ band; priority is unresolved.",{clubs:m.lengths.C,stp,conflict:"2♣ 6–10 vs 3♣ 10–12"}));
 else if(m.lengths.C>=5&&stp===null) actions.push(candidate("3♣","manual_review","COMP_OPENER_PARTNER_3C_5_10_12","5+ clubs; STP required to verify 10–12.",{clubs:m.lengths.C,requiredStp:"10–12"}));
 if(m.lengths.S>=5&&stp!==null&&stp>=11&&stp<=12) actions.push(candidate("3♠","candidate","COMP_OPENER_PARTNER_3S_5_11_12","5+ spades, 11–12 STP.",{spades:m.lengths.S,stp}));
 else if(m.lengths.S>=5&&stp===null) actions.push(candidate("3♠","manual_review","COMP_OPENER_PARTNER_3S_5_11_12","5+ spades; STP required to verify 11–12.",{spades:m.lengths.S,requiredStp:"11–12"}));
 return {sequence:"1♦–X–1♥–?",handMetrics:m,stp,stoppers,candidates:actions};
}
