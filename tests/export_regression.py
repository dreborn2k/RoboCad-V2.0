#!/usr/bin/env python3
"""Regression checks for DXF nesting export safety and placement transforms."""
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
    depth = 0
    quote = None
    escaped = line_comment = block_comment = False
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


js = "\n".join(extract_function(n) for n in ("nestTransformPoint", "nestingExportReadiness"))
js += r'''
const assert = require("node:assert/strict");
const pt = { minX: 10, minY: 20, w: 40, h: 20 };
const normal = { sheet: 0, sheetW: 300, x: 5, y: 7, rot: false };
assert.deepEqual(nestTransformPoint(pt, normal, {x:10,y:20}), {x:5,y:7});
assert.deepEqual(nestTransformPoint(pt, normal, {x:50,y:40}), {x:45,y:27});
const rotated = { sheet: 1, sheetW: 300, x: 5, y: 7, rot: true };
assert.deepEqual(nestTransformPoint(pt, rotated, {x:10,y:20}), {x:345,y:47});
assert.deepEqual(nestTransformPoint(pt, rotated, {x:50,y:40}), {x:365,y:7});
assert.equal(nestingExportReadiness({placed:[{}],unfit:[]}).ok, true);
assert.equal(nestingExportReadiness({placed:[{}],unfit:["CH-02"]}).ok, false);
assert.match(nestingExportReadiness({placed:[{}],unfit:["CH-02"]}).reason, /CH-02/);
assert.equal(nestingExportReadiness({placed:[],unfit:[]}).ok, false);
assert.equal(nestingExportReadiness(null).ok, false);
console.log("PASS: 9 DXF nesting/export assertions");
'''
res = subprocess.run(["node", "-e", js], text=True, capture_output=True)
print(res.stdout, end="")
if res.stderr: print(res.stderr, file=sys.stderr, end="")
if res.returncode: sys.exit(res.returncode)

export_body = extract_function("exportNestDXF")
assert "nestingExportReadiness(r)" in export_body
assert "if (!readiness.ok)" in export_body
assert "triggerDownload" in export_body
print("PASS: nesting export is guarded before file generation")

audit_body = SOURCE[SOURCE.find("// Validasi geometri hasil kompensasi kerf"):SOURCE.find('add("kerf"', SOURCE.find("// Validasi geometri hasil kompensasi kerf"))]
for token in ("buildWall2DCuttingParts", "getMezzPadsDXFLayout", "WALL_DXF_LAYERS.outer", "MEZZ_CUT_OUTER"):
    assert token in audit_body, f"Kerf audit missing {token}"
print("PASS: kerf audit includes wall panels and mezzanine pads")
