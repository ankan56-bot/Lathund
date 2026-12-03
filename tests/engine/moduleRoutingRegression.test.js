import test from "node:test";
import assert from "node:assert/strict";
import { auctionState, activeModule } from "../../src/core/auction.js";

test("OSTORD remains active while opponents pass after our opening", () => {
  const state = auctionState(["1♣", "Pass"], "N");
  assert.equal(activeModule(state, "S"), "OSTORD");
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
  const state = auctionState(["1♣", "X", "XX"], "N");
  assert.equal(state.doubleState, 2);
  assert.equal(state.lastContractSeat, "N");
  assert.equal(state.nextSeat, "W");
});

test("fourth-hand opening after three passes remains legal", () => {
  assert.equal(auctionState(["Pass", "Pass", "Pass", "1♣"], "N").firstContract.level, 1);
});

test("auction accepts exactly three passes after a contract and rejects any later call", () => {
  assert.equal(auctionState(["1♣", "Pass", "Pass", "Pass"], "N").passes, 3);
  assert.throws(() => auctionState(["1♣", "Pass", "Pass", "Pass", "Pass"], "N"), /Auction already ended/);
});

test("auction rejects a fourth pass before any contract", () => {
  assert.throws(() => auctionState(["Pass", "Pass", "Pass", "Pass", "Pass"], "N"), /Auction already ended/);
});

test("auction validates double/redouble turn and preserves the contract", () => {
  const state = auctionState(["1♣", "X", "XX"], "N");
  assert.equal(state.doubleState, 2);
  assert.equal(state.lastContractSeat, "N");
  assert.equal(state.nextSeat, "W");
});

test("auction rejects a second double before a redouble", () => {
  assert.throws(() => auctionState(["1♣", "X", "Pass", "X"], "N"), /Illegal double/);
});

test("auction rejects a redouble without a preceding double", () => {
  assert.throws(() => auctionState(["1♣", "Pass", "XX"], "N"), /Illegal redouble/);
});

test("auction rejects a contract bid that does not outrank the current contract", () => {
  assert.throws(() => auctionState(["1♥", "1♠", "1♠"], "N"), /Illegal bid/);
});

test("auction closes after three passes following a redouble", () => {
  const state = auctionState(["1♣", "X", "XX", "Pass", "Pass", "Pass"], "N");
  assert.equal(state.doubleState, 2);
  assert.equal(state.passes, 3);
  assert.throws(() => auctionState(["1♣", "X", "XX", "Pass", "Pass", "Pass", "Pass"], "N"), /Auction already ended/);
});

test("auction allows a new contract to reset the pass count and double state", () => {
  const state = auctionState(["1♣", "X", "Pass", "1♦", "Pass"], "N");
  assert.equal(state.lastContract.strain, "D");
  assert.equal(state.doubleState, 0);
  assert.equal(state.passes, 1);
});
