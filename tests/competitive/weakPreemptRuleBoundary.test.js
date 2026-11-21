import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("weak-opening STÖRD and MOTHAND source layers stay separate",()=>{
 const doc=fs.readFileSync(path.join(process.cwd(),"docs/mothand/16-weak-preempt-defense-project-boundary.md"),"utf8");
 assert.match(doc,/not the same module as/i);
 assert.match(doc,/penalty/i);
 assert.match(doc,/no weak-opening defense is automatically generated/i);
 assert.match(doc,/do not mechanically rotate/i);
 assert.match(doc,/manual/i);
});
