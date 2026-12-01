import{handMetrics}from"../core/hand.js";
const candidate=(action,status,ruleId,reason,details={})=>({action,status,ruleId,reason,details});
/** Exact source context only: 1♠–2♦–Pass–?; the 9-point pass conflict remains manual. */
export function evaluateResponseAfterTwoLevelOvercall({openingSuit,overcallSuit,hand,stp=null,stoppers={}}){
 if(openingSuit!=="S"||overcallSuit!=="D")return{status:"unsupported_sequence",candidates:[],message:"Only exact 1♠–2♦–Pass–? context is implemented."};
 const m=handMetrics(hand),actions=[];
 if(m.hp<=8&&stp!==null&&stp<=8)actions.push(candidate("Pass","candidate","COMP_2LEVEL_PASS_0_8","Masterregelbok v13 generic 0–8 and supplied STP both support Pass.",{hp:m.hp,stp}));
 else if(m.hp<=9||stp===null&&m.hp<=9||stp!==null&&stp<=9)actions.push(candidate("Pass","manual_review","COMP_2LEVEL_PASS_0_9","Exact source gives 0–9 HP/STP; v13 generic table gives 0–8 and metric is not resolved. 9 remains manual.",{hp:m.hp,stp,conflict:"M-18"}));
 if(m.lengths.H>=5&&m.hp>=10)actions.push(candidate("2♥","candidate","COMP_2LEVEL_NEW_SUIT_2H","Source: 5+ hearts and 10+ HP.",{hp:m.hp,hearts:m.lengths.H}));
 if(m.hp>=10)actions.push(candidate("2♠","candidate","COMP_2LEVEL_CUE_2S","Source: forcing cue-bid, 10+ HP.",{hp:m.hp,forcing:true}));
 if(m.hp>=10&&m.hp<=12){if(stoppers.S===true)actions.push(candidate("2NT","candidate","COMP_2LEVEL_2NT_STOPPER","Source: 10–12 HP and spade stopper.",{hp:m.hp,stopper:"S"}));else if(stoppers.S!==false)actions.push(candidate("2NT","manual_review","COMP_2LEVEL_2NT_STOPPER","Strength range met; spade stopper not supplied.",{hp:m.hp,stopperRequired:"S"}));}
 if(m.lengths.C>=5&&m.hp>=10)actions.push(candidate("3♣","candidate","COMP_2LEVEL_NEW_SUIT_3C","Source: 5+ clubs and 10+ HP.",{hp:m.hp,clubs:m.lengths.C}));
 if(m.lengths.D>=3&&stp!==null&&stp>=8&&stp<=11)actions.push(candidate("3♦","candidate","COMP_2LEVEL_RAISE_3D","Source: 3+ diamond support and 8–11 STP.",{diamonds:m.lengths.D,stp}));
 else if(m.lengths.D>=3&&stp===null)actions.push(candidate("3♦","manual_review","COMP_2LEVEL_RAISE_3D","3+ diamond support; STP needed to verify 8–11.",{diamonds:m.lengths.D,requiredStp:"8–11"}));
 if(m.hp>=13&&m.hp<=16){if(stoppers.S===true)actions.push(candidate("3NT","candidate","COMP_2LEVEL_3NT_STOPPER","Source: 13–16 HP and spade stopper.",{hp:m.hp,stopper:"S"}));else if(stoppers.S!==false)actions.push(candidate("3NT","manual_review","COMP_2LEVEL_3NT_STOPPER","Strength range met; spade stopper not supplied.",{hp:m.hp,stopperRequired:"S"}));}
 return{sequence:"1♠–2♦–Pass–?",handMetrics:m,stp,stoppers,candidates:actions};
}
