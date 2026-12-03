import{SUITS}from"../../../core/hand.js";
import{lowestLegalBid}from"../../../core/bids.js";import{side}from"../../../core/auction.js";
export const opponentBid=(state)=>state.calls.map((c,i)=>({call:c,seat:state.callSeats[i]})).find(x=>x.call.type==="BID"&&side(x.seat)!==side(state.firstContractSeat))?.call||null;
export const hasAce=m=>m.suits.C.includes("A")||m.suits.D.includes("A")||m.suits.H.includes("A")||m.suits.S.includes("A");
export const naturalSuit=(state,m,{minLength=5,minHp=0,suits=SUITS,ruleId="STORD_NATURAL"}={})=>{
 const cs=[];for(const s of suits){const b=lowestLegalBid(s,state);if(b&&m.lengths[s]>=minLength&&m.hp>=minHp)cs.push({...b,ruleId});}
 cs.sort((a,b)=>m.lengths[b.strain]-m.lengths[a.strain]);return cs[0]||null;
};
export const pass=ruleId=>({type:"PASS",ruleId});
