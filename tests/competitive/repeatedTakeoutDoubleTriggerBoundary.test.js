import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/repeated_takeout_double_trigger_boundary.json"),"utf8"));
const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/29-repeated-takeout-double-trigger-boundary.md"),"utf8");

test("repeated takeout double remains distinct and trigger-incomplete",()=>{
 assert.equal(fixture.status,"source_boundary_manual_only");
 assert.equal(fixture.source_statement.second_double_min_hp,17);
 assert.ok(fixture.unresolved.includes("exact auction trigger"));
 assert.ok(fixture.unresolved.includes("exact partner continuation minimum"));
 assert.ok(fixture.guardrails.includes("No activation"));
 assert.ok(fixture.distinct_contexts.some(x=>x.id==="responsive_double"));
 assert.ok(fixture.distinct_contexts.some(x=>x.id==="doubler_rebid_after_weak_response"));
 assert.match(doc,/No numeric threshold is invented/);
 assert.match(doc,/Responsive double/);
});
