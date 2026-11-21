import test from "node:test";
import assert from "node:assert/strict";
import { handMetrics } from "../../src/core/hand.js";

test("handMetrics rejects duplicate rank ten represented as 10 and T in same suit", () => {
  const hand = { C: ["10", "T", "A"], D: ["K", "Q", "J"], H: ["9", "8", "7"], S: ["6", "5", "4", "3"] };
  assert.throws(() => handMetrics(hand), /Duplicate rank in suit C/);
});

test("handMetrics accepts rank ten aliases when only one appears in a suit", () => {
  const hand = { C: ["10", "A", "K"], D: ["Q", "J", "9"], H: ["8", "7", "6"], S: ["5", "4", "3", "2"] };
  const metrics = handMetrics(hand);
  assert.equal(metrics.totalCards, 13);
  assert.equal(metrics.hp, 10);
});

test("handMetrics accepts T as a rank ten and calculates high-card points normally", () => {
  const hand = { C: ["T", "A", "K"], D: ["Q", "J", "9"], H: ["8", "7", "6"], S: ["5", "4", "3", "2"] };
  const metrics = handMetrics(hand);
  assert.equal(metrics.hp, 10);
  assert.equal(metrics.lengths.C, 3);
});
