import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/26-response-after-preempt-overcall-3d-3h.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/response_after_preempt_overcall_3d_3h.json"),"utf8"));

test("exact 3D preempt/3H overcall response source catalog preserves HP, STP and 4NT",()=>{
 assert.equal(fixture.status,"exact_source_example_manual_review_only");
 assert.deepEqual(fixture.auction,["3D","3H","Pass","?"]);
 assert.ok(fixture.candidates.every(x=>x.status==="manual_review"));
 assert.equal(fixture.candidates.find(x=>x.bid==="4D").stp_min,16);
 assert.equal(fixture.candidates.find(x=>x.bid==="4H").heart_support_min,3);
 assert.equal(fixture.candidates.find(x=>x.bid==="4NT").meaning,"ace_ask");
 assert.equal(fixture.candidates.find(x=>x.bid==="4NT").trump,"hearts");
 assert.match(doc,/HP and STP remain distinct/);
 assert.match(doc,/4NT is never natural/);
});
