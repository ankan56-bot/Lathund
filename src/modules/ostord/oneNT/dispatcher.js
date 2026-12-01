import{side}from"../../../core/auction.js";import{firstResponse1NT}from"./response.js";import{openerAcceptTransfer,responderAfterTransfer}from"./transfer.js";import{openerStaymanResponse,responderStaymanContinuation}from"./stayman.js";
const last=(s,n=1)=>s.calls.slice(-n);
export function evaluateOneNT({state,m,stp=null,stoppers={},partnerMinLength=null,partnerRange=null}){const openerSide=side(state.firstContractSeat),actorIsOpener=side(state.nextSeat)===openerSide;const tail=last(state,3);
 if(state.calls.length===1||state.calls.slice(state.calls.findIndex(c=>c.type==="BID")+1).length===0)return firstResponse1NT({m,stp});
 const lastCall=state.calls.at(-1),prev=state.calls.at(-2);
 if(actorIsOpener&&lastCall?.type==="BID"&&lastCall.level===2&&lastCall.strain==="C")return openerStaymanResponse({state,m});
 if(actorIsOpener&&lastCall?.type==="BID"&&lastCall.level===2&&(lastCall.strain==="D"||lastCall.strain==="H"))return openerAcceptTransfer({state,m,targetSuit:lastCall.strain==="D"?"H":"S"})||{type:"PASS",ruleId:"O14_TRANSFER_ACCEPT_PENDING"};
 if(!actorIsOpener&&prev?.type==="BID"&&prev.level===2&&((lastCall?.strain==="H"&&prev.strain==="H")||(lastCall?.strain==="S"&&prev.strain==="S"))){const target=prev.strain==="D"?"H":"S";return responderAfterTransfer({state,m,targetSuit:target,stp,partnerRange});}
 if(!actorIsOpener&&prev?.type==="BID"&&prev.level===2&&prev.strain==="C"&&["D","H","S"].includes(lastCall?.strain))return responderStaymanContinuation({state,m,openerResponse:lastCall.strain,stp,partnerMinLength});
 if(actorIsOpener&&prev?.type==="BID"&&prev.level===2&&prev.strain==="NT"&&lastCall?.type==="PASS"){const b=m.hp>=16?{type:"BID",level:3,strain:"NT",ruleId:"O14_1NT_INVITE_ACCEPT_16_17"}:{type:"PASS",ruleId:"O14_1NT_INVITE_DECLINE_15"};return b;}
 return{type:"PASS",ruleId:"O14_1NT_SEQUENCE_NOT_YET_MAPPED"};
}
