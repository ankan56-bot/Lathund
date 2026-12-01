import{hasAce,naturalSuit,pass}from"./shared.js";
export function familyD({state,m,stoppers={}}){const opp=state.calls.find(c=>c.type==="BID"&&c.strain!=="C"&&c.strain!=="NT"&&c.level>=2);
const positive=m.hp>=5||(m.hp<=4&&hasAce(m));if(!positive)return pass("S_D_WEAK_PASS_0_4_NO_ACE");
const suit=naturalSuit(state,m,{minLength:5,minHp:0,ruleId:"S_D_POSITIVE_NATURAL_SUIT"});if(suit)return suit;
if(m.balanced&&opp&&stoppers[opp.strain]===true){const b=lowestLegalBid("NT",state);if(b)return{...b,ruleId:"S_D_POSITIVE_2NT"};}
return{type:"DOUBLE",doubleType:"POSITIVE_RESPONSE",ruleId:"S_D_POSITIVE_RESERVE_DOUBLE"};}