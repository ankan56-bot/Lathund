import test from "node:test";
import assert from "node:assert/strict";
import { auctionState, activeModule } from "../../src/core/auction.js";

test("OSTORD remains active while opponents pass after our opening", () => {
  const state = auctionState(["1♣", "Pass", "Pass"], "N");
  assert.equal(activeModule(state, "W"), "OSTORD");
});

test("STORD activates after opponent intervention and persists through later passes", () => {
  const state = auctionState(["1♣", "1♥", "Pass", "Pass"], "N");
  assert.equal(activeModule(state, "N"), "STORD");
});

test("MOTHAND is distinct when opponents make the opening contract", () => {
  const state = auctionState(["1♣"], "N");
  assert.equal(activeModule(state, "E"), "MOTHAND");
});

test("MOTHAND is not activated by an opponent's intervention over our opening when queried for our side", () => {
  const state = auctionState(["1♣", "1♥"], "N");
  assert.equal(activeModule(state, "S"), "STORD");
});

test("double and redouble are retained in the complete auction state", () => {
  const state = auctionState(["1♣", "Double", "Redouble"], "N");
  assert.equal(state.doubleState, 2);
  assert.equal(state.lastContractSeat, "N");
  assert.equal(state.nextSeat, "W");
});
