#!/usr/bin/env python3
"""Regression tests for 3D assembly preflight and AABB interference screening."""
from pathlib import Path
import re, subprocess, sys
root=Path(__file__).resolve().parents[1]
src=(root/'js'/'viewer_3d.js').read_text(encoding='utf-8')
html=(root/'viewer_3d.html').read_text(encoding='utf-8')
css=(root/'css'/'viewer_3d.css').read_text(encoding='utf-8')
def extract(name):
    m=re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{",src)
    if not m: raise AssertionError(f'missing {name}')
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
    raise AssertionError(f'unclosed {name}')
js=r'''
const assert=require('node:assert/strict');
'''+ '\n'.join(extract(n) for n in ['robocadAabbOverlap3D','robocadValidateAssemblyData3D']) + r'''
let d=robocadAabbOverlap3D({min:{x:0,y:0,z:0},max:{x:10,y:10,z:10}},{min:{x:8,y:2,z:3},max:{x:12,y:8,z:9}});
assert.deepEqual(d,{x:2,y:6,z:6});
assert.equal(robocadAabbOverlap3D({min:{x:0,y:0,z:0},max:{x:1,y:1,z:1}},{min:{x:1,y:0,z:0},max:{x:2,y:1,z:1}}),null);
assert.equal(robocadAabbOverlap3D({min:{x:0,y:0,z:0},max:{x:1,y:1,z:1}},{min:{x:.6,y:.6,z:.6},max:{x:2,y:2,z:2}},.5),null);
assert.equal(robocadAabbOverlap3D(null,{}),null);
assert.equal(robocadAabbOverlap3D({min:{x:0,y:0,z:0},max:{x:1,y:1,z:1}},{min:{x:0,y:0,z:0},max:{x:NaN,y:1,z:1}}),null);
let v=robocadValidateAssemblyData3D({name:'ok',inputs:{chassisWidth:165,chassisLength:175,chassisThickness:3},cadPolygons:{exactLayout:{}}});
assert.equal(v.ok,true);assert.equal(v.errors.length,0);assert.equal(v.warnings.length,0);
v=robocadValidateAssemblyData3D({inputs:{chassisWidth:0}});assert.equal(v.ok,false);assert.equal(v.errors.length,1);assert.ok(v.warnings.length>=1);
v=robocadValidateAssemblyData3D({inputs:{chassisLength:'NaN'}});assert.equal(v.ok,false);
v=robocadValidateAssemblyData3D({inputs:{chassisThickness:5001}});assert.equal(v.ok,false);
v=robocadValidateAssemblyData3D(null);assert.equal(v.ok,false);
v=robocadValidateAssemblyData3D({inputs:{},cadPolygons:{outer:[[0,0],[1,1]]}});assert.equal(v.ok,false);
v=robocadValidateAssemblyData3D({inputs:{chassisWidth:165},cadPolygons:{}});assert.equal(v.ok,true);assert.equal(v.warnings.length,1);
console.log('PASS: 12 3D assembly AABB/preflight assertions');
'''
r=subprocess.run(['node','-e',js],capture_output=True,text=True)
if r.stdout: print(r.stdout,end='')
if r.stderr: print(r.stderr,file=sys.stderr,end='')
if r.returncode: sys.exit(r.returncode)
checks={
 '3D inspection button exists':'inspectAssembly3D()' in html,
 'inspection result modal exists':'assemblyInspectionModal' in html,
 'AABB disclaimer visible':'bukan Boolean mesh' in html,
 'design preflight runs before build':'const preflight = robocadValidateAssemblyData3D(design);' in src,
 'AABB checks electronics versus motors':'["elec", "motors"]' in src,
 'AABB checks electronics versus walls':'["elec", "walls"]' in src,
 'floor check excludes wheel group':'["elec", "motors"]' in src and 'item.box.min.y < -0.5' in src,
 'inspection report has responsive scroll styling':'.inspect-results' in css,
}
for label,ok in checks.items():
    if not ok: raise AssertionError(label)
print(f'PASS: {len(checks)} 3D viewer integration guards')
