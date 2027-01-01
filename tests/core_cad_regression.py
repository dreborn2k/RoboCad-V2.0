#!/usr/bin/env python3
"""Core CAD view/coordinate regression tests; evaluates the actual source functions."""
from pathlib import Path
import re, subprocess, sys

src = Path(__file__).resolve().parents[1] / "js" / "index.js"
text = src.read_text(encoding="utf-8")

def extract_function(name):
    m = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", text)
    if not m:
        raise AssertionError(f"Function {name} not found")
    start = m.start()
    brace = text.find("{", m.start())
    depth = 0
    quote = None
    esc = False
    for i in range(brace, len(text)):
        c = text[i]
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
                return text[start:i+1]
    raise AssertionError(f"Unclosed function {name}")

functions = "\n".join(extract_function(n) for n in ("screenToWorld", "stepZoom", "fitView"))
js = r'''
const assert = require('node:assert/strict');
let state = { W: 400, L: 400, stackedChassis: false };
let layers = { ortho: false };
let geom = {};
let view = { zoom: 2.1, panX: 0, panY: 0, userAdjusted: false };
let viewport = { w: 240, h: 180 };
let rendered = 0;
function getViewportSize(){ return viewport; }
function renderCAD(){ rendered++; }
''' + functions + r'''
// Large design on a narrow/tall mobile viewport must actually fit when orthographic views are off.
fitView(true);
const spanW = state.W * 1.45 + 60;
const spanH = state.L * 1.35 + 70;
assert.ok(view.zoom <= viewport.w / spanW + 1e-9, `width fit failed: ${view.zoom} > ${viewport.w/spanW}`);
assert.ok(view.zoom <= viewport.h / spanH + 1e-9, `height fit failed: ${view.zoom} > ${viewport.h/spanH}`);
assert.ok(view.zoom >= 0.25, 'fit zoom must respect shared minimum');
// Zoom-out control must use the same lower bound as fit and pinch zoom.
view.zoom = 0.26; stepZoom(0.1);
assert.equal(view.zoom, 0.25);
// Coordinate mapping: center and inverse scaling/sign convention remain stable.
viewport = { w: 800, h: 600 }; view.zoom = 2; view.panX = 35; view.panY = -20;
const p = screenToWorld(435, 280);
assert.ok(Math.abs(p.x) < 1e-12 && Math.abs(p.y) < 1e-12, `origin transform failed: ${JSON.stringify(p)}`);
const q = screenToWorld(475, 240);
assert.ok(Math.abs(q.x - 20) < 1e-12 && Math.abs(q.y - 20) < 1e-12, `world scale/sign failed: ${JSON.stringify(q)}`);
console.log('PASS: 5 Core CAD viewport, zoom and coordinate assertions');
'''
r = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if r.stdout: print(r.stdout, end="")
if r.stderr: print(r.stderr, file=sys.stderr, end="")
sys.exit(r.returncode)
