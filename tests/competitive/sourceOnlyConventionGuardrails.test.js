import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root=process.cwd();
const files=[
 "tests/fixtures/mothand/defense_vs_weak_2h.json",
 "tests/fixtures/mothand/responsive_double_1d_x_2d.json",
 "tests/fixtures/mothand/lead_directing_doubles_1nt.json",
 "tests/fixtures/mothand/two_suited_overcall_examples.json",
 "tests/fixtures/mothand/lightner_double_source.json"
];
const fixtures=files.map(f=>JSON.parse(fs.readFileSync(path.join(root,f),"utf8")));

test("source-only specialized competitive conventions remain non-activated",()=>{
 for (const fixture of fixtures) assert.equal(fixture.status,"source_review_only");
});

test("source-only fixtures retain manual review and project guardrails",()=>{
 for (const fixture of fixtures) {
   assert.ok(fixture.guardrails.some(x=>/manual|review|activation|inactive|disabled|catalog/i.test(x)),
     `missing manual-review guardrail in ${fixture.module}`);
   assert.ok(fixture.guardrails.some(x=>/4NT.*ace|4NT.*key-card/i.test(x)),
     `missing 4NT guardrail in ${fixture.module}`);
 }
});

test("coverage gap map explicitly rejects mechanical rotation",()=>{
 const doc=fs.readFileSync(path.join(root,"docs/mothand/15-competitive-sequence-gap-map.md"),"utf8");
 assert.match(doc,/not suit-rotated/i);
 assert.match(doc,/No mechanical suit rotation/i);
 assert.match(doc,/source-only|manual/i);
});
