import{SUITS}from"../../../core/hand.js";import{lowestLegalBid}from"../../../core/bids.js";import{pass}from"./shared.js";
export function familyH({state,m,stoppers={}}){
 const opp=state.calls.find(c=>c.type==="BID"&&c.strain!=="NT");
 if(state.calls.some(c=>c.type==="DOUBLE")&&!opp){
  if(m.hp>=8)return{type:"REDOUBLE",ruleId:"S_H_RED0UBLE_8_PLUS"};
  const suit=SUITS.find(s=>m.lengths[s]>=5),b=suit?lowestLegalBid(suit,state):null;
  if(b&&b.level===2&&m.hp<=7)return{...b,ruleId:"S_H_1NT_X_NATURAL_FIVE_CARD"};
  return pass("S_H_1NT_X_PASS_0_7");
 }
 if(opp&&opp.level===2){
  const unbidMajor=["H","S"].some(s=>s!==opp.strain&&m.lengths[s]>=4);
  if(m.hp>=7&&unbidMajor)return{type:"DOUBLE",doubleType:"NEGATIVE",ruleId:"S_H_NEGATIVE_DOUBLE_7_PLUS"};
  for(const s of SUITS.filter(s=>s!==opp.strain)){
   const b=lowestLegalBid(s,state),n=m.lengths[s];if(!b)continue;
   if(b.level===2&&n>=5&&m.hp>=5&&m.hp<=8)return{...b,ruleId:"S_H_WEAK_FIVE_CARD_SUIT"};
   if(b.level===3&&n>=5&&m.hp>=10)return{...b,ruleId:"S_H_FORCING_THREE_LEVEL_SUIT"};
   if(b.level===4&&["H","S"].includes(s)&&n>=6)return{...b,ruleId:"S_H_FOUR_LEVEL_MAJOR"};
  }
  const lebensohl=lowestLegalBid("NT",state);if(lebensohl?.level===2&&m.balanced)return{...lebensohl,ruleId:"S_H_LEBENSOHL_2NT"};
  const gameNt=lowestLegalBid("NT",state);if(gameNt?.level===3&&m.hp>=10&&m.hp<=15&&stoppers[opp.strain]===true)return{...gameNt,ruleId:"S_H_DIRECT_3NT_WITH_HOLD"};
 }
 return pass("S_H_CONSERVATIVE_PASS");
}