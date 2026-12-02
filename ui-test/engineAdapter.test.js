import test from "node:test";
import assert from "node:assert/strict";
import { parseHand, parseAuction, getBidDecision } from "./engineAdapter.js";

test("parses a complete 13-card hand", () => {
  const hand = parseHand("C:AK4\nD:Q72\nH:KJ83\nS:Q96");
  assert.equal(Object.values(hand).flat().length, 13);
});

test("rejects incomplete hands and duplicate cards", () => {
  assert.throws(() => parseHand("C:AK4 D:Q72"), /13 cards/);
  assert.throws(() => parseHand("C:AKQJ10 D:Q72 H:KJ83 S:Q96"), /Duplicate card/);
});

test("normalizes pass and suit-symbol auction calls", () => {
  const auction = parseAuction("1♠ P 2♥ Pass");
  assert.equal(auction.length, 4);
});

test("rejects a decision request when it is not the selected seat's turn", () => {
  const hand = parseHand("C:AK4\nD:Q72\nH:KJ83\nS:Q96");
  assert.throws(() => getBidDecision({ hand, auction: ["1C"], dealer: "N", seat: "N" }), /It is E's turn/);
});
