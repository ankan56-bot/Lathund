import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root=process.cwd();
const fixture=JSON.parse(fs.readFileSync(path.join(root,"tests/fixtures/mothand/masterregelbook_v13_boundary.json"),"utf8"));
const doc=fs.readFileSync(path.join(root,"docs/mothand/17-masterregelbook-v13-mothand-boundary-matrix.md"),"utf8");

test("Masterregelbok v13 mothand boundary fixture remains source-review only",()=>{
 assert.equal(fixture.status,"source_review_only");
 assert.ok(fixture.categories.every(x=>["manual","disabled_manual","inactive","source_project_boundary"].includes(x.status)));
 assert.ok(fixture.guardrails.includes("No automatic activation"));
});

test("MOTHAND and STÖRD are explicit separate contexts",()=>{
 assert.match(doc,/MOTHAND means opponents have opened/i);
 assert.match(doc,/STÖRD means our side opened/i);
 assert.match(doc,/do not blend a takeout double/i);
});

test("project-level convention locks are included in the boundary matrix",()=>{
 assert.match(doc,/4NT is always ace\/key-card ask/i);
 assert.match(doc,/Stenberg is only direct 1-suit opening–2NT response/i);
 assert.match(doc,/No mechanical suit rotation/i);
});

test("every category remains manual/inactive until exact-sequence quality gate",()=>{
 assert.match(doc,/MANUELL KONTROLL/i);
 assert.match(doc,/positive and negative fixtures/i);
 assert.match(doc,/Exact auction\/context and seat/i);
});
