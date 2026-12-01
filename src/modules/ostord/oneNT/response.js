import{SUITS}from"../../../core/hand.js";import{ownLongSuitStp}from"../../../core/points.js";
const controlPoints=m=>SUITS.reduce((n,s)=>n+m.suits[s].filter(r=>r==="A").length*2+m.suits[s].filter(r=>r==="K").length,0);
const tens=m=>SUITS.reduce((n,s)=>n+m.suits[s].filter(r=>r==="T"||r==="10").length,0);
export function firstResponse1NT({m,stp=null}){const H=m.lengths.H,S=m.lengths.S,C=m.lengths.C,D=m.lengths.D,major4=H>=4||S>=4,major5=H>=5||S>=5,major54=(H===5&&S===4)||(S===5&&H===4);
 if(major5){const five=H>S?"H":"S",longStp=stp??(m.lengths[five]>=6?ownLongSuitStp(m,five).stp:null);if(major54&&m.hp>=7&&m.hp<=9)return{type:"BID",level:2,strain:"C",ruleId:"O14_1NT_STAYMAN_5_4_7_9"};if(longStp!=null&&longStp>=15&&m.lengths[five]>=6&&Object.values(m.lengths).every(n=>n>=2))return{type:"BID",level:3,strain:five,ruleId:"O14_1NT_SLAM_INVITE_SIX_MAJOR"};return{type:"BID",level:2,strain:five==="H"?"D":"H",ruleId:five==="H"?"O14_1NT_TRANSFER_HEARTS":"O14_1NT_TRANSFER_SPADES"};}
 if(m.hp>=8&&major4)return{type:"BID",level:2,strain:"C",ruleId:"O14_1NT_STAYMAN_8_PLUS"};
 if(m.balanced&&m.hp>=8&&m.hp<=9&&H<4&&S<4&&C<6&&D<6)return{type:"BID",level:2,strain:"NT",ruleId:"O14_1NT_NATURAL_INVITE"};
 if(m.hp>=7&&m.hp<=9&&C>=6&&C>=D)return{type:"BID",level:3,strain:"C",ruleId:"O14_1NT_MINOR_INVITE_CLUBS"};
 if(m.hp>=7&&m.hp<=9&&D>=6)return{type:"BID",level:3,strain:"D",ruleId:"O14_1NT_MINOR_INVITE_DIAMONDS"};
 if(m.balanced&&m.hp>=10&&m.hp<=15&&!major4)return{type:"BID",level:3,strain:"NT",ruleId:"O14_1NT_DIRECT_3NT"};
 if(m.hp===16&&!major4&&(m.shape==="4-4-3-2"&&tens(m)>=2||controlPoints(m)>=5||SUITS.some(s=>m.lengths[s]>=5)))return{type:"BID",level:4,strain:"NT",ruleId:"O14_1NT_4NT_QUANTITATIVE_16"};
 if(m.hp>=17&&!major4)return{type:"BID",level:4,strain:"NT",ruleId:"O14_1NT_4NT_ACE_ASK_17_PLUS"};
 if(m.hp<=7&&!major5)return{type:"PASS",ruleId:"O14_1NT_PASS_WEAK_NO_FIVE_MAJOR"};
 return{type:"PASS",ruleId:"O14_1NT_UNRESOLVED_SOURCE_BRANCH"};
}