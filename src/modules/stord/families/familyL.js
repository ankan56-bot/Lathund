import{pass}from"./shared.js";import{lowestLegalBid}from"../../../core/bids.js";
export function familyL({state,totalMin,totalMax,target=25,trumpStrain=null,stoppers={},fitConfirmed=false}){
 const requiredTarget=fitConfirmed?(["H","S"].includes(trumpStrain)?26:28):target;
 if(totalMin!=null&&totalMin>=requiredTarget){
  let strain,level;
  if(fitConfirmed){
   if(!trumpStrain)return pass("S_L_MISSING_TRUMP_FOR_GAME");
   strain=trumpStrain;level=["C","D"].includes(strain)?5:4;
  }else{
   strain="NT";level=3;
   if(!Object.keys(stoppers).length||Object.values(stoppers).some(v=>v!==true))return pass("S_L_NO_NT_WITHOUT_ALL_HOLDS");
  }
  const b=lowestLegalBid(strain,state);
  if(!fitConfirmed&&b?.level===4)return pass("S_L_4NT_RESERVED_FOR_ACE_ASK");
  return b&&b.level===level?{...b,ruleId:"S_L_ACCEPT_INVIT_TOTAL_MIN"}:pass("S_L_NO_LEGAL_GAME_BID");
 }
 if(totalMax!=null&&totalMax<requiredTarget)return pass("S_L_DECLINE_INVIT_TOTAL_MAX");
 return pass("S_L_NO_REINVIT_RULE");
}
