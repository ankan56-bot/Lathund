import test from "node:test";
import assert from "node:assert/strict";
import { familyB } from "../../../src/modules/stord/families/familyB.js";

const state = (calls, callSeats, nextSeat = "S") => ({
  firstContract: { type: "BID", level: 1, strain: "H" },
  firstContractSeat: "N",
  calls,
  callSeats,
  nextSeat
});
const m = { hp: 12 };

test("family B redoubles only in the immediate response auction", () => {
  const result = familyB({
    state: state([
      { type: "BID", level: 1, strain: "H" },
      { type: "DOUBLE" }
    ], ["N", "E"]),
    m
  });
  assert.equal(result.type, "REDOUBLE");
  assert.equal(result.ruleId, "S_B_REDOUBLE_10_PLUS");
});

test("family B does not reuse the redouble rule after a call has intervened", () => {
  const result = familyB({
    state: state([
      { type: "BID", level: 1, strain: "H" },
      { type: "DOUBLE" },
      { type: "PASS" }
    ], ["N", "E", "S"], "W"),
    m
  });
  assert.equal(result.type, "PASS");
  assert.equal(result.ruleId, "S_B_WEAK_RESPONSE_MATRIX_NOT_FULLY_DEFINED");
});
