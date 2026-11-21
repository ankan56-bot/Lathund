import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact source sequence: 1♥ – 2♥ (two-suited cue) – Pass – ? */
export function evaluatePartnerAfterTwoSuitCueOverOneHeart({auction,hand,stp=null}){
 const exact=["1♥","2♥","Pass"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])) return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1♥–2♥–Pass–? is implemented."};
 const m=handMetrics(hand),actions=[];
 if(m.hp<=10||(stp!==null&&stp<=10)) actions.push(candidate("2♠","manual_review","COMP_CUE_1H_2H_2S_PREF","Preference, 0–10; source does not clarify HP vs STP metric.",{hp:m.hp,stp}));
 else if(stp===null) actions.push(candidate("2♠","manual_review","COMP_CUE_1H_2H_2S_PREF","HP is above 10, but source metric is ambiguous and STP is not supplied; STP-based preference cannot be excluded.",{hp:m.hp,requiredMetric:"HP or STP 0–10"}));
 actions.push(candidate("2NT","candidate","COMP_CUE_1H_2H_2NT_ASK","Asks partner to show the lower suit."));
 if(m.lengths.S>=3&&stp!==null&&stp>=8&&stp<=10) actions.push(candidate("3♠","candidate","COMP_CUE_1H_2H_3S_SUPPORT","3+ spade support, 8–10 STP.",{spades:m.lengths.S,stp}));
 else if(m.lengths.S>=3&&stp===null) actions.push(candidate("3♠","manual_review","COMP_CUE_1H_2H_3S_SUPPORT","3+ spade support; STP required to verify 8–10.",{spades:m.lengths.S,requiredStp:"8–10"}));
 if(m.lengths.S>=3&&stp!==null&&stp>=11) actions.push(candidate("4♠","candidate","COMP_CUE_1H_2H_4S_SUPPORT","3+ spade support, 11+ STP.",{spades:m.lengths.S,stp}));
 else if(m.lengths.S>=3&&stp===null) actions.push(candidate("4♠","manual_review","COMP_CUE_1H_2H_4S_SUPPORT","3+ spade support; STP required to verify 11+.",{spades:m.lengths.S,requiredStp:"11+"}));
 return {sequence:"1♥–2♥–Pass–?",handMetrics:m,stp,candidates:actions};
}
