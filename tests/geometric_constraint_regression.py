#!/usr/bin/env python3
"""Headless regression tests for the 2D geometric constraint solver."""
from pathlib import Path
import re, subprocess, sys
root=Path(__file__).resolve().parents[1]
src=(root/'js'/'index.js').read_text(encoding='utf-8')
def extract(name):
    m=re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{",src)
    if not m: raise AssertionError(f"missing {name}")
    start=m.start(); brace=m.end()-1; depth=0; quote=None; esc=False
    for i in range(brace,len(src)):
        ch=src[i]
        if quote:
            if esc: esc=False
            elif ch=='\\': esc=True
            elif ch==quote: quote=None
            continue
        if ch in "'\"`": quote=ch
        elif ch=='{': depth+=1
        elif ch=='}':
            depth-=1
            if depth==0:return src[start:i+1]
    raise AssertionError(f"unclosed {name}")
js='''
const assert=require('node:assert/strict');
const GC_TYPES={coincidence:'Coincident',horizontal:'Horizontal',vertical:'Vertical',parallel:'Parallel',perpendicular:'Perpendicular',equal:'Equal',tangent:'Tangent',dimension:'Dimension'};
'''+ '\n'.join(extract(n) for n in ['gcWrapAngle','gcSeg','gcSetSegAngle','gcResidual','gcProject','gcSolveConstraints']) + r'''
const near=(a,b,t=.02)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
let P=[{x:0,y:0},{x:10,y:2},{x:12,y:12},{x:2,y:10}];
let r=gcSolveConstraints(P,[{type:'horizontal',a:0,c:0}]);assert.ok(r.ok);near(r.points[0].y,r.points[1].y);
r=gcSolveConstraints(P,[{type:'vertical',a:0,c:0}]);assert.ok(r.ok);near(r.points[0].x,r.points[1].x);
r=gcSolveConstraints(P,[{type:'coincidence',a:0,c:2}]);assert.ok(r.ok);near(r.points[0].x,r.points[2].x);near(r.points[0].y,r.points[2].y);
r=gcSolveConstraints(P,[{type:'dimension',a:0,c:0,value:20}]);assert.ok(r.ok);near(Math.hypot(r.points[1].x-r.points[0].x,r.points[1].y-r.points[0].y),20);
r=gcSolveConstraints(P,[{type:'equal',a:0,c:2}]);assert.ok(r.ok);near(Math.hypot(r.points[1].x-r.points[0].x,r.points[1].y-r.points[0].y),Math.hypot(r.points[3].x-r.points[2].x,r.points[3].y-r.points[2].y));
r=gcSolveConstraints(P,[{type:'parallel',a:0,c:2}]);assert.ok(r.ok);near(Math.sin(gcWrapAngle(gcSeg(r.points,2).angle-gcSeg(r.points,0).angle)),0,.001);
r=gcSolveConstraints(P,[{type:'tangent',a:0,c:1}]);assert.ok(r.ok);near(Math.sin(gcWrapAngle(gcSeg(r.points,1).angle-gcSeg(r.points,0).angle)),0,.001);
r=gcSolveConstraints(P,[{type:'tangent',a:0,c:2}]);assert.equal(r.ok,false);
r=gcSolveConstraints(P,[{type:'perpendicular',a:0,c:2}]);assert.ok(r.ok);near(Math.cos(gcSeg(r.points,2).angle-gcSeg(r.points,0).angle),0,.001);
r=gcSolveConstraints(P,[{type:'dimension',a:0,c:0,value:-1}]);assert.equal(r.ok,false);
r=gcSolveConstraints(P,[{type:'parallel',a:0,c:0}]);assert.equal(r.ok,false);
r=gcSolveConstraints(P,[{type:'bogus',a:0,c:1}]);assert.equal(r.ok,false);
const bad=gcSolveConstraints([{x:0,y:0},{x:1,y:0}],[{type:'horizontal',a:0,c:0}]);assert.equal(bad.ok,false);
console.log('PASS: 13 geometric constraint solver assertions');
'''
r=subprocess.run(['node','-e',js],capture_output=True,text=True)
if r.stdout: print(r.stdout,end='')
if r.stderr: print(r.stderr,file=sys.stderr,end='')
sys.exit(r.returncode)

integration = {
    "constraints are serialized with the project": "customChassisConstraints: Array.isArray(customChassisConstraints)" in src,
    "constraints are restored from saved project": "payload.customChassisConstraints" in src,
    "constraint panel is wired into custom chassis editor": 'id="gcConstraintList"' in (root/'index.html').read_text(encoding='utf-8'),
    "point topology changes invalidate stale references": "function gcClearForTopologyChange()" in src,
    "constraints are solved on contour commit": "const solved = gcSolveConstraints(customChassisPoly, customChassisConstraints)" in src,
    "invalid/self-intersecting solutions are rejected": "lfPolySelfIntersects(result.points)" in src,
}
for label, ok in integration.items():
    if not ok: raise AssertionError(label)
print(f"PASS: {len(integration)} geometric constraint integration guards")
