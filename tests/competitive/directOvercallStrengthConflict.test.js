import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/09-source-ambiguities-register.md"),"utf8"));
const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/direct_overcall_strength_quality_conflict.json"),"utf8"));

test("direct-overcall source conflict remains explicitly unresolved",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.match(doc,/M-17/);
 assert.match(doc,/12–17 HP/i);
 assert.match(doc,/10–16 HP/i);
 assert.match(doc,/good 5\+ suit/i);
 assert.ok(fixture.guardrails.includes("Conflict unresolved"));
});

test("settled good-suit definition is preserved verbatim in fixture",()=>{
 const item=fixture.sources.find(x=>x.layer==="good_suit_definition");
 assert.match(item.rule,/2 honors A\/K\/Q\/J/i);
 assert.match(item.rule,/1 honor plus at least 2 of 10\/9\/8/i);
});
