import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/21-takeout-double-response-v13-crosscheck.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/takeout_double_response_v13_crosscheck.json"),"utf8"));

test("takeout-double crosscheck keeps exact sequences and manual boundaries",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.equal(fixture.exact_sequences.length,2);
 assert.ok(fixture.guardrails.includes("No HP/STP substitution"));
 assert.match(doc,/Strong Pass.*manual/i);
 assert.match(doc,/governing metric is not resolved|does not specify the governing metric/i);
 assert.match(doc,/STP-dependent support branches require externally supplied STP/i);
});
