import{SUITS}from"../../../core/hand.js";import{lowestLegalBid}from"../../../core/bids.js";import{pass}from"./shared.js";
export function familyH({state,m,stoppers={}}){const opp=state.calls.find(c=>c.type==="BID"&&c.strain!=="NT");
if(state.calls.some(c=>c.type==="DOUBLE")&&!opp){if(m.hp>=8)return{type:"REDOUBLE",ruleId:"S_H_RED0UBLE_8_PLUS"};const suit=SUITS.find(s=>m.lengths[s]>=5);if(suit&&m.hp<=7)return{type:"BID",level:2,strain:suit,ruleId:"S_H_1NT_X_NATURAL_FIVE_CARD"};return pass("S_H_1NT_X_PASS_0_7");}
if(opp&&opp.level===2){const unbidMajor=["H","S"].some(s=>s!==opp.strain&&m.lengths[s]>=4);if(m.hp>=7&&unbidMajor)return{type:"DOUBLE",doubleType:"NEGATIVE",ruleId:"S_H_NEGATIVE_DOUBLE_7_PLUS"};
const suit=SUITS.find(s=>s!==opp.strain&&m.lengths[s]>=5);if(suit&&m.hp>=5&&m.hp<=8){const b=lowestLegalBid(suit,state);if(b&&b.level===3)return{...b,ruleId:"S_H_WEAK_FIVE_CARD_SUIT"};}
if(m.balanced)const b=lowestLegalBid("NT",state);if(b?.level===2)return{...b,ruleId:"S_H_LEBENSOHL_2NT"};
if(m.hp>=10&&stoppers[opp.strain]===true)const b=lowestLegalBid("NT",state);if(b?.level===3)return{...b,ruleId:"S_H_DIRECT_3NT_WITH_HOLD"};
}
return pass("S_H_CONSERVATIVE_PASS");}