import{parseCall,bidValue}from"./bids.js";
export const SEATS=["N","E","S","W"],side=s=>SEATS.indexOf(s)%2;
export function auctionState(auction=[],dealer="N"){
 if(!SEATS.includes(dealer))throw Error("dealer must be N/E/S/W");
 const calls=auction.map(parseCall),callSeats=calls.map((_,i)=>SEATS[(SEATS.indexOf(dealer)+i)%4]);
 let lastContract=null,lastContractSeat=null,doubleState=0,firstContract=null,firstContractSeat=null,passes=0;
 calls.forEach((c,i)=>{const seat=callSeats[i];
  if(passes>=4||(lastContract&&passes>=3))throw Error("Auction already ended");
  if(c.type==="BID"){if(lastContract&&bidValue(c)<=bidValue(lastContract))throw Error("Illegal bid");lastContract=c;lastContractSeat=seat;doubleState=0;passes=0;if(!firstContract){firstContract=c;firstContractSeat=seat;}}
  else if(c.type==="DOUBLE"){if(!lastContract||doubleState!==0||side(seat)===side(lastContractSeat))throw Error("Illegal double");doubleState=1;passes=0;}
  else if(c.type==="REDOUBLE"){if(!lastContract||doubleState!==1||side(seat)!==side(lastContractSeat))throw Error("Illegal redouble");doubleState=2;passes=0;}
  else passes++;
 });
 return{calls,callSeats,nextSeat:SEATS[(SEATS.indexOf(dealer)+calls.length)%4],lastContract,lastContractSeat,doubleState,firstContract,firstContractSeat,passes,fourthHandOpening:!firstContract&&calls.length===3&&passes===3};
}
export function activeModule(s,actor){
 if(!s.firstContract)return"OSTORD";
 if(side(s.firstContractSeat)!==side(actor))return"MOTHAND";
 const start=s.calls.findIndex(c=>c.type==="BID");
 for(let i=start+1;i<s.calls.length;i++)if(side(s.callSeats[i])!==side(s.firstContractSeat)&&s.calls[i].type!=="PASS")return"STORD";
 return"OSTORD";
}