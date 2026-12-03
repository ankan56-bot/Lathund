import{handMetrics}from"../core/hand.js";
const candidate=(action,ruleId,reason,details={})=>({action,status:"manual_review",ruleId,reason,details});
/** Exact source example only: 1NT–2♥–Pass–?; catalog remains manual-review only. */
export function evaluatePartnerAfter1NT2H({auction,hand,stp=null}){
 const exact=["1NT","2♥","Pass"];if(!Array.isArray(auction)||auction.length!==3||auction.some((x,i)=>x!==exact[i]))return{status:"unsupported_sequence",candidates:[]};
 const m=handMetrics(hand),actions=[];
 if(m.lengths.S>=5&&m.hp>=10)actions.push(candidate("2♠","COMP_1NT_2H_NEW_SUIT_2S","Source: 5+ spades and 10+ HP.",{spades:m.lengths.S,hp:m.hp}));
 if(m.hp>=11&&m.hp<=13&&m.lengths.H<3)actions.push(candidate("2NT","COMP_1NT_2H_2NT_NO_SUPPORT","Source: no support and 11–13 HP.",{hearts:m.lengths.H,hp:m.hp}));
 for(const s of["C","D"])if(m.lengths[s]>=5&&m.hp>=10)actions.push(candidate(s==="C"?"3♣":"3♦","COMP_1NT_2H_NEW_MINOR","Source: 5+ minor and 10+ HP.",{suit:s,length:m.lengths[s],hp:m.hp}));
 if(m.lengths.H>=3&&stp===null){actions.push(candidate("3♥","COMP_1NT_2H_SUPPORT_3H","3+ heart support; source STP band 8–11 must be supplied.",{hearts:m.lengths.H,requiredStp:"8–11"}));actions.push(candidate("4♥","COMP_1NT_2H_SUPPORT_4H","3+ heart support; source STP threshold 12+ must be supplied.",{hearts:m.lengths.H,requiredStp:"12+"}));}
 else if(m.lengths.H>=3){if(stp>=8&&stp<=11)actions.push(candidate("3♥","COMP_1NT_2H_SUPPORT_3H","Source: 3+ heart support, 8–11 STP.",{hearts:m.lengths.H,stp}));if(stp>=12)actions.push(candidate("4♥","COMP_1NT_2H_SUPPORT_4H","Source: 3+ heart support, 12+ STP.",{hearts:m.lengths.H,stp}));}
 return{sequence:"1NT–2♥–Pass–?",status:"MANUAL_REVIEW_ONLY",handMetrics:m,stp,candidates:actions,excluded:["Pass","Double","unlisted NT calls","cue-bids","4NT special meanings"]};
}
