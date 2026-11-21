import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/23-source-availability-audit.md"),"utf8");

test("source availability limitations are explicit and source references are not overstated",()=>{
 assert.match(doc,/original source file did not return|original source file/i);
 assert.match(doc,/inherited references/i);
 assert.match(doc,/not independent source verification/i);
 assert.match(doc,/RULEBOOK_V13_CHECKED/i);
 assert.match(doc,/SOURCE_NOT_AVAILABLE/i);
});
