import{opponentBid,naturalSuit,pass}from"./shared.js";import{lowestLegalBid}from"../../../core/bids.js";
export function familyE({state,m,stp}){const opp=opponentBid(state);if(!opp)return pass("S_E_PASS");
const natural=naturalSuit(state,m,{minLength:6,minHp:15,ruleId:"S_E_FORCING_NEW_SUIT"});if(natural)return natural;
if(opp.level===2&&stp!=null&&stp>=17){const b=lowestLegalBid("NT",state);if(b)return{...b,ruleId:"S_E_STENBERG_17_STP"};}
return pass("S_E_CONSERVATIVE_PASS");}