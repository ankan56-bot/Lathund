import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const fixture=JSON.parse(fs.readFileSync(path.join(process.cwd(),"tests/fixtures/mothand/weak_opening_stord_boundary_v13.json"),"utf8"));

test("weak-opening STÖRD project boundary is inactive and penalty double is explicit",()=>{
 assert.equal(fixture.status,"project_boundary_only_inactive");
 assert.equal(fixture.rules.find(x=>x.call==="X").meaning,"penalty double");
 assert.equal(fixture.rules.find(x=>x.call==="2NT").status,"manual_review");
 assert.equal(fixture.rules.find(x=>x.call==="splinter").status,"disabled");
 assert.ok(fixture.guardrails.includes("No evaluator activation"));
});
