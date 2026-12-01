import rules from "../../rules/active/system-v1.json" assert { type: "json" };
const TARGETS=rules.core.targets;
export function totalRange({ownMin,ownMax=ownMin,partnerMin,partnerMax,unit="HP"}){for(const n of[ownMin,ownMax,partnerMin,partnerMax])if(!Number.isFinite(n))throw Error("All strength bounds must be finite");if(ownMin>ownMax||partnerMin>partnerMax)throw Error("Invalid min-max interval");return{unit,totalMin:ownMin+partnerMin,totalMax:ownMax+partnerMax};}
export function selectGoal({range,fitConfirmed=false,trumpStrain=null,stoppers={}}){const unit=fitConfirmed?"STP":"HP";if(range.unit!==unit)throw Error("Strength unit does not match fit state");const target=fitConfirmed?(["H","S"].includes(trumpStrain)?TARGETS.major_stp:TARGETS.minor_stp):TARGETS.notrump_hp;
if(range.totalMin>=target)return{decision:"GAME_SAFE",target,unit,contract:fitConfirmed?({H:"4H",S:"4S",C:"5C",D:"5D"}[trumpStrain]):"3NT"};
if(range.totalMax<target)return{decision:"STOP",target,unit,contract:null};
return{decision:"INVIT_ONLY",target,unit,contract:null};
}
export function slamEligible({range,fitConfirmed=false,trumpStrain=null,controlInInterference=false,slamToolAvailable=false,priorityAlternative=false}){return range.totalMin>=TARGETS.slam_inquiry&&range.unit===(fitConfirmed?"STP":"HP")&&controlInInterference&&slamToolAvailable&&!priorityAlternative;}
