import{firstResponseStrong2C}from"./response.js";import{openerRebidStrong2C}from"./openerRebid.js";
export function evaluateStrong2C({state,m}){const actorIsOpener=state.nextSeat===state.firstContractSeat,openingIndex=state.calls.findIndex(c=>c.type==="BID"),bids=state.calls.slice(openingIndex+1).filter(c=>c.type!=="PASS"),[b1,b2]=bids;
if(bids.length===0&&!actorIsOpener)return firstResponseStrong2C({m});
if(bids.length===1&&actorIsOpener&&(b1.strain==="D"||b1.strain==="H"))return openerRebidStrong2C({m});
if(bids.length===2&&!actorIsOpener&&b1.strain==="D"&&b2.strain==="NT"&&b2.level===3){const fiveMajor=m.lengths.H>=5?"H":m.lengths.S>=5?"S":null;const anyMajor=m.lengths.H>=4||m.lengths.S>=4;if(m.hp>=4&&m.hp<=6){if(fiveMajor==="H")return{type:"BID",level:4,strain:"D",ruleId:"O14_STRONG2C_3NT_TRANSFER_HEARTS"};if(fiveMajor==="S")return{type:"BID",level:4,strain:"H",ruleId:"O14_STRONG2C_3NT_TRANSFER_SPADES"};if(anyMajor)return{type:"BID",level:4,strain:"C",ruleId:"O14_STRONG2C_3NT_STAYMAN"};return{type:"BID",level:4,strain:"NT",ruleId:"O14_STRONG2C_3NT_ACE_ASK"};}if(m.hp>=7)return{type:"BID",level:4,strain:"NT",ruleId:"O14_STRONG2C_3NT_SLAM_ACE_ASK"};}
if(bids.length===2&&!actorIsOpener&&b1.strain==="H"&&b2.strain==="NT"&&b2.level===2&&m.hp<=2)return{type:"PASS",ruleId:"O14_STRONG2C_NEGATIVE_2NT_PASS_0_2"};
if(bids.length===2&&!actorIsOpener&&b2.strain==="NT")return{type:"PASS",ruleId:"O14_STRONG2C_2NT_CONTINUATION_NOT_YET_MAPPED"};
return{type:"PASS",ruleId:"O14_STRONG2C_SEQUENCE_PENDING"};}
