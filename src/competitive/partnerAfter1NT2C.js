import{handMetrics}from"../core/hand.js";
const candidate=(action,ruleId,reason,details={})=>({action,status:"manual_review",ruleId,reason,details});
/** Exact source catalog only: 1NT–2♣–Pass–?; no branch is activated. */
export function evaluatePartnerAfter1NT2C({auction,hand,stp=null}){
 const exact=["1NT","2♣","Pass"];if(!Array.isArray(auction)||auction.length!==3||auction.some((x,i)=>x!==exact[i]))return{status:"unsupported_sequence",candidates:[]};
 const m=handMetrics(hand),actions=[candidate("2♦","COMP_1NT_2C_2D_LONGEST_MAJOR_ASK","Source says 2♦ asks partner to show their longest major; no strength or continuation table is extracted.")];
 for(const s of["H","S"]){const call=s==="H"?"♥":"♠",n=m.lengths[s];if(n<4)continue;
  if(stp===null){actions.push(candidate("2"+call,"COMP_1NT_2C_WEAK_SUPPORT","4+ support shown; source STP band 0–8 cannot be checked and source caveat says possibly 1–3 major cards.",{support:n,requiredStp:"0–8"}));actions.push(candidate("3"+call,"COMP_1NT_2C_INVITATIONAL_SUPPORT","4+ support shown; source STP band 9–11 cannot be checked.",{support:n,requiredStp:"9–11"}));actions.push(candidate("4"+call,"COMP_1NT_2C_GAME_SUPPORT","4+ support shown; source STP band 12+ cannot be checked.",{support:n,requiredStp:"12+"}));}
  else{if(stp<=8)actions.push(candidate("2"+call,"COMP_1NT_2C_WEAK_SUPPORT","Source: 4+ support, 0–8 STP; source caveat retained.",{support:n,stp,caveat:"possibly 1–3 cards in majors"}));if(stp>=9&&stp<=11)actions.push(candidate("3"+call,"COMP_1NT_2C_INVITATIONAL_SUPPORT","Source: 4+ support, 9–11 STP.",{support:n,stp}));if(stp>=12)actions.push(candidate("4"+call,"COMP_1NT_2C_GAME_SUPPORT","Source: 4+ support, 12+ STP.",{support:n,stp}));}
 }
 return{sequence:"1NT–2♣–Pass–?",status:"MANUAL_REVIEW_ONLY",handMetrics:m,stp,candidates:actions,excluded:["Pass","Double","NT bids","cue-bids","minor-suit actions","continuations after 2♦ inquiry: not extracted"]};
}
