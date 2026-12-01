import{naturalSuit,pass}from"./shared.js";
export function familyN({state,m,stp,previousForceStatus="PASSBAR",slamToolAvailable=false,controlInInterference=false,totalMin=null}){const c=naturalSuit(state,m,{minLength:6,minHp:15,ruleId:"S_N_PREEMPT_COMPETITIVE_NEW_SUIT"});if(c)return c;
if(totalMin!=null&&totalMin>=29&&slamToolAvailable&&controlInInterference&&["RONDKRAV","UTGANGSKRAV"].includes(previousForceStatus))return{type:"BID",level:4,strain:"NT",ruleId:"S_N_SLAM_FILTERED_TOOL_REQUIRED"};
return pass("S_N_HIGH_COMPETITION_CONSERVATIVE_STOP");}