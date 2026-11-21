import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact source sequence: 1♠ – 2♦ – Pass – ? */
export function evaluatePartnerAfterTwoLevelOvercall({auction,hand,stp=null,stoppers={}}){
 const exact=["1♠","2♦","Pass"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])) return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1♠–2♦–Pass–? is implemented."};
 const m=handMetrics(hand),actions=[];
 if((m.hp<=9)||(stp!==null&&stp<=9)) actions.push(candidate("Pass","manual_review","COMP_RESP_1S_2D_PASS","Source says 0–9 HP/STP; the governing metric is ambiguous.",{hp:m.hp,stp}));
 if(m.lengths.H>=5&&m.hp>=10) actions.push(candidate("2♥","candidate","COMP_RESP_1S_2D_2H","5+ hearts, 10+ HP.",{hp:m.hp,hearts:m.lengths.H}));
 if(m.hp>=10) actions.push(candidate("2♠","candidate","COMP_RESP_1S_2D_2S_CUE","Forcing cue-bid, 10+ HP.",{hp:m.hp}));
 if(m.hp>=10&&m.hp<=12){
  if(stoppers.S===true) actions.push(candidate("2NT","candidate","COMP_RESP_1S_2D_2NT_10_12","Spade stopper, 10–12 HP.",{hp:m.hp,stopper:"S"}));
  else if(stoppers.S!==false) actions.push(candidate("2NT","manual_review","COMP_RESP_1S_2D_2NT_10_12","Strength fits; spade stopper not supplied.",{hp:m.hp,stopperRequired:"S"}));
 }
 if(m.lengths.C>=5&&m.hp>=10) actions.push(candidate("3♣","candidate","COMP_RESP_1S_2D_3C","5+ clubs, 10+ HP.",{hp:m.hp,clubs:m.lengths.C}));
 if(m.lengths.D>=3&&stp!==null&&stp>=8&&stp<=11) actions.push(candidate("3♦","candidate","COMP_RESP_1S_2D_3D_SUPPORT","3+ diamond support, 8–11 STP.",{diamonds:m.lengths.D,stp}));
 else if(m.lengths.D>=3&&stp===null) actions.push(candidate("3♦","manual_review","COMP_RESP_1S_2D_3D_SUPPORT","3+ diamond support; STP required to verify 8–11.",{diamonds:m.lengths.D,requiredStp:"8–11"}));
 if(m.hp>=13&&m.hp<=16){
  if(stoppers.S===true) actions.push(candidate("3NT","candidate","COMP_RESP_1S_2D_3NT_13_16","Spade stopper, 13–16 HP.",{hp:m.hp,stopper:"S"}));
  else if(stoppers.S!==false) actions.push(candidate("3NT","manual_review","COMP_RESP_1S_2D_3NT_13_16","Strength fits; spade stopper not supplied.",{hp:m.hp,stopperRequired:"S"}));
 }
 return {sequence:"1♠–2♦–Pass–?",handMetrics:m,stp,stoppers,candidates:actions};
}
