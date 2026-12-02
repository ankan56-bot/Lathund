import { pass } from "./shared.js";
import { side } from "../../../core/auction.js";

export function familyB({ state, m }) {
  const opening = state.firstContract;
  const firstOpponentAction = state.calls.find((call, index) =>
    index > 0 &&
    side(state.callSeats[index]) !== side(state.firstContractSeat) &&
    call.type !== "PASS"
  );

  // This narrow branch is only the immediate responder decision after
  // our one-level suit opening is doubled. Later doubles are not the same
  // auction and must not accidentally activate the redouble rule.
  const exactImmediateResponse =
    opening?.type === "BID" &&
    opening.level === 1 &&
    opening.strain !== "NT" &&
    firstOpponentAction?.type === "DOUBLE" &&
    state.calls.filter((call) => call.type !== "PASS").length === 2;

  if (exactImmediateResponse && m.hp >= 10) {
    return {
      type: "REDOUBLE",
      ruleId: "S_B_REDOUBLE_10_PLUS",
      doubleType: "PENALTY_INTEREST"
    };
  }

  return pass("S_B_WEAK_RESPONSE_MATRIX_NOT_FULLY_DEFINED");
}
