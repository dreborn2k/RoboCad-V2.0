#!/usr/bin/env python3
"""Regression tests for mechanical/manufacturing geometric screening helpers."""
from pathlib import Path
import re, subprocess, sys

ROOT = Path(__file__).resolve().parents[1]
SRC = (ROOT / "js" / "index.js").read_text(encoding="utf-8")

def extract_function(name):
    m = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", SRC)
    if not m:
        raise AssertionError(f"Function {name} not found")
    start, brace = m.start(), m.end() - 1
    depth, quote, esc = 0, None, False
    for i in range(brace, len(SRC)):
        c = SRC[i]
        if quote:
            if esc: esc = False
            elif c == "\\": esc = True
            elif c == quote: quote = None
            continue
        if c in "'\"`": quote = c
        elif c == "{": depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return SRC[start:i + 1]
    raise AssertionError(f"Unclosed function {name}")

names = ["robocadPointSegmentDistance2D", "robocadPointInPolygon2D", "robocadHoleEdgeLigament", "robocadAuditHoleLigaments", "robocadWallSlenderness"]
helpers = "\n".join(extract_function(n) for n in names)
js = r'''
const assert = require('node:assert/strict');
''' + helpers + r'''
const square = [{x:0,y:0},{x:100,y:0},{x:100,y:80},{x:0,y:80}];
let r = robocadHoleEdgeLigament({x:10,y:10,d:6}, square);
assert.equal(r.valid, true); assert.equal(r.outside, false); assert.equal(r.ligament, 7);
r = robocadHoleEdgeLigament({x:4,y:10,d:6}, square);
assert.equal(r.ligament, 1);
r = robocadHoleEdgeLigament({x:-1,y:10,d:4}, square);
assert.equal(r.outside, true); assert.equal(r.ligament, -2);
r = robocadHoleEdgeLigament({x:10,y:10,d:0}, square);
assert.equal(r.valid, false);
assert.equal(robocadPointInPolygon2D({x:50,y:40}, square), true);
assert.equal(robocadPointInPolygon2D({x:120,y:40}, square), false);
assert.equal(robocadPointInPolygon2D({x:0,y:40}, square), true); // boundary
const issues = robocadAuditHoleLigaments([
  {x:4,y:10,d:6}, {x:4,y:10,d:6}, {x:10,y:10,d:6,isMezz:true},
  {x:50,y:40,d:4}, {x:120,y:40,d:4}
], square, 1.5);
assert.equal(issues.length, 2); // one weak edge + one outside; duplicate and mezz hole ignored
assert.equal(issues.filter(x => x.outside).length, 1);
assert.equal(issues.filter(x => !x.outside).length, 1);
const walls = robocadWallSlenderness([
  {height:30,thickness:3}, {height:60,thickness:3,visible:true}, {height:90,thickness:3,visible:false}
], 3, 25);
assert.equal(walls.length, 2); assert.equal(walls[1].ratio, 20);
assert.equal(robocadWallSlenderness(null).length, 0);
console.log('PASS: 12 mechanical/manufacturing helper assertions');
'''
r = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if r.stdout: print(r.stdout, end="")
if r.stderr: print(r.stderr, file=sys.stderr, end="")
if r.returncode: sys.exit(r.returncode)

guards = {
    "new mechanical screening is part of Design Audit": 'add("mech", "Mechanical & Manufacturing Screening"' in SRC,
    "main plate hole edge ligament is checked": "robocadAuditHoleLigaments(getAllDrillHoles(), deckPoly, 1.5)" in SRC,
    "separate pad/deck holes are excluded": "if (!h || h.isMezz || h.isUpper) return" in SRC,
    "wall slenderness threshold is disclosed": "w.ratio > 12" in SRC and "bukan prediksi beban tekuk" in SRC,
    "strength disclaimer prevents FEA overclaim": "bukan FEA atau sertifikasi struktur" in SRC,
    "mass estimate caveat is disclosed": "estimasi berbasis densitas dan bobot komponen preset" in SRC,
}
for label, ok in guards.items():
    if not ok: raise AssertionError(label)
print(f"PASS: {len(guards)} mechanical/manufacturing integration guards")
