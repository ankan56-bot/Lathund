import{SUITS}from"./hand.js";import{guaranteedFit,trumpLengthBonus}from"./fit.js";
export function sideDistributionPoints(metrics,trumpSuit){return SUITS.filter(s=>s!==trumpSuit).reduce((sum,s)=>{const n=metrics.lengths[s];return sum+(n===0?3:n===1?2:n===2?1:0);},0);}
export function supportPoints(metrics,trumpSuit,partnerMinLength){const fit=guaranteedFit({ourLength:metrics.lengths[trumpSuit],partnerMinLength});if(fit.status!=="FIT_CONFIRMED")return{fit,stp:null,ep:null};const ep=sideDistributionPoints(metrics,trumpSuit)+trumpLengthBonus(fit.guaranteedLength);return{fit,ep,stp:metrics.hp+ep};}
export function ownLongSuitStp(metrics,suit){if(metrics.lengths[suit]<6)return null;const ep=sideDistributionPoints(metrics,suit);return{stp:metrics.hp+ep,ep,fitConfirmed:false,unit:"STP"};}
