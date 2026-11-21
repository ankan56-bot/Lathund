import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/partner_response_after_1nt_2c.json"),"utf8"));
const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/28-partner-response-after-1nt-2c.md"),"utf8");

test("exact 1NT-2C partner-response source example remains manual and preserves metrics",()=>{
 assert.deepEqual(fixture.auction,["1NT","2C","Pass","?"]);
 assert.equal(fixture.status,"exact_source_example_manual_review_only");
 assert.ok(fixture.candidates.every(x=>x.status==="manual_review"));
 assert.equal(fixture.candidates.find(x=>x.bid==="2D").meaning,"asks_partner_longest_major");
 assert.equal(fixture.candidates.find(x=>x.bid==="2H").stp.max,8);
 assert.equal(fixture.candidates.find(x=>x.bid==="3H").stp.min,9);
 assert.equal(fixture.candidates.find(x=>x.bid==="3H").stp.max,11);
 assert.equal(fixture.candidates.find(x=>x.bid==="4H").stp.min,12);
 assert.ok(fixture.unextracted.includes("Pass"));
 assert.match(doc,/No mechanical rotation/);
});
