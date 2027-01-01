#!/usr/bin/env python3
"""DXF import/export regression checks using the production JavaScript helpers."""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
SOURCE = (ROOT / "js" / "index.js").read_text(encoding="utf-8")


def extract_function(name: str) -> str:
    m = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", SOURCE)
    if not m:
        raise RuntimeError(f"Function not found: {name}")
    start = m.start(); i = SOURCE.find("{", start); depth = 0
    quote = None; escaped = line = block = False
    while i < len(SOURCE):
        c = SOURCE[i]; n = SOURCE[i + 1] if i + 1 < len(SOURCE) else ""
        if line:
            if c == "\n": line = False
        elif block:
            if c == "*" and n == "/": block = False; i += 1
        elif quote:
            if escaped: escaped = False
            elif c == "\\": escaped = True
            elif c == quote: quote = None
        elif c in "'\"`": quote = c
        elif c == "/" and n == "/": line = True; i += 1
        elif c == "/" and n == "*": block = True; i += 1
        elif c == "{": depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0: return SOURCE[start:i + 1]
        i += 1
    raise RuntimeError(f"Unclosed function: {name}")


js = extract_function("dxfParseLoops") + "\n" + extract_function("nestTransformPoint") + "\n" + extract_function("nestingExportReadiness") + "\n" + extract_function("exportNestDXF")
js += r'''
const assert = require("node:assert/strict");
const dxf = body => "0\nSECTION\n2\nHEADER\n" + body + "0\nENDSEC\n0\nSECTION\n2\nENTITIES\n";
const end = "0\nENDSEC\n0\nEOF\n";
const squareLW = "0\nLWPOLYLINE\n90\n4\n70\n1\n10\n0\n20\n0\n10\n10\n20\n0\n10\n10\n20\n5\n10\n0\n20\n5\n";
let r = dxf("9\n$INSUNITS\n70\n4\n") + squareLW + end;
let parsed = dxfParseLoops(r);
assert.equal(parsed.loops.length, 1, "closed LWPOLYLINE recognized");
assert.equal(Math.abs(parsed.loops[0].reduce((a,p,i,A)=>a+p.x*A[(i+1)%A.length].y-A[(i+1)%A.length].x*p.y,0)/2), 50, "LWPOLYLINE area retained");
assert.equal(parsed.unitScale, 1, "millimeter units retained");
r = dxf("9\n$INSUNITS\n70\n1\n") + "0\nLWPOLYLINE\n90\n4\n70\n1\n10\n0\n20\n0\n10\n1\n20\n0\n10\n1\n20\n1\n10\n0\n20\n1\n" + end;
parsed = dxfParseLoops(r);
assert.equal(parsed.unitScale, 25.4, "inch units converted to mm");
assert.equal(Math.max(...parsed.loops[0].map(p=>p.x)), 25.4, "inch coordinates scaled");
const unitCases = [[0,1],[1,25.4],[2,304.8],[3,1609344],[4,1],[5,10],[6,1000],[7,1000000],[8,0.0000254],[9,0.0254],[10,914.4],[11,1e-7],[12,1e-6],[13,0.001],[14,100],[15,10000],[16,100000],[17,1e9],[18,149597870700000],[19,9.460730472e18],[20,3.085677581e19]];
for (const [unit, scale] of unitCases) {
  const unitDxf = dxf(`9\n$INSUNITS\n70\n${unit}\n`) + squareLW + end;
  const unitParsed = dxfParseLoops(unitDxf);
  assert.ok(Math.abs(unitParsed.unitScale / scale - 1) < 1e-12 || unitParsed.unitScale === scale, `INSUNITS ${unit} converts to millimeters`);
}
const polyline = "0\nPOLYLINE\n8\nCUT_OUTER\n66\n1\n70\n1\n0\nVERTEX\n10\n0\n20\n0\n0\nVERTEX\n10\n10\n20\n0\n0\nVERTEX\n10\n10\n20\n5\n0\nVERTEX\n10\n0\n20\n5\n0\nSEQEND\n";
parsed = dxfParseLoops(dxf("") + polyline + end);
assert.equal(parsed.loops.length, 1, "classic POLYLINE closed loop recognized");
assert.equal(parsed.loops[0].length, 4, "classic POLYLINE vertices retained");
const lines = "0\nLINE\n10\n0\n20\n0\n11\n10\n21\n0\n0\nLINE\n10\n10\n20\n0\n11\n10\n21\n5\n0\nLINE\n10\n10\n20\n5\n11\n0\n21\n5\n0\nLINE\n10\n0\n20\n5\n11\n0\n21\n0\n";
parsed = dxfParseLoops(dxf("") + lines + end);
assert.equal(parsed.loops.length, 1, "connected LINE entities assembled into loop");
assert.equal(parsed.loops[0].length, 4, "LINE loop vertices retained");
const bulge = "0\nLWPOLYLINE\n90\n2\n70\n1\n10\n10\n20\n0\n42\n1\n10\n-10\n20\n0\n";
parsed = dxfParseLoops(dxf("") + bulge + end);
assert.equal(parsed.loops.length, 1, "bulge polyline recognized");
assert.ok(parsed.loops[0].length > 10, "bulge arc is tessellated");
const arcAndChord = "0\nARC\n10\n0\n20\n0\n40\n10\n50\n0\n51\n180\n0\nLINE\n10\n-10\n20\n0\n11\n10\n21\n0\n";
parsed = dxfParseLoops(dxf("") + arcAndChord + end);
assert.equal(parsed.loops.length, 1, "ARC and LINE assemble into a closed loop");
assert.ok(Math.abs(Math.abs(parsed.loops[0].reduce((a,p,i,A)=>a+p.x*A[(i+1)%A.length].y-A[(i+1)%A.length].x*p.y,0)/2) - Math.PI*50) < 1.5, "semicircle area is approximated correctly");
// Large-radius ARC must adaptively add segments to keep chord error near 0.05 mm.
const largeArc = "0\nARC\n10\n0\n20\n0\n40\n1000\n50\n0\n51\n90\n";
parsed = dxf("") + largeArc + end;
parsed = dxfParseLoops(parsed);
// ARC alone is open, so test the generated segmentation through its assembled LINE chord closure.
const largeArcWithChord = largeArc + "0\nLINE\n10\n0\n20\n1000\n11\n1000\n21\n0\n";
parsed = dxfParseLoops(dxf("") + largeArcWithChord + end);
assert.equal(parsed.loops.length, 1, "large-radius ARC and chord form a closed loop");
assert.ok(parsed.loops[0].length > 19, "large-radius ARC uses adaptive tessellation beyond fixed 5-degree sampling");
let maxSagitta = 0;
for (let q = 0; q < parsed.loops[0].length - 1; q++) {
  const a = parsed.loops[0][q], b = parsed.loops[0][q + 1];
  const da = Math.atan2(a.y, a.x), db = Math.atan2(b.y, b.x);
  let delta = Math.abs(db - da); if (delta > Math.PI) delta = 2 * Math.PI - delta;
  if (Math.abs(Math.hypot(a.x,a.y) - 1000) < 0.01 && Math.abs(Math.hypot(b.x,b.y) - 1000) < 0.01) maxSagitta = Math.max(maxSagitta, 1000 * (1 - Math.cos(delta / 2)));
}
assert.ok(maxSagitta <= 0.051, "large-radius ARC chord sagitta is at most approximately 0.05 mm");
// A valid placement on sheet 2 must export with the correct X offset and no ReferenceError.
let downloaded = null, toast = "";
const computeNesting = () => ({W:300,H:200,sheets:2,util:50,placed:[{pt:{minX:10,minY:20,w:40,h:20,outerLayer:"CUT_OUTER",innerLayer:"CUT_INNER",drillLayer:"DRILL",outer:[{x:10,y:20},{x:50,y:20},{x:50,y:40},{x:10,y:40}],inner:[],holes:[],code:"CH-01"},sheet:1,sheetW:300,x:5,y:7,w:40,h:20,rot:false}],unfit:[]});
const showToast = s => { toast=s; };
const triggerDownload = (blob, name) => { downloaded={blob,name}; };
const currentProjectName = "Round Trip";
const Blob = class { constructor(parts, opts) { this.parts=parts; this.type=opts.type; } };
exportNestDXF();
assert.ok(downloaded, "nesting DXF download is triggered");
assert.match(downloaded.name, /Round_Trip_nesting\.dxf$/);
const output = downloaded.blob.parts.join("");
assert.match(output, /10\n345\.000\n20\n7\.000/, "second-sheet part uses X sheet offset");
assert.match(output, /CH-01/ , "part label emitted");
assert.match(toast, /DXF nesting diekspor/);
console.log("PASS: 40 DXF parser, 21 INSUNITS conversion, polyline, bulge, adaptive ARC, LINE-chain and nesting-export assertions");
'''
result = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if result.stdout: print(result.stdout, end="")
if result.stderr: print(result.stderr, file=sys.stderr, end="")
sys.exit(result.returncode)
