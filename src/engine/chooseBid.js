import{handMetrics}from"../core/hand.js";import{callText}from"../core/bids.js";import{auctionState,activeModule}from"../core/auction.js";import{totalRange}from"../core/goalSelection.js";import{chooseOpening}from"../modules/ostord/opening.js";import{selectStordFamily,evaluateStordFamily}from"../modules/stord/dispatcher.js";import{evaluateMothand}from"../modules/mothand/dispatcher.js";import{evaluateOneNT}from"../modules/ostord/oneNT/dispatcher.js";import{evaluateSuitOpening}from"../modules/ostord/suitDispatcher.js";import{evaluateTwoNT}from"../modules/ostord/twoNT/dispatcher.js";import{evaluateStrong2C}from"../modules/ostord/strong2C/dispatcher.js";
export function chooseBid({hand,auction=[],dealer="N",seat=null,partnerRange=null,stp=null,stoppers={},previousForceStatus="PASSBAR",interference={},competitionState="FREE_BID",opponentRanges=[],totalMin=null,totalMax=null,fitConfirmed=false,trumpStrain=null,invitationTarget=25,doubleType=null,redoubleType=null,sequenceAllowsDouble=false,sequenceAllowsRedouble=false,ourSideReachedGame=false,slamToolAvailable=false,controlInInterference=false,handTypeEstablished=false,partnerMinLength=null}){
 const state=auctionState(auction,dealer),actor=seat||state.nextSeat;if(actor!==state.nextSeat)throw Error("It is "+state.nextSeat+"'s turn");
 const metrics=handMetrics(hand),module=activeModule(state,actor);
 if(module==="MOTHAND"){const mothand=evaluateMothand({state,hand,stoppers,stp});return{module,seat:actor,call:"MOTHAND",ruleId:"ROUTE_MOTHAND",mothand,handMetrics:metrics,auction:[...auction],explanation:"Opponent opened; MOTHAND returns source-tagged candidates or an explicit pending sequence."};}
 let goalRange=null;
 const ownStrength=fitConfirmed?stp:metrics.hp,unit=fitConfirmed?"STP":"HP";
 if(totalMin==null&&totalMax==null&&Number.isFinite(ownStrength)&&partnerRange&&Number.isFinite(partnerRange.min)&&Number.isFinite(partnerRange.max)){
  if(partnerRange.unit&&partnerRange.unit!==unit)throw Error("Partner range unit must match "+unit);
  goalRange=totalRange({ownMin:ownStrength,partnerMin:partnerRange.min,partnerMax:partnerRange.max,unit});totalMin=goalRange.totalMin;totalMax=goalRange.totalMax;
 }
 let chosen,family=null;
 if(module==="STORD"){
  family=selectStordFamily({state,previousForceStatus,interference,competitionState,handTypeEstablished,fitConfirmed});
  chosen=evaluateStordFamily(family,{state,metrics,m:metrics,hand,stp,stoppers,previousForceStatus,interference,competitionState,opponentRanges,totalMin,totalMax,fitConfirmed,trumpStrain,target:invitationTarget,doubleType,redoubleType,sequenceAllowsDouble,sequenceAllowsRedouble,ourSideReachedGame,slamToolAvailable,controlInInterference});
 }else if(!state.firstContract)chosen=chooseOpening(metrics,{fourthHand:state.fourthHandOpening});
 else if(state.firstContract.strain==="NT"&&state.firstContract.level===1)chosen=evaluateOneNT({state,m:metrics,stp,stoppers,partnerMinLength,partnerRange});
 else if(state.firstContract.strain==="NT"&&state.firstContract.level===2)chosen=evaluateTwoNT({state,m:metrics});
 else if(state.firstContract.strain==="C"&&state.firstContract.level===2)chosen=evaluateStrong2C({state,m:metrics});
 else if(state.firstContract.level===1&&["C","D","H","S"].includes(state.firstContract.strain))chosen=evaluateSuitOpening({state,m:metrics,stoppers});
 else chosen={type:"PASS",ruleId:"O14_SEQUENCE_PENDING"};
 return{module,family,seat:actor,call:callText(chosen),ruleId:chosen.ruleId,doubleType:chosen.doubleType||null,passType:chosen.passType||"NATURAL",handMetrics:metrics,auction:[...auction],partnerRange,goalRange,stp,previousForceStatus,explanation:"A-N dispatcher with family-local evaluators; unsupported details use explicit conservative rules, not invented conventions."};
}