import rules from "../../rules/active/system-v1.json" assert { type: "json" };
export const SUITS=["C","D","H","S"], SYMBOL={C:"♣",D:"♦",H:"♥",S:"♠"}, ORDER={C:1,D:2,H:3,S:4,NT:5};
export function handMetrics(hand){
 if(!hand||typeof hand!=="object")throw Error("hand must contain C,D,H,S arrays");
 const lengths={},seen=new Set();let hp=0;
 for(const s of SUITS){if(!Array.isArray(hand[s]))throw Error("Missing suit "+s);lengths[s]=hand[s].length;
  for(const raw of hand[s]){const r=String(raw).toUpperCase()==="10"?"T":String(raw).toUpperCase();if(!"23456789TJQKA".includes(r)||r.length!==1)throw Error("Invalid rank "+raw);const id=s+r;if(seen.has(id))throw Error("Duplicate rank in suit "+s+": "+r);seen.add(id);hp+=rules.core.hcp[r]||0;}}
 if(seen.size!==13)throw Error("Hand must contain 13 cards; got "+seen.size);
 const shape=Object.values(lengths).sort((a,b)=>b-a).join("-");
 return{suits:Object.fromEntries(SUITS.map(s=>[s,hand[s]])),lengths,hp,shape,balanced:rules.core.balanced_shapes.includes(shape),totalCards:13};
}
export function hasFiveFiveInLowestUnbid(hand,openedSuit){
 const m=handMetrics(hand),unbid=SUITS.filter(s=>s!==openedSuit);
 const lowest=unbid.slice(0,2);
 return lowest.every(s=>m.lengths[s]>=5)?lowest:null;
}
