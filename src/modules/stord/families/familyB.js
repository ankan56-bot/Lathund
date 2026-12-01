import{naturalSuit,pass}from"./shared.js";
export function familyB({state,m}){const redouble=state.calls.some(c=>c.type==="DOUBLE");if(redouble&&m.hp>=10)return{type:"REDOUBLE",ruleId:"S_B_RED0UBLE_10_PLUS",doubleType:"PENALTY_INTEREST"};
const c=naturalSuit(state,m,{minLength:5,minHp:10,ruleId:"S_B_NATURAL_AFTER_TAKEOUT_DOUBLE"});return c||pass("S_B_CONSERVATIVE_PASS");}