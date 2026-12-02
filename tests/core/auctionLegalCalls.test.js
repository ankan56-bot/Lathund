import test from "node:test";
import assert from "node:assert/strict";
import { auctionState } from "../../src/core/auction.js";

test("auctionState accepts a legal double and redouble sequence", () => {
  const doubled = auctionState(["1H", "P", "P", "X"], "N");
  assert.equal(doubled.doubleState, 1);
  assert.equal(doubled.nextSeat, "N");
  const redoubled = auctionState(["1H", "P", "P", "X", "XX"], "N");
  assert.equal(redoubled.doubleState, 2);
  assert.equal(redoubled.nextSeat, "E");
});

test("auctionState rejects double by declaring side and redouble by opponents", () => {
  assert.throws(() => auctionState(["1H", "P", "X"], "N"), /Illegal double/);
  assert.throws(() => auctionState(["1H", "P", "P", "X", "P", "XX"], "N"), /Illegal redouble/);\n  assert.throws(() => auctionState(["1H", "P", "P", "X", "P", "P", "X"], "N"), /Illegal double/);
  assert.throws(() => auctionState(["1H", "P", "XX"], "N"), /Illegal redouble/);
});

test("auctionState accepts pass calls around a contract and preserves next seat", () => {
  const state = auctionState(["1S", "P", "2S", "P"], "E");
  assert.equal(state.nextSeat, "E");
  assert.equal(state.lastContract.level, 2);
  assert.equal(state.lastContract.strain, "S");
});
