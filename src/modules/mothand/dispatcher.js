import{callText,parseCall,bidValue}from"../../core/bids.js";import{side}from"../../core/auction.js";
import{evaluateMothandDirectOvercalls}from"./directOvercalls.js";
import{evaluateResponseToDirectOvercall}from"../../competitive/responsesAfterOvercall.js";
import{evaluateResponseAfterTwoLevelOvercall}from"../../competitive/responsesAfterTwoLevelOvercall.js";
import{evaluateOpenerRebidAfterNewSuit}from"../../competitive/openerRebidAfterOvercall.js";
import{evaluateAdvancerAfterTakeoutDouble}from"../../competitive/advancerAfterTakeoutDouble.js";
import{evaluateOpenerPartnerAfterTakeoutDouble}from"../../competitive/openerPartnerAfterTakeoutDouble.js";
import{evaluateDoublerRebidAfterWeakResponse}from"../../competitive/doublerRebidAfterWeakResponse.js";
import{evaluateDoublerAfterAdvancerCueBid}from"../../competitive/doublerAfterAdvancerCueBid.js";
import{evaluateBalancingAfterOneHeart}from"../../competitive/balancingAfterOneHeart.js";
import{evaluatePartnerAfterTwoSuitCueOverOneHeart}from"../../competitive/partnerAfterTwoSuitCueOverOneHeart.js";import{evaluatePartnerAfter1NT2C}from"../../competitive/partnerAfter1NT2C.js";import{evaluatePartnerAfter1NT2H}from"../../competitive/partnerAfter1NT2H.js";import{evaluatePartnerAfterUnusual2NTOver1S}from"../../competitive/partnerAfterUnusual2NTOver1S.js";import{evaluateDefenseAfterWeak2H}from"../../competitive/defenseAfterWeak2H.js";
const textCalls=state=>state.calls.map(callText),sequence=state=>textCalls(state).join("–");
function legalReport(state,result){const candidates=result.candidates||[],valid=[],rejected=[];for(const c of candidates){let legal=false;try{const call=parseCall(c.action);if(call.type==="PASS")legal=true;else if(call.type==="BID")legal=!state.lastContract||bidValue(call)>bidValue(state.lastContract);else if(call.type==="DOUBLE")legal=!!state.lastContract&&state.doubleState===0&&side(state.nextSeat)!==side(state.lastContractSeat);else if(call.type==="REDOUBLE")legal=!!state.lastContract&&state.doubleState===1&&side(state.nextSeat)===side(state.lastContractSeat);}catch{}(legal?valid:rejected).push(legal?c:{...c,rejection:"ILLEGAL_AUCTION_CALL"});}return{...result,candidates:valid,rejectedCandidates:rejected};}
export function evaluateMothand({state,hand,stoppers={},stp=null}){const opening=state.firstContract;if(!opening)return{status:"NO_OPENER",candidates:[]};const openingIndex=state.calls.findIndex(c=>c.type==="BID"),afterOpening=state.calls.slice(openingIndex+1),a=textCalls(state);
if(opening.level===1&&["C","D","H","S"].includes(opening.strain)&&afterOpening.length===0)return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateMothandDirectOvercalls({openingSuit:opening.strain,hand,stoppers}))};
if(a.join("|")==="1♠|2♦|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateResponseAfterTwoLevelOvercall({openingSuit:"S",overcallSuit:"D",hand,stp,stoppers}))};
if(a.join("|")==="1♦|1♥|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateResponseToDirectOvercall({openingSuit:"D",overcallSuit:"H",hand,stp,stoppers}))};
if(a.join("|")==="1♦|1♥|Pass|1♠|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateOpenerRebidAfterNewSuit({hand,stp,stoppers}))};
if(a.join("|")==="1♦|X|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateAdvancerAfterTakeoutDouble({openingSuit:"D",hand,stp,stoppers}))};
if(a.join("|")==="1♦|X|1♥")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateOpenerPartnerAfterTakeoutDouble({auction:a,hand,stp,stoppers}))};
if(a.join("|")==="1♦|X|Pass|1♥|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateDoublerRebidAfterWeakResponse({openingSuit:"D",responseSuit:"H",hand,stp,stoppers}))};
if(a.join("|")==="1♦|X|Pass|2♦|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateDoublerAfterAdvancerCueBid({openingSuit:"D",advancerBid:"2♦",hand,stoppers}))};
if(a.join("|")==="1♥|Pass|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluateBalancingAfterOneHeart({auction:a,hand,stoppers}))};
if(a.join("|")==="2♥")return{status:"MANUAL_REVIEW_ONLY",...legalReport(state,evaluateDefenseAfterWeak2H({auction:a,hand,stoppers}))};
if(a.join("|")==="1♠|2NT|Pass")return{status:"MANUAL_REVIEW_ONLY",...legalReport(state,evaluatePartnerAfterUnusual2NTOver1S({auction:a,hand,stp,stoppers}))};
if(a.join("|")==="1NT|2♥|Pass")return{status:"MANUAL_REVIEW_ONLY",...legalReport(state,evaluatePartnerAfter1NT2H({auction:a,hand,stp}))};
if(a.join("|")==="1NT|2♣|Pass")return{status:"MANUAL_REVIEW_ONLY",...legalReport(state,evaluatePartnerAfter1NT2C({auction:a,hand,stp}))};
if(a.join("|")==="1♥|2♥|Pass")return{status:"CANDIDATES_ONLY",...legalReport(state,evaluatePartnerAfterTwoSuitCueOverOneHeart({auction:a,hand,stp}))};
return{status:"SEQUENCE_PENDING",sequence:sequence(state),candidates:[],message:"Exact sequence not activated; source catalog remains manual."};}
