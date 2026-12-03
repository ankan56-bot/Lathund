import{SUITS}from"../core/hand.js";import{handMetrics}from"../core/hand.js";import{chooseOpening}from"../modules/ostord/opening.js";
const RANKS=["2","3","4","5","6","7","8","9","T","J","Q","K","A"];
function rng(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
export function generateDeal(seed=1){const random=rng(seed),deck=SUITS.flatMap(s=>RANKS.map(r=>({suit:s,rank:r})));for(let i=deck.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}const hands={N:{C:[],D:[],H:[],S:[]},E:{C:[],D:[],H:[],S:[]},S:{C:[],D:[],H:[],S:[]},W:{C:[],D:[],H:[],S:[]}};["N","E","S","W"].forEach((seat,i)=>deck.slice(i*13,(i+1)*13).forEach(card=>hands[seat][card.suit].push(card.rank)));return hands;}
export function generateDeals(count=100,seed=1){if(!Number.isInteger(count)||count<1)throw Error("count must be a positive integer");return Array.from({length:count},(_,i)=>generateDeal(seed+i));}
export const deal=generateDeal;
export function simulateOpeningBatch({count=100,seed=1}={}){return generateDeals(count,seed).map((hands,index)=>({seed:seed+index,hands,metrics:Object.fromEntries(["N","E","S","W"].map(seat=>[seat,handMetrics(hands[seat])])),northOpening:chooseOpening(handMetrics(hands.N))}));}
