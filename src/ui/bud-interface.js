import {chooseBid, auctionState} from "../engine/engine.js";
import {generateDeal} from "../simulation/deals.js";

const SEATS=["N","E","S","W"], LABEL={N:"Norr",E:"Öst",S:"Syd",W:"Väst"};
const SUITS=["S","H","D","C"], SYMBOL={S:"♠",H:"♥",D:"♦",C:"♣"};
const RANKS=["A","K","Q","J","T","9","8","7","6","5","4","3","2"];
const STRAINS=["♣","♦","♥","♠","NT"];
const app=document.getElementById("app");
let hands, dealer, auction=[], focusSeat="S", showAll=true, seed=Date.now()>>>0, suggestion=null, selectedCall=null, message="Ny giv. Välj en sits och bjud.";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function state(){return auctionState(auction,dealer)}
function actor(){return state().nextSeat}
function ended(){const s=state();return s.firstContract?s.passes>=3:s.passes>=4}
function newDeal(){seed=(seed+0x9e3779b9)>>>0;hands=generateDeal(seed);dealer=SEATS[Math.floor(Math.random()*4)];auction=[];suggestion=null;selectedCall=null;message="Ny giv. Först ut: "+LABEL[dealer]+".";render()}
function callOptions(){const opts=["Pass","X","XX"];for(let l=1;l<=7;l++)for(const st of STRAINS)opts.push(l+st);return opts.filter(c=>{try{auctionState([...auction,c],dealer);return true}catch{return false}})}
function cardRank(r){return r==="T"?"10":r}
function handMarkup(seat){return SUITS.map(s=>'<div class="'+(["H","D"].includes(s)?"red":"")+'">'+SYMBOL[s]+' '+hands[seat][s].map(cardRank).join(" ")+'</div>').join("")}
function seatMarkup(seat,cls){const active=!ended()&&actor()===seat;const selected=focusSeat===seat;return '<div class="seat '+cls+(active?" turn":"")+'"><div class="nm">'+LABEL[seat]+(selected?' · <span class="mu">vald</span>':"")+'</div><small>'+seat+'</small><div class="hand">'+(showAll||selected?handMarkup(seat):'<div class="mu">Hand dold</div>')+'</div></div>'}
function bidGrid(){const rows=[];for(let i=0;i<auction.length;i+=4){rows.push('<div class="aud">'+auction.slice(i,i+4).map((c,j)=>'<div class="ac-wrap"><div class="ah">'+SEATS[(SEATS.indexOf(dealer)+i+j)%4]+'</div><div class="ac '+(c==="Pass"?"pass":"")+'">'+esc(c)+'</div></div>').join("")+'</div>')}if(!rows.length)rows.push('<p class="mu">Inga bud ännu.</p>');return rows.join("")}
function render(){
 let s;try{s=state()}catch(e){message="Budgivningen har ett fel: "+e.message;s=null}
 const turn=s?s.nextSeat:dealer, done=ended();
 const current=done?"Budgivningen är avslutad":LABEL[turn]+" är i tur";
 const legal=done?[]:callOptions();
 app.innerHTML='<header class="bar"><div class="brand"><b>♠</b><span>Nordisk Standard <small class="mu">· testbord</small></span></div><div class="row"><span class="chip">'+(done?"Avslutad": "Giv "+LABEL[dealer]+" börjar")+'</span><button class="sm" id="new">Ny giv</button></div></header>'+
 '<main class="main"><section class="board-column">'+
 '<div class="table">'+seatMarkup("N","seatT")+seatMarkup("W","seatL")+'<div class="center"><div class="hb">♠ <small>♥</small></div><div class="status">'+(done?"Budgivning klar":LABEL[turn]+" i tur")+'</div><div class="hl">'+(s&&s.lastContract?esc(s.lastContract.level+(s.lastContract.strain==="NT"?"NT":SYMBOL[s.lastContract.strain])+(s.doubleState===1?" X":s.doubleState===2?" XX":"")):"Inget kontrakt")+'</div></div>'+seatMarkup("E","seatR")+seatMarkup("S","mine")+'</div>'+
 '<div class="card"><div class="row"><span class="chip">Giv: '+LABEL[dealer]+'</span><span class="chip">Din valda sits: '+LABEL[focusSeat]+'</span><button class="sm" id="toggle">'+(showAll?"Dölj övriga händer":"Visa alla händer")+'</button></div><p class="mu">Testläge: budmotorn ger förslag när den valda sitsen är i tur. Budgivningen kan även matas manuellt.</p></div></section>'+
 '<aside class="side"><section class="card"><p class="status">Budgivning</p><div class="ascroll">'+bidGrid()+'</div><p class="mu">'+esc(current)+'</p><div class="row" style="margin-top:10px"><label class="mu">Sits <select id="seat">'+SEATS.map(x=>'<option value="'+x+'" '+(x===focusSeat?"selected":"")+'>'+LABEL[x]+'</option>').join("")+'</select></label><label class="mu">Bud <select id="call">'+legal.map(c=>'<option>'+esc(c)+'</option>').join("")+'</select></label></div><div class="row" style="margin-top:10px"><button class="pri" id="submit" '+(done||turn!==focusSeat?"disabled":"")+'>Lägg bud</button><button id="suggest" '+(done||turn!==focusSeat?"disabled":"")+'>Motorns förslag</button></div><p id="status" role="status" class="mu">'+esc(message)+'</p><p id="explain" class="mu">'+(suggestion?esc(suggestion.explanation||""):"")+'</p></section>'+
 '<section class="card"><p class="status">Motorns analys</p><p class="mu">'+(suggestion?esc("Modul: "+suggestion.module+(suggestion.family?" · familj "+suggestion.family:"")+" · regel "+suggestion.ruleId):"Tryck på Motorns förslag när vald sits är i tur.")+'</p></section></aside></main>';
 document.getElementById("new").onclick=newDeal;
 document.getElementById("toggle").onclick=()=>{showAll=!showAll;render()};
 document.getElementById("seat").onchange=e=>{focusSeat=e.target.value;suggestion=null;render()};
 document.getElementById("suggest").onclick=()=>{
   try{const r=chooseBid({hand:hands[focusSeat],auction,dealer,seat:focusSeat});suggestion=r;
     if(r.call==="MOTHAND"){message="Motorn har routat sekvensen till MOTHAND men har ännu inget konkret budförslag för den här situationen."}
     else {const sel=document.getElementById("call");if([...sel.options].some(o=>o.value===r.call)){sel.value=r.call;selectedCall=r.call;}message="Motorns förslag: "+r.call+" ("+r.module+(r.family?" / "+r.family:"")+")"}
   }catch(e){suggestion=null;message="Motorn kunde inte ge förslag: "+e.message}
   render();
 };
 document.getElementById("submit").onclick=()=>{
   if(done||turn!==focusSeat)return;
   const c=document.getElementById("call").value;selectedCall=null;
   try{auctionState([...auction,c],dealer);auction.push(c);suggestion=null;message="Bud registrerat: "+c;render()}catch(e){message="Ogiltigt bud: "+e.message;render()}
 };
}
newDeal();