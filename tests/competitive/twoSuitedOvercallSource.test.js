import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/two_suited_overcall_examples.json"),"utf8"));

test("two-suited source examples are retained as four distinct contexts",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.equal(fixture.examples.length,4);
 assert.deepEqual(fixture.examples.map(x=>x.opening),["1C","1D","1H","1S"]);
});

test("source example suit pairs are preserved without rotation logic",()=>{
 assert.deepEqual(fixture.examples[0].cuePairs,[["S","H"],["S","D"]]);
 assert.deepEqual(fixture.examples[0].ntPair,["H","D"]);
 assert.deepEqual(fixture.examples[1].cuePairs,[["S","H"],["S","C"]]);
 assert.deepEqual(fixture.examples[1].ntPair,["H","C"]);
 assert.deepEqual(fixture.examples[2].cuePairs,[["S","C"],["S","D"]]);
 assert.deepEqual(fixture.examples[2].ntPair,["C","D"]);
 assert.deepEqual(fixture.examples[3].cuePairs,[["H","C"],["H","D"]]);
 assert.deepEqual(fixture.examples[3].ntPair,["C","D"]);
});

test("project exclusions and unresolved qualitative source terms are preserved",()=>{
 assert.ok(fixture.guardrails.includes("Unusual 2NT disabled in project"));
 assert.ok(fixture.guardrails.includes("Numeric strength/quality undefined"));
 assert.ok(fixture.guardrails.includes("4NT is always ace/key-card ask"));
});
