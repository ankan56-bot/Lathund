import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/lightner_double_source.json"),"utf8"));

test("Lightner source note remains inactive and separate",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.equal(fixture.definition.context,"normally against a slam contract");
 assert.ok(fixture.guardrails.includes("No activation"));
 assert.ok(fixture.guardrails.includes("Not an ordinary lead-directing double"));
});

test("Lightner source qualifiers are not hardened",()=>{
 assert.equal(fixture.definition.oftenBasedOn,"void");
 assert.equal(fixture.definition.sourceExampleRequestedLead,"heart");
 assert.ok(fixture.guardrails.includes("No exact auction trigger supplied"));
});
