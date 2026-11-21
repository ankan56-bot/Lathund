import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact source auction: 1♠ – 2NT (unusual, 5–5 lower unbid suits) – Pass – ?
 * Under project guardrails, unusual 2NT is not activated; all generated options remain manual review.
 */
export function evaluatePartnerAfterUnusualTwoNTOverOneSpade({auction,hand,stp=null,stoppers={}}){
 const exact=["1♠","2NT","Pass"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])) return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1♠–2NT–Pass–? is recorded."};
 const m=handMetrics(hand),actions=[];
 if(m.hp<=10||(stp!==null&&stp<=10)) actions.push(candidate("3♣","manual_review","COMP_UNUSUAL_1S_2NT_3C_PREF","Preference, 0–10; HP/STP metric unclear. Unusual 2NT remains disabled.",{hp:m.hp,stp}));
 if(m.hp<=10||(stp!==null&&stp<=10)) actions.push(candidate("3♦","manual_review","COMP_UNUSUAL_1S_2NT_3D_PREF","Preference, 0–10; HP/STP metric unclear. Unusual 2NT remains disabled.",{hp:m.hp,stp}));
 if(m.lengths.H>=6&&m.hp>=10) actions.push(candidate("3♥","manual_review","COMP_UNUSUAL_1S_2NT_3H","6+ hearts, 10+ HP; underlying unusual-2NT action not activated.",{hearts:m.lengths.H,hp:m.hp}));
 for(const suit of ["C","D"]){
  const bid=suit==="C"?"4♣":"4♦";
  if(m.lengths[suit]>=3&&stp!==null&&stp>=9&&stp<=11) actions.push(candidate(bid,"manual_review","COMP_UNUSUAL_1S_2NT_4MINOR_SUPPORT","3+ support, 9–11 STP; unusual-2NT action remains disabled.",{suit,support:m.lengths[suit],stp}));
  else if(m.lengths[suit]>=3&&stp===null) actions.push(candidate(bid,"manual_review","COMP_UNUSUAL_1S_2NT_4MINOR_SUPPORT","3+ support; STP needed to verify 9–11; unusual-2NT action remains disabled.",{suit,support:m.lengths[suit],requiredStp:"9–11"}));
  actions.push(candidate(suit==="C"?"5♣":"5♦","manual_review","COMP_UNUSUAL_1S_2NT_5MINOR_SIGNOFF","Source sign-off; unusual-2NT action remains disabled.",{suit}));
 }
 if(stoppers.H===true&&stoppers.S===true) actions.push(candidate("3NT","manual_review","COMP_UNUSUAL_1S_2NT_3NT_SIGNOFF","Sign-off requires good stoppers in both majors; underlying unusual-2NT action remains disabled.",{stoppers:{H:true,S:true}}));
 else if(stoppers.H!==false&&stoppers.S!==false) actions.push(candidate("3NT","manual_review","COMP_UNUSUAL_1S_2NT_3NT_SIGNOFF","Source requires good stoppers in both majors; stopper data incomplete.",{stopperRequired:["H","S"]}));
 return {sequence:"1♠–2NT–Pass–?",handMetrics:m,stp,stoppers,candidates:actions,activation:"manual_review_only"};
}
