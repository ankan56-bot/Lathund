import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/22-balancing-v13-crosscheck.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/balancing_1h_v13_crosscheck.json"),"utf8"));

test("balancing crosscheck preserves exact context and manual branches",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.deepEqual(fixture.auction,["1H","Pass","Pass","?"]);
 assert.ok(fixture.guardrails.includes("No suit rotation"));
 assert.match(doc,/2–3 HP weaker/i);
 assert.match(doc,/not applied automatically/i);
 assert.match(doc,/both manual/i);
});
