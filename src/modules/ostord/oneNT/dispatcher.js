import{side}from"../../../core/auction.js";import{firstResponse1NT}from"./response.js";import{openerAcceptTransfer,responderAfterTransfer,responderAfterSuperaccept,openerAfterTransferInvite}from"./transfer.js";import{openerStaymanResponse,responderStaymanContinuation}from"./stayman.js";
export function evaluateOneNT({state,m,stp=null,stoppers={},partnerMinLength=null,partnerRange=null}){
 const openerSide=side(state.firstContractSeat),actorIsOpener=side(state.nextSeat)===openerSide;
 const openingIndex=state.calls.findIndex(c=>c.type==="BID"),bids=state.calls.slice(openingIndex+1).filter(c=>c.type!=="PASS");
 const [b1,b2,b3]=bids;
 if(bids.length===0&&!actorIsOpener)return firstResponse1NT({m,stp});
 if(bids.length===1&&actorIsOpener){
  if(b1.strain==="C"&&b1.level===2)return openerStaymanResponse({state,m});
  if(b1.strain==="D"&&b1.level===2)return openerAcceptTransfer({state,m,targetSuit:"H"})||{type:"PASS",ruleId:"O14_TRANSFER_ACCEPT_PENDING"};
  if(b1.strain==="H"&&b1.level===2)return openerAcceptTransfer({state,m,targetSuit:"S"})||{type:"PASS",ruleId:"O14_TRANSFER_ACCEPT_PENDING"};
  if(b1.strain==="NT"&&b1.level===2)return m.hp>=16?{type:"BID",level:3,strain:"NT",ruleId:"O14_1NT_NATURAL_INVITE_ACCEPT_16_17"}:{type:"PASS",ruleId:"O14_1NT_NATURAL_INVITE_DECLINE_15"};
 }
 if(bids.length===2&&!actorIsOpener){
  if(b1.strain==="C"&&b1.level===2&&["D","H","S"].includes(b2.strain))return responderStaymanContinuation({state,m,openerResponse:b2.strain,stp,partnerMinLength});
  if(b1.strain==="D"&&b2.strain==="H")return b2.level===3?responderAfterSuperaccept({state,stp,targetSuit:"H"}):responderAfterTransfer({state,m,targetSuit:"H",stp,partnerRange});
  if(b1.strain==="H"&&b2.strain==="S")return b2.level===3?responderAfterSuperaccept({state,stp,targetSuit:"S"}):responderAfterTransfer({state,m,targetSuit:"S",stp,partnerRange});
 }
 if(bids.length===3&&actorIsOpener){
  if(b1.strain==="D"&&b2.strain==="H"&&b3.strain==="NT"&&b3.level===2)return openerAfterTransferInvite({state,m,targetSuit:"H",inviteType:"TWO_NT"});
  if(b1.strain==="H"&&b2.strain==="S"&&b3.strain==="NT"&&b3.level===2)return openerAfterTransferInvite({state,m,targetSuit:"S",inviteType:"TWO_NT"});
  if(b1.strain==="D"&&b2.strain==="H"&&b3.strain==="H"&&b3.level===3)return openerAfterTransferInvite({state,m,targetSuit:"H",inviteType:"THREE_MAJOR"});
  if(b1.strain==="H"&&b2.strain==="S"&&b3.strain==="S"&&b3.level===3)return openerAfterTransferInvite({state,m,targetSuit:"S",inviteType:"THREE_MAJOR"});
  if(b1.strain==="C"&&b2.strain==="D"&&b3.strain==="NT"&&b3.level===2)return m.hp>=16?{type:"BID",level:3,strain:"NT",ruleId:"O14_STAYMAN_2D_INVITE_ACCEPT_16_17"}:{type:"PASS",ruleId:"O14_STAYMAN_2D_INVITE_DECLINE_15"};
  if(b1.strain==="C"&&(b2.strain==="H"||b2.strain==="S")&&b3.strain==="NT"&&b3.level===2)return m.hp>=16?{type:"BID",level:3,strain:"NT",ruleId:"O14_STAYMAN_NO_FIT_INVITE_ACCEPT_16_17"}:{type:"PASS",ruleId:"O14_STAYMAN_NO_FIT_INVITE_DECLINE_15"};
  if(b1.strain==="D"&&b2.strain==="H"&&b3.strain==="NT"&&b3.level===3&&m.lengths.H>=3)return{type:"BID",level:4,strain:"H",ruleId:"O14_TRANSFER_3NT_WITH_THREE_HEARTS"};
  if(b1.strain==="H"&&b2.strain==="S"&&b3.strain==="NT"&&b3.level===3&&m.lengths.S>=3)return{type:"BID",level:4,strain:"S",ruleId:"O14_TRANSFER_3NT_WITH_THREE_SPADES"};
 }
 return{type:"PASS",ruleId:"O14_1NT_SEQUENCE_NOT_YET_MAPPED"};
}
