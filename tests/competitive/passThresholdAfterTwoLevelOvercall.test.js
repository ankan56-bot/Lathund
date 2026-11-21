import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/09-source-ambiguities-register.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/response_pass_1s_2d_threshold_conflict.json"),"utf8"));

test("Pass threshold after 1S-2D stays manual at the 9-point conflict",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.equal(fixture.sources[0].pass_band,"0–9 HP/STP");
 assert.equal(fixture.sources[1].pass_band,"0–8 HP/STP");
 assert.match(doc,/M-18/);
 assert.ok(fixture.guardrails.includes("9-point pass remains manual"));
});
