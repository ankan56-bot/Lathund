import { parseHand, parseAuction, getBidDecision } from "./engineAdapter.js";
import { handMetrics } from "../src/core/hand.js";
import { callText } from "../src/core/bids.js";

const $=id=>document.getElementById(id);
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
  const result=getBidDecision({hand,auction,dealer:$("dealer").value,seat:$("seat").value});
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