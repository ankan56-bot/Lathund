import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact sequence: 1♦ – X – Pass – 2♦ – Pass – ? (advancer cue-bid). */
export function evaluateDoublerAfterAdvancerCueBid({openingSuit,advancerBid,hand,stoppers={}}){
 if(openingSuit!=="D"||advancerBid!=="2♦") return {status:"unsupported_sequence",candidates:[],message:"Only exact source sequence 1♦–X–Pass–2♦–Pass–? is implemented."};
 const m=handMetrics(hand), actions=[];
 if(m.lengths.H>=4) actions.push(candidate("2♥","candidate","COMP_CUE_REBID_2H_4CARD","Source: cue-bid response shows four-card heart suit.",{hearts:m.lengths.H}));
 if(m.lengths.S>=4&&m.lengths.H<4) actions.push(candidate("2♠","candidate","COMP_CUE_REBID_2S_4CARD_DENIES_HEARTS","Source: four-card spade suit, denies hearts.",{spades:m.lengths.S,hearts:m.lengths.H}));
 if(m.lengths.H<4&&m.lengths.S<4&&m.hp>=12&&m.hp<=14){
  if(stoppers.D===true) actions.push(candidate("2NT","candidate","COMP_CUE_REBID_2NT_NO_MAJOR_STOPPER","Source: no major, diamond stopper, 12–14 HP.",{hp:m.hp,stopper:"D"}));
  else if(stoppers.D!==false) actions.push(candidate("2NT","manual_review","COMP_CUE_REBID_2NT_NO_MAJOR_STOPPER","Shape and HP fit; diamond stopper not supplied.",{hp:m.hp,stopperRequired:"D"}));
 }
 if(m.lengths.H<4&&m.lengths.S<4&&m.lengths.C>=4) actions.push(candidate("3♣","candidate","COMP_CUE_REBID_3C_4CARD_NO_MAJOR","Source: four-card club suit, no major.",{clubs:m.lengths.C,hearts:m.lengths.H,spades:m.lengths.S}));
 return {sequence:"1♦–X–Pass–2♦–Pass–?",handMetrics:m,candidates:actions};
}
