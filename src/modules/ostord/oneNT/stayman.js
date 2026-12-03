import{SUITS}from"../../../core/hand.js";import{bidValue}from"../../../core/bids.js";import{supportPoints,ownLongSuitStp}from"../../../core/points.js";
const legal=(bid,state)=>!state.lastContract||bidValue(bid)>bidValue(state.lastContract);
const at=(state,level,strain)=>{const b={type:"BID",level,strain};return legal(b,state)?b:null;};
export function openerStaymanResponse({state,m}){if(m.lengths.H>=4){const b=at(state,2,"H");return b?{...b,ruleId:"O14_STAYMAN_2H_HEARTS_PRIORITY"}:null;}if(m.lengths.S>=4){const b=at(state,2,"S");return b?{...b,ruleId:"O14_STAYMAN_2S_SPADES"}:null;}const b=at(state,2,"D");return b?{...b,ruleId:"O14_STAYMAN_2D_NO_MAJOR"}:null;}
export function responderStaymanContinuation({state,m,openerResponse,stp=null,partnerMinLength=null}){
 const major=openerResponse==="H"?"H":openerResponse==="S"?"S":m.lengths.H>=5?"H":"S";
 const partnerMin=openerResponse==="H"||openerResponse==="S"?4:partnerMinLength;
 const computedStp=stp??(partnerMin!=null?supportPoints(m,major,partnerMin).stp:m.lengths[major]>=6?ownLongSuitStp(m,major).stp:null);
 if(openerResponse==="D"){
  if(((m.lengths.H===5&&m.lengths.S===4)||(m.lengths.S===5&&m.lengths.H===4))&&m.hp>=7&&m.hp<=9){const s=m.lengths.H>m.lengths.S?"H":"S";const b=at(state,2,s);if(b)return{...b,ruleId:"O14_STAYMAN_5_4_INVITE"};}
  if(m.hp>=8&&m.hp<=9&&(m.lengths.H===4||m.lengths.S===4)&&m.lengths.H<5&&m.lengths.S<5){const b=at(state,2,"NT");if(b)return{...b,ruleId:"O14_STAYMAN_2NT_INVITE"};}
  for(const s of["C","D"]){const b=at(state,3,s);if(b&&m.lengths[s]>=5&&(m.lengths.H>=4||m.lengths.S>=4)&&m.hp>=10)return{...b,ruleId:"O14_STAYMAN_NATURAL_MINOR_FORCE"};}
  const short=SUITS.filter(s=>m.lengths[s]===0||m.lengths[s]===1).find(s=>s==="H"||s==="S");if(short&&m.hp>=10){const b=at(state,3,short);if(b)return{...b,ruleId:"O14_STAYMAN_SHORT_MAJOR_SLAM_INVITE"};}
  if(m.hp>=10&&m.hp<=15&&(m.lengths.H===4||m.lengths.S===4)){const b=at(state,3,"NT");if(b)return{...b,ruleId:"O14_STAYMAN_3NT_10_15"};}
  if(major&&m.lengths[major]>=5&&partnerMinLength!=null&&m.lengths[major]+partnerMinLength>=8&&computedStp!=null&&computedStp>=15){const b=at(state,4,"NT");if(b)return{...b,ruleId:"O14_STAYMAN_4NT_ACE_ASK"};}
  if(major&&m.hp>=10&&computedStp!=null&&computedStp>=10&&partnerMinLength!=null&&m.lengths[major]>=5&&m.lengths[major]+partnerMinLength>=8){const b=at(state,4,major);if(b)return{...b,ruleId:"O14_STAYMAN_4_MAJOR_GAME"};}
  return{type:"PASS",ruleId:"O14_STAYMAN_NO_DEFINED_2D_CONTINUATION"};
 }
 if(m.hp>=8&&m.hp<=9&&(m.lengths[major]<4||(partnerMinLength!==null&&m.lengths[major]+partnerMinLength<8))){const b=at(state,2,"NT");if(b)return{...b,ruleId:"O14_STAYMAN_2NT_NO_FIT"};}
 if(m.hp>=8&&m.hp<=9&&computedStp!=null&&computedStp>=8&&m.lengths[major]>=4){const b=at(state,3,major);if(b)return{...b,ruleId:"O14_STAYMAN_3_MAJOR_INVITE"};}
 const newSuit=SUITS.find(s=>s!==major&&m.lengths[s]>=5);if(m.hp>=10&&newSuit){const b=at(state,3,newSuit);if(b)return{...b,ruleId:"O14_STAYMAN_NEW_SUIT_FORCE"};}
 if(m.hp>=10&&m.hp<=15&&m.lengths[major]<4){const b=at(state,3,"NT");if(b)return{...b,ruleId:"O14_STAYMAN_3NT_NO_FIT"};}
 if(m.lengths[major]>=4&&computedStp!=null&&computedStp>=15){const b=at(state,4,"NT");if(b)return{...b,ruleId:"O14_STAYMAN_4NT_ACE_ASK"};}
 if(m.hp>=10&&m.hp<=15&&computedStp!=null&&computedStp>=10&&m.lengths[major]>=4){const b=at(state,4,major);if(b)return{...b,ruleId:"O14_STAYMAN_4_MAJOR_GAME"};}
 return{type:"PASS",ruleId:"O14_STAYMAN_NO_DEFINED_CONTINUATION"};
}
