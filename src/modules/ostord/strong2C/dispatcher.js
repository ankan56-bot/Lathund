import { firstResponseStrong2C } from "./response.js";
import { openerRebidStrong2C } from "./openerRebid.js";

export function evaluateStrong2C({ state, m }) {
  const actorIsOpener = state.nextSeat === state.firstContractSeat;
  const openingIndex = state.calls.findIndex((call) => call.type === "BID");
  const bids = state.calls
    .slice(openingIndex + 1)
    .filter((call) => call.type !== "PASS");
  const [firstResponse, openerRebid] = bids;

  if (bids.length === 0 && !actorIsOpener) {
    return firstResponseStrong2C({ m });
  }

  if (
    bids.length === 1 &&
    actorIsOpener &&
    (firstResponse.strain === "D" || firstResponse.strain === "H")
  ) {
    return openerRebidStrong2C({ m });
  }

  if (
    bids.length === 2 &&
    !actorIsOpener &&
    firstResponse.strain === "D" &&
    openerRebid.strain === "NT" &&
    openerRebid.level === 3
  ) {
    const fiveMajor = m.lengths.H >= 5 ? "H" : m.lengths.S >= 5 ? "S" : null;
    const anyMajor = m.lengths.H >= 4 || m.lengths.S >= 4;

    if (m.hp >= 4 && m.hp <= 6) {
      if (fiveMajor === "H") {
        return { type: "BID", level: 4, strain: "D", ruleId: "O14_STRONG2C_3NT_TRANSFER_HEARTS" };
      }
      if (fiveMajor === "S") {
        return { type: "BID", level: 4, strain: "H", ruleId: "O14_STRONG2C_3NT_TRANSFER_SPADES" };
      }
      if (anyMajor) {
        return { type: "BID", level: 4, strain: "C", ruleId: "O14_STRONG2C_3NT_STAYMAN" };
      }
      return { type: "BID", level: 4, strain: "NT", ruleId: "O14_STRONG2C_3NT_ACE_ASK" };
    }

    if (m.hp >= 7) {
      return { type: "BID", level: 4, strain: "NT", ruleId: "O14_STRONG2C_3NT_SLAM_ACE_ASK" };
    }
  }

  // The positive 2♦ response followed by opener's 2NT rebid has no
  // source-backed responder continuation yet. Keep it explicitly manual.
  if (
    bids.length === 2 &&
    !actorIsOpener &&
    firstResponse.strain === "D" &&
    openerRebid.strain === "NT" &&
    openerRebid.level === 2
  ) {
    return { type: "PASS", ruleId: "O14_STRONG2C_POSITIVE_2D_2NT_CONTINUATION_MANUAL_REVIEW" };
  }

  if (
    bids.length === 2 &&
    !actorIsOpener &&
    firstResponse.strain === "H" &&
    openerRebid.strain === "NT" &&
    openerRebid.level === 2 &&
    m.hp <= 2
  ) {
    return { type: "PASS", ruleId: "O14_STRONG2C_NEGATIVE_2NT_PASS_0_2" };
  }

  if (bids.length === 2 && !actorIsOpener && openerRebid.strain === "NT") {
    return { type: "PASS", ruleId: "O14_STRONG2C_2NT_CONTINUATION_NOT_YET_MAPPED" };
  }

  return { type: "PASS", ruleId: "O14_STRONG2C_SEQUENCE_PENDING" };
}
