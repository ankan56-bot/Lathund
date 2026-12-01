import{SUITS,ORDER}from"../../core/hand.js";
const HONORS=["A","K","Q"];
const honorCount=(cards)=>cards.filter(c=>HONORS.includes(String(c).toUpperCase())).length;
const suitHcp=(cards)=>cards.reduce((n,c)=>n+({A:4,K:3,Q:2,J:1}[String(c).toUpperCase()]||0),0);
function chooseLongestOpeningSuit(m){
 const lengths=m.lengths,max=Math.max(...SUITS.map(s=>lengths[s])),ties=SUITS.filter(s=>lengths[s]===max);
 if(max<4)return null;
 // The specific 4-4-4-1 rule overrides generic four-card tie-break.
 if(max===4&&ties.length===3)return ties.sort((a,b)=>ORDER[a]-ORDER[b])[0];
 if(ties.length===1)return ties[0];
 if(max===4&&ties.includes("H"))return"H";
 if(max===4&&ties.includes("S"))return"S";
 if(ties.includes("C")&&ties.includes("D")){
  const c=suitHcp(m.suits.C),d=suitHcp(m.suits.D);if(c!==d)return c>d?"C":"D";
  const rankScore=s=>["A","K","Q","J"].reduce((n,r)=>n+(m.suits[s].includes(r)?({A:4,K:3,Q:2,J:1}[r]):0),0);
  const cRank=rankScore("C"),dRank=rankScore("D");if(cRank!==dRank)return cRank>dRank?"C":"D";
  return"C";
 }
 return ties.sort((a,b)=>ORDER[b]-ORDER[a])[0];
}
function preempt(m){
 if(m.hp<6||m.hp>10)return null;
 const candidates=SUITS.filter(s=>m.lengths[s]>=6).sort((a,b)=>m.lengths[b]-m.lengths[a]||ORDER[b]-ORDER[a]);
 for(const s of candidates){const n=m.lengths[s],honors=honorCount(m.suits[s]);
  if(n===6&&s!=="C"&&honors>=2&&!["H","S"].some(major=>major!==s&&m.lengths[major]>=4))return{type:"BID",level:2,strain:s,ruleId:"O14_PREEMPT_WEAK_TWO"};
  if(n>=8||(n===7&&SUITS.some(t=>t!==s&&m.lengths[t]>=4)))return{type:"BID",level:4,strain:s,ruleId:"O14_PREEMPT_EIGHT_OR_7_4"};
  if(n===7&&honors>=2)return{type:"BID",level:3,strain:s,ruleId:"O14_PREEMPT_SEVEN_CARD"};
 }
 return null;
}
export function chooseOpening(m,{fourthHand=false}={}){
 const hpMin=fourthHand?11:12;
 if(m.balanced&&m.hp>=15&&m.hp<=17)return{type:"BID",level:1,strain:"NT",ruleId:"O14_OPEN_1NT"};
 if(m.balanced&&m.hp>=20&&m.hp<=21)return{type:"BID",level:2,strain:"NT",ruleId:"O14_OPEN_2NT"};
 if((m.balanced&&m.hp>=22)||(!m.balanced&&m.hp>=20))return{type:"BID",level:2,strain:"C",ruleId:"O14_OPEN_2C"};
 const weak=preempt(m);if(weak)return weak;
 if(m.hp>=hpMin&&m.hp<=19){const s=chooseLongestOpeningSuit(m);if(s)return{type:"BID",level:1,strain:s,ruleId:"O14_OPEN_1SUIT"};}
 return{type:"PASS",ruleId:fourthHand?"O14_FOURTH_HAND_PASS":"O14_OPEN_PASS"};
}