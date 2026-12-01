import{opponentBid,naturalSuit,pass}from"./shared.js";
export function familyC({state,m}){const opp=opponentBid(state);if(opp?.strain==="NT"&&opp.level===1&&m.hp>=10)return{type:"DOUBLE",doubleType:"PENALTY",ruleId:"S_C_PENALTY_DOUBLE_10_PLUS"};
const c=naturalSuit(state,m,{minLength:6,minHp:6,ruleId:"S_C_NATURAL_SIX_CARD"});return c||pass("S_C_CONSERVATIVE_PASS");}