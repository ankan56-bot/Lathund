import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/lead_directing_doubles_1nt.json"),"utf8"));

test("lead-directing double source examples are exact and manual only",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.equal(fixture.contexts.length,2);
 assert.ok(fixture.contexts.every(c=>c.status==="manual_review"));
});

test("only the two source contexts are catalogued",()=>{
 assert.deepEqual(fixture.contexts.map(c=>c.sequence),[["1NT","Pass","2C","?"],["1NT","Pass","2H","?"]]);
 assert.deepEqual(fixture.contexts.map(c=>c.suit),["C","H"]);
 assert.ok(fixture.guardrails.includes("Exact contexts only; no generalization"));
});

test("source's normally five-card qualifier is not hardened into a rule",()=>{
 assert.ok(fixture.contexts.every(c=>c.suit_length.normally_min===5));
 assert.ok(fixture.guardrails.includes("Normally 5+ is not an absolute threshold"));
});
