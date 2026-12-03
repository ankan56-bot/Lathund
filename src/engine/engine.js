// Stable public facade. Business logic lives in independently testable modules.
export {handMetrics} from "../core/hand.js";
export {auctionState,activeModule} from "../core/auction.js";
export {chooseBid} from "./chooseBid.js";