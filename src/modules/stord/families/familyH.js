import{SUITS}from"../../../core/hand.js";import{lowestLegalBid}from"../../../core/bids.js";import{side}from"../../../core/auction.js";import{pass}from"./shared.js";
export function familyH({state,m,stoppers={}}){
 const opp=state.calls.find(c=>c.type==="BID"&&c.strain!=="NT");
 // Lebensohl continuation: after 1NT-(2X)-2NT-(Pass), opener must complete 3C.
 const tail=state.calls.slice(-2);
 if(tail.length===2&&tail[0].type==="BID"&&tail[0].level===2&&tail[0].strain==="NT"&&tail[1].type==="PASS"&&side(state.nextSeat)===side(state.firstContractSeat)){
  const b=lowestLegalBid("C",state);if(b?.level===3)return{...b,ruleId:"S_H_LEBENSOHL_FORCED_3C"};
 }
 // Responder's slow continuation after 1NT-(2H)-2NT-(Pass)-3C-(Pass)-?
 if(tail.length===2&&tail[0].type==="BID"&&tail[0].level===3&&tail[0].strain==="C"&&tail[1].type==="PASS"&&side(state.nextSeat)!==side(state.firstContractSeat)){
  if(m.lengths.C>=6)return pass("S_H_LEBENSOHL_PASS_SIX_CLUBS");
  const d=lowestLegalBid("D",state);if(d?.level===3&&m.lengths.D>=6&&m.hp>=5&&m.hp<=8)return{...d,ruleId:"S_H_LEBENSOHL_3D"};
  const s=lowestLegalBid("S",state);if(s?.level===3&&m.lengths.S>=5&&m.hp>=8&&m.hp<=9)return{...s,ruleId:"S_H_LEBENSOHL_3S"};
  const nt=lowestLegalBid("NT",state);if(nt?.level===3&&m.hp>=10&&m.hp<=15&&opp&&stoppers[opp.strain]===false)return{...nt,ruleId:"S_H_LEBENSOHL_SLOW_3NT_WITHOUT_HOLD"};
  return pass("S_H_LEBENSOHL_NO_DEFINED_CONTINUATION");
 }
 if(state.calls.some(c=>c.type==="DOUBLE")&&!opp){
  if(m.hp>=8)return{type:"REDOUBLE",ruleId:"S_H_REDOUBLE_8_PLUS"};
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
  const gameNt=lowestLegalBid("NT",state);if(gameNt?.level===3&&m.hp>=10&&m.hp<=15&&stoppers[opp.strain]===true)return{...gameNt,ruleId:"S_H_DIRECT_3NT_WITH_HOLD"};
  const lebensohl=lowestLegalBid("NT",state);if(lebensohl?.level===2)return{...lebensohl,ruleId:"S_H_LEBENSOHL_2NT"};
 }
 return pass("S_H_CONSERVATIVE_PASS");
}