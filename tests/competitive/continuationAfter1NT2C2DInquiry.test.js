import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/continuation_after_1nt_2c_2d_inquiry.json"),"utf8"));
const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/30-continuation-after-1nt-2c-2d-inquiry.md"),"utf8");

test("2D longest-major inquiry continuation is not invented without source",()=>{
 assert.deepEqual(fixture.auction,["1NT","2C","Pass","2D","Pass","?"]);
 assert.equal(fixture.status,"source_missing_manual_review");
 assert.deepEqual(fixture.candidates,[]);
 assert.ok(fixture.extracted_source_does_not_define.includes("strength_ranges"));
 assert.ok(fixture.extracted_source_does_not_define.includes("tie_break_when_majors_equal"));
 assert.ok(fixture.guardrails.includes("No inferred responses"));
 assert.match(doc,/No response options are activated or inferred/);
});
