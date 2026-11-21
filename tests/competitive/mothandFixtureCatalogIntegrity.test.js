import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const dir=path.join(process.cwd(),"tests/fixtures/mothand");
const catalogFiles=[
 "balancing_sequences.json",
 "partner_responses_after_overcall.json",
 "takeout_double_continuations.json"
];
const catalogs=catalogFiles.map(name=>JSON.parse(fs.readFileSync(path.join(dir,name),"utf8")));
const sourceOnlyFiles=[
 "defense_vs_weak_2h.json",
 "lead_directing_doubles_1nt.json",
 "lightner_double_source.json",
 "masterregelbook_v13_boundary.json",
 "responsive_double_1d_x_2d.json",
 "two_suited_overcall_examples.json"
];
const sourceOnly=sourceOnlyFiles.map(name=>JSON.parse(fs.readFileSync(path.join(dir,name),"utf8")));

test("catalog-only sequence fixtures have traceable, unique case IDs",()=>{
 for(const catalog of catalogs){
  assert.equal(catalog.catalog_type,"fixture_catalog_only_not_executable");
  assert.ok(catalog.source && catalog.description);
  const ids=new Set();
  for(const item of catalog.cases){
   assert.ok(item.id && item.source && item.meaning && item.status, "case missing trace fields");
   assert.ok(Array.isArray(item.auction) && item.auction.length>0, "case missing exact auction");
   assert.ok(item.call, "case missing call");
   assert.ok(!ids.has(item.id), "duplicate case ID");
   ids.add(item.id);
  }
 }
});

test("specialized source-review fixtures cannot silently become active",()=>{
 for(const fixture of sourceOnly){
  assert.equal(fixture.status,"source_review_only",fixture.module);
  assert.ok(fixture.source || fixture.definition || fixture.context || fixture.sequence_context || fixture.categories);
  assert.ok(Array.isArray(fixture.guardrails) && fixture.guardrails.length>=3);
 }
});

test("catalog and source-review fixtures do not claim executable engine behavior",()=>{
 const all=[...catalogs,...sourceOnly];
 for(const fixture of all){
  const text=JSON.stringify(fixture).toLowerCase();
  assert.ok(!text.includes('"active": true'));
  assert.ok(!text.includes('"executable": true'));
 }
});
