import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/19-mothand-weak-preempt-contexts.md"),"utf8");
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/weak_preempt_context_inventory.json"),"utf8"));

test("weak preempt MOTHAND contexts are listed separately, without rule rotation",()=>{
 assert.equal(fixture.status,"context_inventory_only");
 assert.deepEqual(fixture.contexts.slice(0,3).map(x=>x.opening),["2D","2H","2S"]);
 assert.ok(fixture.contexts.every(x=>x.status!=="active"));
 assert.ok(fixture.guardrails.includes("No suit rotation"));
 assert.match(doc,/MOTHAND weak-opening defense/i);
 assert.match(doc,/different module/i);
});
