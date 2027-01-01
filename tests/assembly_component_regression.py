#!/usr/bin/env python3
"""Assembly/component transform and collision regression tests against production helpers."""
from pathlib import Path
import re, subprocess, sys

root = Path(__file__).resolve().parents[1]
src = (root / "js" / "index.js").read_text(encoding="utf-8")

def extract_function(name):
    m = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", src)
    if not m:
        raise AssertionError(f"Function {name} not found")
    start = m.start(); brace = m.end() - 1; depth = 0; quote = None; esc = False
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
            if depth == 0: return src[start:i+1]
    raise AssertionError(f"Unclosed function {name}")

helpers = "\n".join(extract_function(n) for n in ("normalizeCompTransform", "normalizeAllCompTransforms", "rectsOverlap"))
js = r'''
const assert = require('node:assert/strict');
const COMP_KEYS = ["battery", "mcu", "driver", "driver2", "reg"];
let compTransform = {
 battery:{x:0,y:24,rot:0,deck:"lower"}, mcu:{x:-22,y:-20,rot:0,deck:"lower"},
 driver:{x:22,y:-12,rot:0,deck:"lower"}, driver2:{x:22,y:-36,rot:0,deck:"lower"}, reg:{x:0,y:-62,rot:90,deck:"lower"}
};
''' + helpers + r'''
// Normalize malformed persisted transform values without allowing NaN/Infinity into geometry.
let t = normalizeCompTransform({x:"NaN",y:Infinity,rot:"bad",deck:"ceiling"},{x:12,y:-8,rot:180,deck:"upper"});
assert.deepEqual(t,{x:12,y:-8,rot:180,deck:"upper"});
// Clamp hostile/extreme coordinates and canonicalize quarter-turn rotation.
t = normalizeCompTransform({x:999999,y:-999999,rot:271,deck:"upper"});
assert.deepEqual(t,{x:5000,y:-5000,rot:270,deck:"upper"});
// Negative and oversized rotations normalize into [0, 360).
t = normalizeCompTransform({x:1.23456,y:-2.34567,rot:-90,deck:"lower"});
assert.deepEqual(t,{x:1.235,y:-2.346,rot:270,deck:"lower"});
// Unknown deck falls back to a safe deck.
assert.equal(normalizeCompTransform({deck:"invalid"},{deck:"lower"}).deck,"lower");
// Loading a partial project keeps default transforms for omitted component keys.
normalizeAllCompTransforms({battery:{x:5,y:6,rot:90,deck:"upper"}});
assert.deepEqual(compTransform.battery,{x:5,y:6,rot:90,deck:"upper"});
assert.deepEqual(compTransform.mcu,{x:-22,y:-20,rot:0,deck:"lower"});
// Collision detection catches overlap, clearance violation, and ignores separated/deck-independent caller cases.
const a={xMin:0,xMax:10,yMin:0,yMax:10}, b={xMin:10.5,xMax:20,yMin:2,yMax:8}, c={xMin:11.1,xMax:20,yMin:2,yMax:8};
assert.equal(rectsOverlap(a,b,1),true);
assert.equal(rectsOverlap(a,c,1),false);
assert.equal(rectsOverlap(a,b,0),false);
assert.equal(rectsOverlap(a,{xMin:NaN,xMax:2,yMin:0,yMax:2},1),false);
assert.equal(rectsOverlap(a,b,-4),false);
console.log('PASS: 12 assembly/component assertions');
'''
r = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if r.stdout: print(r.stdout, end="")
if r.stderr: print(r.stderr, file=sys.stderr, end="")
if r.returncode: sys.exit(r.returncode)

# Integration guards ensure the helpers are actually used by load, selection and geometry validation.
checks = {
    "project load normalizes persisted component transforms": "normalizeAllCompTransforms(payload.compTransform)" in src,
    "component selection rejects unknown component keys": "if (!COMP_KEYS.includes(key) || !compTransform[key]) return;" in src,
    "component collision uses shared rectangle helper": "a.deckLevel === b.deckLevel && rectsOverlap(a, b, 1)" in src,
    "lower-deck electronics are checked against motor bodies": 'a.deckLevel !== "upper" && motorBoxes.some(m => rectsOverlap(a, m, 1))' in src,
    "manual coordinates reject non-finite input": "if (!Number.isFinite(x) || !Number.isFinite(y)) return;" in src,
}
for label, ok in checks.items():
    if not ok: raise AssertionError(label)
print(f"PASS: {len(checks)} assembly integration guards")
