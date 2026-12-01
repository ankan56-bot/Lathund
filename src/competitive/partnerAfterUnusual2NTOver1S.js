import{handMetrics}from"../core/hand.js";
const candidate=(action,ruleId,reason,details={})=>({action,status:"manual_review",ruleId,reason,details});
/** Exact source example only: 1♠–2NT–Pass–?; two lowest unbid suits are shown as 5–5. */
export function evaluatePartnerAfterUnusual2NTOver1S({auction,hand,stp=null,stoppers={}}){
 const exact=["1♠","2NT","Pass"];if(!Array.isArray(auction)||auction.length!==3||auction.some((x,i)=>x!==exact[i]))return{status:"unsupported_sequence",candidates:[]};
 const m=handMetrics(hand),actions=[];
 for(const s of["C","D"])if(m.lengths[s]>=3)actions.push(candidate(s==="C"?"3♣":"3♦","COMP_1S_2NT_PREFERENCE","Source: preference to one of partner's two suits, 0–10; exact preference selection is not specified.",{suit:s,length:m.lengths[s],hp:m.hp,sourceRange:"0–10"}));
 if(m.lengths.H>=6&&m.hp>=10)actions.push(candidate("3♥","COMP_1S_2NT_3H","Source: 6+ hearts and 10+ HP.",{hearts:m.lengths.H,hp:m.hp}));
 if(m.lengths.C>=3&&stp!==null&&stp>=9&&stp<=11)actions.push(candidate("4♣","COMP_1S_2NT_4C_SUPPORT","Source: 3+ support and 9–11 STP.",{clubs:m.lengths.C,stp}));
 else if(m.lengths.C>=3&&stp===null)actions.push(candidate("4♣","COMP_1S_2NT_4C_SUPPORT","3+ club support; STP required to verify source band 9–11.",{clubs:m.lengths.C,requiredStp:"9–11"}));
 if(m.lengths.D>=3&&stp!==null&&stp>=9&&stp<=11)actions.push(candidate("4♦","COMP_1S_2NT_4D_SUPPORT","Source: 3+ support and 9–11 STP.",{diamonds:m.lengths.D,stp}));
 else if(m.lengths.D>=3&&stp===null)actions.push(candidate("4♦","COMP_1S_2NT_4D_SUPPORT","3+ diamond support; STP required to verify source band 9–11.",{diamonds:m.lengths.D,requiredStp:"9–11"}));
 if(stoppers.H===true&&stoppers.S===true)actions.push(candidate("3NT","COMP_1S_2NT_3NT_STOPPERS","Source: sign-off with good stoppers in both majors.",{heartStopper:true,spadeStopper:true}));
 else if(stoppers.H!==false&&stoppers.S!==false)actions.push(candidate("3NT","COMP_1S_2NT_3NT_STOPPERS","Source: sign-off requires good stoppers in both majors; one or both not supplied.",{requiredStoppers:["H","S"],stoppers}));
 for(const s of["C","D"])if(m.lengths[s]>=3)actions.push(candidate(s==="C"?"5♣":"5♦","COMP_1S_2NT_GAME_SIGNOFF","Source lists 5♣/5♦ as sign-off; no further shape/strength condition extracted.",{suit:s,length:m.lengths[s]}));
 return{sequence:"1♠–2NT–Pass–?",status:"MANUAL_REVIEW_ONLY",handMetrics:m,stp,stoppers,candidates:actions,excluded:["Other suit preferences","Pass","Double","unlisted NT calls","4NT: project rule reserves it for ace/key-card ask"]};
}
