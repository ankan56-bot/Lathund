import{familyA}from"./familyA.js";import{familyB}from"./families/familyB.js";import{familyC}from"./families/familyC.js";import{familyD}from"./families/familyD.js";import{familyE}from"./families/familyE.js";import{familyF}from"./families/familyF.js";import{familyG}from"./families/familyG.js";import{familyH}from"./families/familyH.js";import{familyI}from"./families/familyI.js";import{familyJ}from"./families/familyJ.js";import{familyK}from"./families/familyK.js";import{familyL}from"./families/familyL.js";import{familyM}from"./families/familyM.js";import{familyN}from"./families/familyN.js";import{side}from"../../core/auction.js";
const firstOppAction=s=>{const i=s.calls.findIndex((c,j)=>j>0&&side(s.callSeats[j])!==side(s.firstContractSeat)&&c.type!=="PASS");return i<0?null:{call:s.calls[i],index:i,seat:s.callSeats[i]};};
export function selectStordFamily({state,previousForceStatus="PASSBAR",interference={},competitionState="FREE_BID",handTypeEstablished=false,fitConfirmed=false}){
 const opening=state.firstContract,first=firstOppAction(state);if(!first)return"F";
 if(interference.artificialMeaning||interference.sourceStatus==="UNKNOWN")return"J";
 const ownGame=state.calls.some((c,i)=>c.type==="BID"&&side(state.callSeats[i])===side(state.firstContractSeat)&&c.level>=4);\n if(previousForceStatus==="UTGANGSKRAV"||ownGame)return"G";
 if(previousForceStatus==="INVIT")return"L";
 if(state.calls.some((c,i)=>(i>first.index)&&(c.type==="DOUBLE"||c.type==="REDOUBLE")))return"M";
 const ourResponseIndex=state.calls.findIndex((c,i)=>i>first.index&&side(state.callSeats[i])===side(state.firstContractSeat)&&c.type!=="PASS");
 const laterOppAction=ourResponseIndex>=0&&state.calls.some((c,i)=>i>ourResponseIndex&&side(state.callSeats[i])!==side(state.firstContractSeat)&&c.type!=="PASS");
 if(laterOppAction)return"K";
 if(opening.strain==="NT")return opening.level===1?"H":"F";
 if(opening.level===2&&opening.strain==="C")return"D";
 if(opening.level===2||opening.level>=3)return state.lastContract?.level>=4?"N":"E";
 if(first.call.type==="DOUBLE"||first.call.type==="REDOUBLE")return"B";
 if(first.call.strain==="NT")return"C";
 if(handTypeEstablished||fitConfirmed)return"I";
 if(previousForceStatus==="RONDKRAV")return"F";
 if(first.call.type==="BID")return"A";
 return"F";
}
export function evaluateStordFamily(family,context){
 const table={A:()=>familyA({state:context.state,m:context.metrics}),B:()=>familyB(context),C:()=>familyC(context),D:()=>familyD(context),E:()=>familyE(context),F:()=>familyF(context),G:()=>familyG(context),H:()=>familyH(context),I:()=>familyI(context),J:()=>familyJ(context),K:()=>familyK(context),L:()=>familyL(context),M:()=>familyM(context),N:()=>familyN(context)};
 return(table[family]||table.F)();
}