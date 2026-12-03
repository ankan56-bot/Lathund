import{SUITS,ORDER}from"../../core/hand.js";import{lowestLegalBid,bidValue}from"../../core/bids.js";import{supportPoints}from"../../core/points.js";
const legal=(b,state)=>b&&(!state.lastContract||bidValue(b)>bidValue(state.lastContract));
function raise({state,m,openingSuit}){const sp=supportPoints(m,openingSuit,4).stp;if(sp==null)return null;const level=sp>=13?2:sp>=11?3:sp>=6?2:null;if(level===null)return{type:"PASS",ruleId:"O14_SUPPORT_0_5_STP"};if(sp>=13)return{type:"BID",level:2,strain:"NT",ruleId:"O14_STENBERG_13_PLUS_STP"};const target=level===2?2:3;return{type:"BID",level:target,strain:openingSuit,ruleId:sp>=11?"O14_DOUBLE_RAISE_11_12_STP":"O14_SIMPLE_RAISE_6_10_STP"};}
function chooseSuit(candidates){const max=Math.max(...candidates.map(x=>x.length));const ties=candidates.filter(x=>x.length===max);if(ties.length===1)return ties[0].suit;if(max===4)return ties.sort((a,b)=>ORDER[a.suit]-ORDER[b.suit])[0].suit;if(max===5)return ties.sort((a,b)=>ORDER[b.suit]-ORDER[a.suit])[0].suit;return ties.sort((a,b)=>ORDER[b.suit]-ORDER[a.suit])[0].suit;}
export function firstResponseAfterOneSuit({state,m}){const openingSuit=state.firstContract.strain,major=["H","S"].includes(openingSuit),support=m.lengths[openingSuit]>=4;
 if(major&&support){const r=raise({state,m,openingSuit});if(r)return r;}
 // Weak jump to three: seven cards, two of A/K/Q, 5-9 HP, not opener's suit.
 const weak7=SUITS.filter(s=>s!==openingSuit&&m.lengths[s]>=7&&m.hp>=5&&m.hp<=9&&m.suits[s].filter(r=>["A","K","Q"].includes(r)).length>=2).map(s=>({suit:s,length:m.lengths[s]}));
 if(weak7.length){const s=chooseSuit(weak7),b={type:"BID",level:3,strain:s};if(legal(b,state))return{...b,ruleId:"O14_WEAK_JUMP_7_CARD"};}
 // Weak jump to two: exactly six cards in a suit which is biddable at the one level.
 const weak6=SUITS.filter(s=>s!==openingSuit&&m.lengths[s]===6&&m.hp>=4&&m.hp<=8&&lowestLegalBid(s,state)?.level===1).map(s=>({suit:s,length:m.lengths[s]}));
 if(weak6.length){const s=chooseSuit(weak6),b={type:"BID",level:2,strain:s};if(legal(b,state))return{...b,ruleId:"O14_WEAK_JUMP_6_CARD"};}
 if(m.hp<=5)return{type:"PASS",ruleId:"O14_SUIT_RESPONSE_PASS_0_5_HP"};
 // One over one: 4+ cards, 6+ HP; outranks minor support.
 const one=SUITS.filter(s=>s!==openingSuit&&m.lengths[s]>=4&&m.hp>=6&&lowestLegalBid(s,state)?.level===1).map(s=>({suit:s,length:m.lengths[s]}));
 if(one.length){const s=chooseSuit(one),b=lowestLegalBid(s,state);return{...b,ruleId:"O14_SUIT_RESPONSE_ONE_OVER_ONE"};}
 if(!major&&support){const r=raise({state,m,openingSuit});if(r)return r;}
 // Two over one: 11+ HP with 4+, or 10+ HP with 6+, in a suit not biddable at one level.
 const two=SUITS.filter(s=>s!==openingSuit&&lowestLegalBid(s,state)?.level===2&&((m.lengths[s]>=4&&m.hp>=11)||(m.lengths[s]>=6&&m.hp>=10))).map(s=>({suit:s,length:m.lengths[s]}));
 if(two.length){const s=chooseSuit(two),b=lowestLegalBid(s,state);return{...b,ruleId:"O14_SUIT_RESPONSE_TWO_OVER_ONE_FORCE"};}
 if(m.hp>=6&&m.hp<=10){const b={type:"BID",level:1,strain:"NT"};if(legal(b,state))return{...b,ruleId:"O14_SUIT_RESPONSE_1NT_6_10"};}
 return{type:"PASS",ruleId:"O14_SUIT_RESPONSE_CONSERVATIVE_PASS"};
}
