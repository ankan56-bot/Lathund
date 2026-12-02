import test from "node:test";
import assert from "node:assert/strict";
import * as engine from "../../src/engine/engine.js";

test("public engine facade exposes decision and shared analysis APIs", () => {
  for (const name of ["chooseBid", "handMetrics", "auctionState", "activeModule"]) {
    assert.equal(typeof engine[name], "function", name + " must remain public");
  }
});

test("public engine facade does not expose UI-specific modules", () => {
  assert.equal("render" in engine, false);
  assert.equal("newDeal" in engine, false);
});
