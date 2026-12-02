import { chooseBid } from "../src/engine/engine.js";
import { handMetrics } from "../src/core/hand.js";
import { parseCall, callText } from "../src/core/bids.js";

const $=id=>document.getElementById(id);
const ranks="23456789TJQKA";
function parseHand(raw){
 const suits={C:[],D:[],H:[],S:[]};
 for(const line of raw.split(/[\n;]+/).map(x=>x.trim()).filter(Boolean)){
  const m=line.match(/^([CDHS])\s*:\s*(.*)$/i);
  if(!m)throw Error('Raden "'+line+'" ska vara exempelvis C:AK4.');
  const suit=m[1].toUpperCase(),cards=m[2].replace(/[\s,.-]/g,"").toUpperCase();
  if(!cards||[...cards].some(r=>!ranks.includes(r)))throw Error("Ogiltiga kort i "+suit+". Använd 2–9,T,J,Q,K,A.");
  suits[suit]=[...cards];
 }
 return suits;
}
function parseAuction(raw){
 if(!raw.trim())return [];
 return raw.split(/[\s,;]+/).filter(Boolean).map(token=>{
  const t=token.toUpperCase();
  if(["P","PASS","X","XX","D","RD"].includes(t))return parseCall(t);
  const normalized=t.replace(/♣/g,"C").replace(/♦/g,"D").replace(/♥/g,"H").replace(/♠/g,"S").replace(/NT$/,"NT");
  return parseCall(normalized);
 });
}
function handText(hand){
 return ["S","H","D","C"].map(s=>s+" "+hand[s].join("")).join(" · ");
}
function refresh(){
 try{
  const hand=parseHand($("hand").value),m=handMetrics(hand),auction=parseAuction($("auction").value);
  const dealer=$("dealer").value,seat=$("seat").value;
  $("result").textContent="Hand validerad · "+m.hp+" HP · "+m.shape+"\nNästa säte enligt auktionen: "+(["N","E","S","W"][((["N","E","S","W"].indexOf(dealer)+auction.length)%4)])+"\nTryck på beräkna för motorbeslut.";
  $("auctionView").textContent=auction.length?auction.map(callText).join(" · "):"Inga bud";
  $("N").textContent=seat==="N"?handText(hand):"Hand inte inmatad";
  $("E").textContent=seat==="E"?handText(hand):"Hand inte inmatad";
  $("S").textContent=seat==="S"?handText(hand):"Hand inte inmatad";
  $("W").textContent=seat==="W"?handText(hand):"Hand inte inmatad";
 }catch(e){$("result").textContent="Inmatningsfel: "+e.message;}
}
$("ask").addEventListener("click",()=>{
 try{
  const hand=parseHand($("hand").value),auction=parseAuction($("auction").value);
  const result=chooseBid({hand,auction,dealer:$("dealer").value,seat:$("seat").value});
  const pending=/PENDING|MANUAL_REVIEW|UNSUPPORTED/.test(result.ruleId||"")||result.module==="MOTHAND";
  $("result").textContent="Motor: "+(pending?"Ej bedömt / manuell granskning":"Beslut")+
   "\nBud: "+result.call+"\nModul: "+result.module+(result.family?" · familj "+result.family:"")+
   "\nRegel-ID: "+result.ruleId+"\nFörklaring: "+(result.explanation||"Ingen förklaring returnerad.")+
   (result.mothand?"\nMOTHAND-kandidater: "+JSON.stringify(result.mothand):"");
  $("auctionView").textContent=[...auction.map(callText),result.call].join(" · ");
 }catch(e){$("result").textContent="Motor/inmatningsfel: "+e.message+"\nIngen reservmotor har anropats.";}
});
$("sample").addEventListener("click",()=>{
 $("hand").value="C:AK4\nD:Q72\nH:KJ83\nS:Q96";
 $("auction").value="";
 $("dealer").value="S";$("seat").value="S";refresh();
});
["hand","auction","dealer","seat"].forEach(id=>$(id).addEventListener("input",refresh));
refresh();