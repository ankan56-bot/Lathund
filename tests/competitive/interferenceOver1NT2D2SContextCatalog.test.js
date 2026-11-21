import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/25-1nt-interference-2d-2s-exact-context-gap-catalog.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/interference_over_1nt_2d_2s.json") ,"utf8"));

test("1NT interference 2D/2S catalogs are exact and remain manual",()=>{
 assert.equal(fixture.status,"generic_source_category_mapping_manual_only");
 assert.deepEqual(fixture.contexts.slice(0,2).map(x=>x.auction),[["1NT","2D","Pass","?"],["1NT","2S","Pass","?"]]);
 assert.ok(fixture.contexts.slice(0,2).every(c=>c.candidates.every(x=>x.status==="manual_review")));
 assert.equal(fixture.contexts[2].status,"exact_context_not_extracted");
 assert.equal(fixture.contexts[3].status,"exact_context_not_extracted");
 assert.ok(fixture.guardrails.includes("No activation"));
 assert.match(doc,/1NT – 2♦/);
 assert.match(doc,/1NT – 2♠/);
 assert.match(doc,/does not specify a complete table/i);
});
