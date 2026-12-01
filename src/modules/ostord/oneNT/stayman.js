import{SUITS}from"../../../core/hand.js";import{lowestLegalBid}from"../../../core/bids.js";
export function openerStaymanResponse({state,m}){if(m.lengths.H>=4){const b=lowestLegalBid("H",state);return b?{...b,ruleId:"O14_STAYMAN_2H_HEARTS_PRIORITY"}:null;}if(m.lengths.S>=4){const b=lowestLegalBid("S",state);return b?{...b,ruleId:"O14_STAYMAN_2S_SPADES"}:null;}const b=lowestLegalBid("D",state);return b?{...b,ruleId:"O14_STAYMAN_2D_NO_MAJOR"}:null;}
export function responderStaymanContinuation({state,m,openerResponse,stp=null,partnerMinLength=null}){if(openerResponse==="D"){if((m.lengths.H===5&&m.lengths.S===4||m.lengths.S===5&&m.lengths.H===4)&&m.hp>=7&&m.hp<=9){const s=m.lengths.H>m.lengths.S?"H":"S";const b=lowestLegalBid(s,state);if(b?.level===2)return{...b,ruleId:"O14_STAYMAN_5_4_INVITE"};}
if(m.hp>=8&&m.hp<=9&&(m.lengths.H===4||m.lengths.S===4)&&m.lengths.H<5&&m.lengths.S<5){const b=lowestLegalBid("NT",state);if(b?.level===2)return{...b,ruleId:"O14_STAYMAN_2NT_INVITE"};}
for(const s of["C","D"]){const b=lowestLegalBid(s,state);if(b?.level===3&&m.lengths[s]>=5&&(m.lengths.H>=4||m.lengths.S>=4)&&m.hp>=10)return{...b,ruleId:"O14_STAYMAN_NATURAL_MINOR_FORCE"};}
const short=SUITS.find(s=>m.lengths[s]<=1);if(short&&m.hp>=10){const b=lowestLegalBid(short==="H"?"H":"S",state);if(b?.level===3)return{...b,ruleId:"O14_STAYMAN_SHORTNESS_SLAM_INVITE"};}
if(m.hp>=10&&m.hp<=15&&(m.lengths.H===4||m.lengths.S===4)){const b=lowestLegalBid("NT",state);if(b?.level===3)return{...b,ruleId:"O14_STAYMAN_3NT_10_15"};}
if(m.hp>=10&&stp!=null&&stp>=10&&partnerMinLength!=null&&m.lengths.H>=5&&m.lengths.H+partnerMinLength>=8){const b=lowestLegalBid("H",state);if(b?.level===4)return{...b,ruleId:"O14_STAYMAN_4H_GAME"};}
return{type:"PASS",ruleId:"O14_STAYMAN_NO_DEFINED_2D_CONTINUATION"};}
const major=openerResponse==="H"?"H":"S";if(m.hp>=8&&m.hp<=9&&partnerMinLength!==null&&m.lengths[major]+partnerMinLength<8){const b=lowestLegalBid("NT",state);if(b?.level===2)return{...b,ruleId:"O14_STAYMAN_2NT_NO_FIT"};}
if(m.hp>=8&&m.hp<=9&&stp!=null&&stp>=8&&m.lengths[major]>=4){const b=lowestLegalBid(major,state);if(b?.level===3)return{...b,ruleId:"O14_STAYMAN_3_MAJOR_INVITE"};}
const newSuit=SUITS.find(s=>s!==major&&m.lengths[s]>=5);if(m.hp>=10&&newSuit){const b=lowestLegalBid(newSuit,state);if(b?.level===3)return{...b,ruleId:"O14_STAYMAN_NEW_SUIT_FORCE"};}
if(m.hp>=10&&m.hp<=15&&m.lengths[major]<4){const b=lowestLegalBid("NT",state);if(b?.level===3)return{...b,ruleId:"O14_STAYMAN_3NT_NO_FIT"};}
if(m.hp>=10&&m.hp<=15&&stp!=null&&stp>=10&&m.lengths[major]>=4){const b=lowestLegalBid(major,state);if(b?.level===4)return{...b,ruleId:"O14_STAYMAN_4_MAJOR_GAME"};}
return{type:"PASS",ruleId:"O14_STAYMAN_NO_DEFINED_CONTINUATION"};}
