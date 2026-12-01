import{firstResponseAfterOneSuit}from"./suitResponses.js";import{openerAfterStenberg,responderAfterStenberg}from"./stenberg.js";
export function evaluateSuitOpening({state,m,stoppers={}}){const opening=state.firstContract;if(opening.level!==1||!["C","D","H","S"].includes(opening.strain))return{type:"PASS",ruleId:"O14_SUIT_SEQUENCE_PENDING"};
const openerIndex=state.calls.findIndex(c=>c.type==="BID"),bids=state.calls.slice(openerIndex+1).filter(c=>c.type!=="PASS"),actorIsOpener=state.nextSeat===state.firstContractSeat;const[b1,b2]=bids;
if(bids.length===0&&!actorIsOpener)return firstResponseAfterOneSuit({state,m});
if(bids.length===1&&!actorIsOpener)return{type:"PASS",ruleId:"O14_SUIT_RESPONSE_WAIT_FOR_OPPONENT"};
if(bids.length===1&&b1.level===2&&b1.strain==="NT"&&actorIsOpener)return openerAfterStenberg({state,m});
if(bids.length===2&&b1.level===2&&b1.strain==="NT"&&!actorIsOpener){const short=b2.strain!==opening.strain&&b2.strain!=="NT"&&b2.level===3?b2.strain:null;return responderAfterStenberg({state,m,openerCall:b2,openerShortSuit:short,stoppers});}
return{type:"PASS",ruleId:"O14_SUIT_SEQUENCE_NOT_YET_MAPPED"};}
