import { handMetrics } from "../core/hand.js";
function candidate(action,status,ruleId,reason,details={}){return {action,status,ruleId,reason,details};}

/** Exact sequence: 1NT – 2♣ (opponent) – Pass – ? */
export function evaluatePartnerAfterOpponentTwoClubsOverOneNT({auction,hand,stp=null}){
 const exact=["1NT","2♣","Pass"];
 if(!Array.isArray(auction)||auction.length!==3||auction.some((b,i)=>b!==exact[i])) return {status:"unsupported_sequence",candidates:[],message:"Only exact auction 1NT–2♣–Pass–? is implemented."};
 const m=handMetrics(hand),actions=[candidate("Pass","candidate","COMP_VS_1NT_2C_PASS","Pass is available in this exact sequence.")];
 actions.push(candidate("2♦","candidate","COMP_VS_1NT_2C_2D_ASK","Asks partner to show the longest major."));
 for(const suit of ["H","S"]){
  const bid=suit==="H"?"2♥":"2♠";
  if(m.lengths[suit]>=4&&stp!==null&&stp>=0&&stp<=8) actions.push(candidate(bid,"manual_review","COMP_VS_1NT_2C_WEAK_MAJOR","Source shows 4+ support and 0–8 STP, but includes a caveat that may mean only 1–3 cards in majors; retain for manual review.",{support:m.lengths[suit],stp}));
  else if(m.lengths[suit]>=4&&stp===null) actions.push(candidate(bid,"manual_review","COMP_VS_1NT_2C_WEAK_MAJOR","Source caveat and missing STP prevent automatic activation.",{support:m.lengths[suit],requiredStp:"0–8"}));
  const jump=suit==="H"?"3♥":"3♠";
  if(m.lengths[suit]>=4&&stp!==null&&stp>=9&&stp<=11) actions.push(candidate(jump,"candidate","COMP_VS_1NT_2C_INV_MAJOR","4+ support, 9–11 STP.",{support:m.lengths[suit],stp}));
  else if(m.lengths[suit]>=4&&stp===null) actions.push(candidate(jump,"manual_review","COMP_VS_1NT_2C_INV_MAJOR","4+ support; STP required to verify 9–11.",{support:m.lengths[suit],requiredStp:"9–11"}));
  const game=suit==="H"?"4♥":"4♠";
  if(m.lengths[suit]>=4&&stp!==null&&stp>=12) actions.push(candidate(game,"candidate","COMP_VS_1NT_2C_GAME_MAJOR","4+ support, 12+ STP.",{support:m.lengths[suit],stp}));
  else if(m.lengths[suit]>=4&&stp===null) actions.push(candidate(game,"manual_review","COMP_VS_1NT_2C_GAME_MAJOR","4+ support; STP required to verify 12+.",{support:m.lengths[suit],requiredStp:"12+"}));
 }
 return {sequence:"1NT–2♣–Pass–?",handMetrics:m,stp,candidates:actions};
}
