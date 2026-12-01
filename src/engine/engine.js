import rules from "../../rules/active/system-v1.json" with { type: "json" };
const SUITS=["C","D","H","S"], SYMBOL={C:"♣",D:"♦",H:"♥",S:"♠"}, RANK={C:1,D:2,H:3,S:4,NT:5}, SEATS=["N","E","S","W"];
const HCP=rules.core.hcp;
export function handMetrics(hand){
 if(!hand||typeof hand!=="object")throw new Error("hand must contain C,D,H,S arrays");
 const lengths={},seen=new Set();let hp=0;
 for(const s of SUITS){if(!Array.isArray(hand[s]))throw new Error("Missing suit "+s);lengths[s]=hand[s].length;
  for(const raw of hand[s]){const r=String(raw).toUpperCase()==="10"?"T":String(raw).toUpperCase();if(!["2","3","4","5","6","7","8","9","T","J","Q","K","A"].includes(r))throw new Error("Invalid rank "+raw);const k=s+r;if(seen.has(k))throw new Error("Duplicate card "+k);seen.add(k);hp+=HCP[r]||0;}
 }
 if(seen.size!==13)throw new Error("Hand must contain 13 cards; got "+seen.size);
 const shape=Object.values(lengths).sort((a,b)=>b-a).join("-");
 return {lengths,hp,shape,balanced:rules.core.balanced_shapes.includes(shape)};
}
function parse(c){if(["Pass","PASS"].includes(c))return{type:"PASS"};if(["X","D"].includes(c))return{type:"DOUBLE"};if(["XX","RD"].includes(c))return{type:"REDOUBLE"};const m=String(c).match(/^([1-7])(C|D|H|S|NT|♣|♦|♥|♠)$/i);if(!m)throw new Error("Invalid call "+c);const s=({"♣":"C","♦":"D","♥":"H","♠":"S"})[m[2]]||m[2].toUpperCase();return{type:"BID",level:+m[1],strain:s};}
function textCall(c){return c.type==="PASS"?"Pass":c.type==="DOUBLE"?"X":c.type==="REDOUBLE"?"XX":c.level+(c.strain==="NT"?"NT":SYMBOL[c.strain]);}
function value(c){return c.level*5+RANK[c.strain];}
export function auctionState(auction=[],dealer="N"){
 if(!SEATS.includes(dealer))throw new Error("dealer must be N/E/S/W");
 const calls=auction.map(parse),callSeats=calls.map((_,i)=>SEATS[(SEATS.indexOf(dealer)+i)%4]);
 let last=null,lastSeat=null,double=0,first=null,firstSeat=null;
 calls.forEach((c,i)=>{const seat=callSeats[i];if(c.type==="BID"){if(last&&value(c)<=value(last))throw new Error("Illegal bid "+textCall(c));last=c;lastSeat=seat;double=0;if(!first){first=c;firstSeat=seat;}}
 else if(c.type==="DOUBLE"){if(!last||double!==0||SEATS.indexOf(seat)%2===SEATS.indexOf(lastSeat)%2)throw new Error("Illegal double");double=1;}
 else if(c.type==="REDOUBLE"){if(!last||double!==1||SEATS.indexOf(seat)%2!==SEATS.indexOf(lastSeat)%2)throw new Error("Illegal redouble");double=2;}});
 return {calls,callSeats,nextSeat:SEATS[(SEATS.indexOf(dealer)+calls.length)%4],lastContract:last,lastContractSeat:lastSeat,lastDouble:double,firstContract:first,firstContractSeat:firstSeat};
}
function side(s){return SEATS.indexOf(s)%2;}
function moduleFor(st,ourSide){
 if(!st.firstContract)return "OSTORD";
 if(side(st.firstContractSeat)!==ourSide)return "MOTHAND";
 const i=st.calls.findIndex(c=>c.type==="BID");
 return st.calls.slice(i+1).some((c,j)=>c.type!=="PASS"&&side(st.callSeats[i+1+j])!==ourSide)?"STORD":"OSTORD";
}
function lowestLegal(strain,st){for(let level=1;level<=7;level++){const c={type:"BID",level,strain};if(!st.lastContract||value(c)>value(st.lastContract))return c;}return null;}
function openBid(hand,m){
 if(m.balanced&&m.hp>=15&&m.hp<=17)return{type:"BID",level:1,strain:"NT",ruleId:"O14_OPEN_1NT"};
 if(m.balanced&&m.hp>=20&&m.hp<=21)return{type:"BID",level:2,strain:"NT",ruleId:"O14_OPEN_2NT"};
 if((m.balanced&&m.hp>=22)||(!m.balanced&&m.hp>=20))return{type:"BID",level:2,strain:"C",ruleId:"O14_OPEN_2C"};
 if(m.hp>=12&&m.hp<=19){const s=[...SUITS].sort((a,b)=>m.lengths[b]-m.lengths[a]||RANK[a]-RANK[b])[0];if(m.lengths[s]>=4)return{type:"BID",level:1,strain:s,ruleId:"O14_OPEN_1SUIT"};}
 return{type:"PASS",ruleId:"O14_OPEN_PASS"};
}
function stordBid(hand,m,st,stp,stoppers){
 const first=st.firstContract, opener=first.strain;
 const opp=st.calls.map((c,i)=>({c,seat:st.callSeats[i]})).find(x=>side(x.seat)!==side(st.firstContractSeat)&&x.c.type==="BID");
 const candidates=[];
 if(opp?.c.strain==="NT"&&opp.c.level===1&&m.hp>=10)candidates.push({type:"DOUBLE",ruleId:"S1_PENALTY_DOUBLE_1NT",p:3});
 if(opp&&opp.c.strain!=="NT"&&opp.c.strain!==opener){
  const majors=["H","S"],unbidMajors=majors.filter(s=>!st.calls.some(c=>c.type==="BID"&&c.strain===s));
  const len=unbidMajors.some(s=>m.lengths[s]>=4),min=opp.c.level===2?8:opp.c.level===3?11:99;
  if(m.hp>=min&&(len||unbidMajors.length===0))candidates.push({type:"DOUBLE",ruleId:"S1_NEGATIVE_DOUBLE",p:3});
  for(const s of SUITS.filter(s=>s!==opener)){
   const b=lowestLegal(s,st);if(!b)continue;const n=m.lengths[s],base=RANK[s]>RANK[opener]?1:2;
   if((base===1&&m.hp>=6&&n>=4)||(base===2&&((n>=6&&m.hp>=10)||(n>=5&&m.hp>=11)))||(b.level>=3&&m.hp>=11&&n>=4))candidates.push({...b,ruleId:"S1_NEW_SUIT",p:4});
  }
  if(m.balanced&&m.hp>=15&&m.hp<=17&&stoppers?.[opp.c.strain]===true){const b=lowestLegal("NT",st);if(b)candidates.push({...b,ruleId:"S1_NT_STOPPER",p:4});}
  if(m.lengths[opener]>=3&&stp!=null&&stp>=6){const b=lowestLegal(opener,st);if(b)candidates.push({...b,ruleId:"S1_SUPPORT",p:4});}
 }
 if(candidates.length){candidates.sort((a,b)=>a.p-b.p||(a.type==="DOUBLE"?-1:b.type==="DOUBLE"?1:value(a)-value(b)));return candidates[0];}
 return {type:"PASS",ruleId:"S1_DETERMINISTIC_FALLBACK"};
}
export function chooseBid({hand,auction=[],dealer="N",seat=null,stp=null,partnerRange=null,stoppers={}}){
 const st=auctionState(auction,dealer),actor=seat||st.nextSeat;if(actor!==st.nextSeat)throw new Error("It is "+st.nextSeat+"'s turn");
 const m=handMetrics(hand),module=moduleFor(st,side(actor));
 if(module==="MOTHAND")throw new Error("MOTHAND is a separate module and is not included in this OSTORD/STORD engine.");
 const c=module==="STORD"?stordBid(hand,m,st,stp,stoppers):(!st.firstContract?openBid(hand,m):{type:"PASS",ruleId:"O14_SEQUENCE_RULE_PENDING"});
 return {module,seat:actor,call:textCall(c),ruleId:c.ruleId,handMetrics:m,auction:[...auction],partnerRange,stp,explanation:"Rule-driven first implementation; source sequence coverage is being expanded."};
}