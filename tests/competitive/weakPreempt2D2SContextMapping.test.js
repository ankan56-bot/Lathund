import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/24-weak-preempt-2d-2s-context-mapping.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/weak_preempt_2d_2s_context_mapping.json"),"utf8"));

test("2D and 2S weak-preempt contexts are mapped separately without activating inferred rules",()=>{
 assert.equal(fixture.status,"source_category_mapping_manual_only");
 assert.deepEqual(fixture.contexts.map(x=>x.opening),["2D","2S"]);
 assert.ok(fixture.contexts.every(c=>c.candidates.every(x=>x.status==="manual_review"||x.status==="excluded")));
 assert.ok(fixture.guardrails.includes("No suit rotation"));
 assert.ok(fixture.guardrails.includes("No activation"));
 assert.ok(fixture.contexts[1].candidates.some(x=>x.bid==="2NT"&&x.status==="manual_review"&&x.stopper_required==="spades"));
 assert.match(doc,/Exact 2♦ context/);
 assert.match(doc,/Exact 2♠ context/);
 assert.match(doc,/does not copy the 2♥ table/i);
});
