import{pass}from"./shared.js";
export function familyL({totalMin,totalMax,target=25,fitConfirmed=false,trumpStrain=null,stoppers={}}){if(totalMin!=null&&totalMin>=target){if(target===25&&Object.values(stoppers).some(v=>v!==true))return pass("S_L_NO_NT_WITHOUT_ALL_HOLDS");return{type:"BID",level:target===25?3:4,strain:target===25?"NT":trumpStrain,ruleId:"S_L_ACCEPT_INVIT_TOTAL_MIN"};}
if(totalMax!=null&&totalMax<target)return pass("S_L_DECLINE_INVIT_TOTAL_MAX");
return pass("S_L_NO_REINVIT_RULE");}