#!/usr/bin/env python3
"""Regression tests for chassis envelope and motor-to-motor mechanical clearance."""
from pathlib import Path
import re, subprocess, sys

root = Path(__file__).resolve().parents[1]
src = (root / "js" / "index.js").read_text(encoding="utf-8")

def extract_function(name):
    m = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", src)
    if not m:
        raise AssertionError(f"Function {name} not found")
    start, brace = m.start(), m.end() - 1
    depth, quote, esc = 0, None, False
    for i in range(brace, len(src)):
        c = src[i]
        if quote:
            if esc: esc = False
            elif c == "\\": esc = True
            elif c == quote: quote = None
            continue
        if c in "'\"`": quote = c
        elif c == "{": depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0: return src[start:i + 1]
    raise AssertionError(f"Unclosed function {name}")

helpers = "\n".join(extract_function(n) for n in ("rectsOverlap", "findMotorBoxCollisions", "calcRobotOuterWidth"))
js = r'''
const assert = require('node:assert/strict');
''' + helpers + r'''
const box = (id, x0, x1, y0, y1) => ({id, xMin:x0, xMax:x1, yMin:y0, yMax:y1});
// Front and rear motors on the same side overlap in the longitudinal axis.
let hits = findMotorBoxCollisions([box('M_L_0',-30,-10,-20,10), box('M_L_1',-30,-10,-5,15)]);
assert.equal(hits.length, 1);
assert.equal(hits[0].a, 'M_L_0');
assert.equal(hits[0].b, 'M_L_1');
assert.equal(hits[0].overlapX, 20);
assert.equal(hits[0].overlapY, 15);
// Separated motors and edge-touching boxes are not collisions.
hits = findMotorBoxCollisions([box('front',-30,-10,10,25), box('rear',-30,-10,-25,-10)]);
assert.equal(hits.length, 0);
hits = findMotorBoxCollisions([box('a',0,10,0,10), box('b',10,20,0,10)]);
assert.equal(hits.length, 0);
// Invalid boxes are ignored safely.
hits = findMotorBoxCollisions([box('a',0,10,0,10), box('bad',NaN,20,0,10)]);
assert.equal(hits.length, 0);
assert.equal(findMotorBoxCollisions(null).length, 0);
// Robot width must account for negative and positive independent wheel offsets.
assert.equal(calcRobotOuterWidth(100, [45, -72], 20), 164);
assert.equal(calcRobotOuterWidth(100, [45, 72], 20), 164);
assert.equal(calcRobotOuterWidth(100, [20, 30], 20), 100);
assert.equal(calcRobotOuterWidth(100, [NaN, -60], 20), 140);
assert.equal(calcRobotOuterWidth(-1, [20], 20), 0);
console.log('PASS: 13 chassis mechanical assertions');
'''
r = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if r.stdout: print(r.stdout, end="")
if r.stderr: print(r.stderr, file=sys.stderr, end="")
if r.returncode: sys.exit(r.returncode)

checks = {
    "computeGeometry detects every motor-box pair collision": "const motorBoxCollisions = findMotorBoxCollisions(motorBoxes);" in src,
    "motor collision is exposed to telemetry": "motorCollision: minMotorGap < 0 || motorBoxCollisions.length > 0" in src,
    "outer width uses absolute wheel-center offsets": "calcRobotOuterWidth(W, wheelCenterXByAxle, wheelWidth)" in src,
    "Design Audit blocks overlapping motor bodies": 'geom.motorBoxCollisions.length' in src and '"Jarak & Tabrakan Dinamo"' in src,
}
for label, ok in checks.items():
    if not ok: raise AssertionError(label)
print(f"PASS: {len(checks)} chassis integration guards")
