#!/usr/bin/env python3
"""Regression checks for the polygon predicates used by RoboCAD CAD/Production Gate."""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = (ROOT / "js" / "index.js").read_text(encoding="utf-8")


def extract_function(name: str) -> str:
    match = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", SOURCE)
    if not match:
        raise RuntimeError(f"Function not found: {name}")
    start = match.start()
    brace = SOURCE.find("{", match.start())
    depth, quote, escaped, line_comment, block_comment = 0, None, False, False, False
    i = brace
    while i < len(SOURCE):
        ch = SOURCE[i]
        nxt = SOURCE[i + 1] if i + 1 < len(SOURCE) else ""
        if line_comment:
            if ch == "\n": line_comment = False
        elif block_comment:
            if ch == "*" and nxt == "/": block_comment = False; i += 1
        elif quote:
            if escaped: escaped = False
            elif ch == "\\": escaped = True
            elif ch == quote: quote = None
        elif ch in "'\"`": quote = ch
        elif ch == "/" and nxt == "/": line_comment = True; i += 1
        elif ch == "/" and nxt == "*": block_comment = True; i += 1
        elif ch == "{": depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0: return SOURCE[start:i + 1]
        i += 1
    raise RuntimeError(f"Unclosed function: {name}")


names = ["lfOrient2D", "lfPointOnSegment", "lfSegmentsIntersectInclusive", "lfPolySignedArea", "lfPolySelfIntersects", "offsetPolygonMm"]
js = "\n".join(extract_function(name) for name in names)
js += r'''
const assert = require("node:assert/strict");
const p = pts => pts.map(([x,y]) => ({x,y}));
assert.equal(lfPolySelfIntersects(p([[0,0],[10,0],[10,10],[0,10]])), false, "valid rectangle");
assert.equal(lfPolySelfIntersects(p([[0,0],[10,10],[0,10],[10,0]])), true, "bow-tie crossing");
assert.equal(lfPolySelfIntersects(p([[0,0],[10,0],[5,0],[5,5],[0,5]])), true, "adjacent backtracking overlap");
assert.equal(lfPolySelfIntersects(p([[0,0],[10,0],[10,10],[0,10],[0,0]])), true, "duplicate closing point creates zero edge");
assert.equal(lfPolySelfIntersects(p([[0,0],[5,0],[10,0],[10,5],[0,5]])), false, "straight collinear continuation");
assert.equal(lfPolySelfIntersects(p([[0,0],[10,0],[10,10],[5,5],[0,10],[5,5]])), true, "non-adjacent repeated vertex");
const sq = p([[0,0],[10,0],[10,10],[0,10]]);
const outward = offsetPolygonMm(sq, 0.5);
const inward = offsetPolygonMm(sq, -0.5);
assert.equal(lfPolySelfIntersects(outward), false, "outward square kerf offset remains valid");
assert.equal(lfPolySelfIntersects(inward), false, "inward square kerf offset remains valid");
assert.ok(Math.abs(lfPolySignedArea(outward)) > Math.abs(lfPolySignedArea(sq)), "outward offset increases area");
assert.ok(Math.abs(lfPolySignedArea(inward)) < Math.abs(lfPolySignedArea(sq)), "inward offset decreases area");
console.log("PASS: 9 polygon/kerf regression assertions");
'''
result = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if result.stdout: print(result.stdout, end="")
if result.stderr: print(result.stderr, file=sys.stderr, end="")
sys.exit(result.returncode)
