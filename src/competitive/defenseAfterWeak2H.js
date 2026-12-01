import{handMetrics}from"../core/hand.js";
const candidate=(action,ruleId,reason,details={})=>({action,status:"manual_review",ruleId,reason,details});
/** Exact source table only: opponents open weak 2♥. No rotation to other weak-two suits. */
export function evaluateDefenseAfterWeak2H({auction,hand,stoppers={}}){
 const exact=["2♥"];if(!Array.isArray(auction)||auction.length!==1||auction[0]!==exact[0])return{status:"unsupported_sequence",candidates:[]};
 const m=handMetrics(hand),actions=[];
 // Source's specific table: takeout double, approx. 12–16 HP or 17+ HP.
 // The generic source definition adds shape to the 12–16 branch; preserve that condition.
 const unbid=["C","D","S"],distribution=m.lengths.H<=2&&unbid.every(s=>m.lengths[s]>=3);
 if(m.hp>=12&&m.hp<=16&&distribution)actions.push(candidate("X","COMP_WEAK2H_TAKEOUT_12_16","Specific 2♥ table: takeout double approx. 12–16 HP; generic source definition requires 3+ in every unbid suit and 0–2 hearts.",{hp:m.hp,lengths:m.lengths}));
 if(m.hp>=17)actions.push(candidate("X","COMP_WEAK2H_TAKEOUT_17_PLUS","Specific 2♥ table: takeout double 17+ HP; source generic definition permits any distribution.",{hp:m.hp,lengths:m.lengths}));
 if(m.lengths.S>=5&&m.hp>=12&&m.hp<=16)actions.push(candidate("2♠","COMP_WEAK2H_2S","Source: 5+ spades, 12–16 HP.",{spades:m.lengths.S,hp:m.hp}));
 if(m.lengths.C>=5&&m.hp>=12&&m.hp<=16)actions.push(candidate("3♣","COMP_WEAK2H_3C","Source: 5+ clubs, 12–16 HP.",{clubs:m.lengths.C,hp:m.hp}));
 if(m.lengths.D>=5&&m.hp>=12&&m.hp<=16)actions.push(candidate("3♦","COMP_WEAK2H_3D","Source: 5+ diamonds, 12–16 HP.",{diamonds:m.lengths.D,hp:m.hp}));
 if(m.lengths.S>=5&&m.lengths.C>=5&&m.hp>=12||m.lengths.S>=5&&m.lengths.D>=5&&m.hp>=12)actions.push(candidate("3♥","COMP_WEAK2H_3H_TWO_SUITED","Source: 5–5 in spades plus clubs or diamonds, 12+ HP.",{spades:m.lengths.S,clubs:m.lengths.C,diamonds:m.lengths.D,hp:m.hp}));
 if(m.lengths.S>=6&&m.hp>=15&&m.hp<=17)actions.push(candidate("3♠","COMP_WEAK2H_3S_STRONG","Source: good 6+ spade suit, approx. 15–17 HP; good-suit definition remains unverified here.",{spades:m.lengths.S,hp:m.hp,qualityRequired:"good"}));
 if(m.balanced&&m.hp>=15&&m.hp<=18&&stoppers.H===true)actions.push(candidate("2NT","COMP_WEAK2H_2NT","Source: balanced, 15–17 (18) HP, heart stopper; upper 18 is approximate.",{hp:m.hp,heartStopper:true,approximateUpper:18}));
 else if(m.balanced&&m.hp>=15&&m.hp<=18&&stoppers.H!==false)actions.push(candidate("2NT","COMP_WEAK2H_2NT","Balanced strength fits source; heart stopper must be confirmed. Range is 15–17 (18), with 18 approximate.",{hp:m.hp,stopperRequired:"H",approximateUpper:18}));
 return{sequence:"2♥–?",status:"MANUAL_REVIEW_ONLY",handMetrics:m,stoppers,candidates:actions,excluded:["Other weak-two opening suits: no rotation","3NT: not in exact source table","4NT: project rule reserves it for ace/key-card ask"]};
}
