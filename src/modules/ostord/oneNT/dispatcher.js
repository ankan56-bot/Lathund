import{side}from"../../../core/auction.js";import{firstResponse1NT}from"./response.js";import{openerAcceptTransfer,responderAfterTransfer,responderAfterSuperaccept,openerAfterTransferInvite}from"./transfer.js";import{openerStaymanResponse,responderStaymanContinuation}from"./stayman.js";
const openerIndex=s=>s.calls.findIndex(c=>c.type==="BID");
export function evaluateOneNT({state,m,stp=null,stoppers={},partnerMinLength=null,partnerRange=null}){
 const openerSide=side(state.firstContractSeat),actorIsOpener=side(state.nextSeat)===openerSide,after=state.calls.slice(openerIndex(state)+1);
 if(after.length===0)return firstResponse1NT({m,stp});
 const last=state.calls.at(-1),prev=state.calls.at(-2),beforePrev=state.calls.at(-3);
 if(actorIsOpener&&last?.type==="BID"&&last.level===2&&last.strain==="C")return openerStaymanResponse({state,m});
 if(actorIsOpener&&last?.type==="BID"&&last.level===2&&last.strain==="D")return openerAcceptTransfer({state,m,targetSuit:"H"})||{type:"PASS",ruleId:"O14_TRANSFER_ACCEPT_PENDING"};
 if(actorIsOpener&&last?.type==="BID"&&last.level===2&&last.strain==="H"&&prev?.type==="BID"&&prev.strain!=="C")return openerAcceptTransfer({state,m,targetSuit:"S"})||{type:"PASS",ruleId:"O14_TRANSFER_ACCEPT_PENDING"};
 if(actorIsOpener&&last?.type==="BID"&&last.level===2&&last.strain==="NT"){
  if(prev?.type==="BID"&&(prev.strain==="H"||prev.strain==="S"))return openerAfterTransferInvite({state,m,targetSuit:prev.strain,inviteType:"TWO_NT"});
  if(prev?.type==="BID"&&prev.strain==="D")return{type:"PASS",ruleId:"O14_STAYMAN_2D_INVITE_DECLINE_15"};
  if(after.length===1)return m.hp>=16?{type:"BID",level:3,strain:"NT",ruleId:"O14_1NT_NATURAL_INVITE_ACCEPT_16_17"}:{type:"PASS",ruleId:"O14_1NT_NATURAL_INVITE_DECLINE_15"};
 }
 if(actorIsOpener&&last?.type==="BID"&&last.level===3&&(last.strain==="H"||last.strain==="S")&&prev?.type==="BID"&&(prev.strain==="H"||prev.strain==="S"))return openerAfterTransferInvite({state,m,targetSuit:prev.strain,inviteType:"THREE_MAJOR"});
 if(!actorIsOpener&&prev?.type==="BID"&&prev.level===2&&prev.strain==="D"&&last?.type==="BID"&&(last.strain==="H"||last.strain==="S"))return responderStaymanContinuation({state,m,openerResponse:last.strain,stp,partnerMinLength});
 if(!actorIsOpener&&prev?.type==="BID"&&prev.level===2&&prev.strain==="C"&&last?.type==="BID"&&(last.strain==="D"||last.strain==="H"||last.strain==="S"))return responderStaymanContinuation({state,m,openerResponse:last.strain,stp,partnerMinLength});
 if(!actorIsOpener&&prev?.type==="BID"&&(prev.strain==="D"||prev.strain==="H")&&last?.type==="BID"&&(last.strain==="H"||last.strain==="S"||last.strain==="NT")){
  const target=prev.strain==="D"?"H":"S";
  if(last.level===3&&(last.strain===target))return responderAfterSuperaccept({state,stp,targetSuit:target});
  return responderAfterTransfer({state,m,targetSuit:target,stp,partnerRange});
 }
 if(!actorIsOpener&&beforePrev?.type==="BID"&&beforePrev.strain==="D"&&prev?.type==="BID"&&prev.strain==="H"&&last?.type==="BID"&&last.level===3&&last.strain==="NT")return{type:"PASS",ruleId:"O14_TRANSFER_3NT_FINAL_UNLESS_3_PLUS_SUPPORT"};
 return{type:"PASS",ruleId:"O14_1NT_SEQUENCE_NOT_YET_MAPPED"};
}
