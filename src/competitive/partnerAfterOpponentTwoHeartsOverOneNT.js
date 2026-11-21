import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact sequence: 1NT – 2♥ (opponent) – Pass – ? */
export function evaluatePartnerAfterOpponentTwoHeartsOverOneNT({auction,hand,stp=null}){
 const exact=["1NT","2♥","Pass"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])) return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1NT–2♥–Pass–? is implemented."};
 const m=handMetrics(hand),actions=[candidate("Pass","candidate","COMP_VS_1NT_2H_PASS","Pass is available in this exact sequence.")];
 if(m.lengths.S>=5&&m.hp>=10) actions.push(candidate("2♠","candidate","COMP_VS_1NT_2H_2S","5+ spades, 10+ HP.",{spades:m.lengths.S,hp:m.hp}));
 for(const suit of ["C","D"]){
  const bid=suit==="C"?"3♣":"3♦";
  if(m.lengths[suit]>=5&&m.hp>=10) actions.push(candidate(bid,"candidate","COMP_VS_1NT_2H_NEW_MINOR","5+ cards, 10+ HP.",{suit,length:m.lengths[suit],hp:m.hp}));
 }
 if(m.hp>=11&&m.hp<=13&&m.lengths.H<3) actions.push(candidate("2NT","manual_review","COMP_VS_1NT_2H_2NT_NO_SUPPORT","11–13 HP and fewer than 3 hearts; source's 'no support' definition is not explicit.",{hp:m.hp,hearts:m.lengths.H}));
 if(m.lengths.H>=3&&stp!==null&&stp>=8&&stp<=11) actions.push(candidate("3♥","candidate","COMP_VS_1NT_2H_3H_SUPPORT","3+ heart support, 8–11 STP.",{hearts:m.lengths.H,stp}));
 else if(m.lengths.H>=3&&stp===null) actions.push(candidate("3♥","manual_review","COMP_VS_1NT_2H_3H_SUPPORT","3+ heart support; STP required to verify 8–11.",{hearts:m.lengths.H,requiredStp:"8–11"}));
 if(m.lengths.H>=3&&stp!==null&&stp>=12) actions.push(candidate("4♥","candidate","COMP_VS_1NT_2H_4H_SUPPORT","3+ heart support, 12+ STP.",{hearts:m.lengths.H,stp}));
 else if(m.lengths.H>=3&&stp===null) actions.push(candidate("4♥","manual_review","COMP_VS_1NT_2H_4H_SUPPORT","3+ heart support; STP required to verify 12+.",{hearts:m.lengths.H,requiredStp:"12+"}));
 return {sequence:"1NT–2♥–Pass–?",handMetrics:m,stp,candidates:actions};
}
