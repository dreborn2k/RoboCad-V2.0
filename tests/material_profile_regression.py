#!/usr/bin/env python3
"""Regression tests for material profile and wall mass screening."""
from pathlib import Path
import re, subprocess, sys
ROOT = Path(__file__).resolve().parents[1]
SRC = (ROOT / 'js' / 'index.js').read_text(encoding='utf-8')
def extract(name):
    m = re.search(rf'function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{', SRC)
    if not m: raise AssertionError(f'{name} missing')
    start, brace = m.start(), m.end()-1
    depth=0; quote=None; esc=False
    for i in range(brace, len(SRC)):
        c=SRC[i]
        if quote:
            if esc: esc=False
            elif c=='\\': esc=True
            elif c==quote: quote=None
            continue
        if c in "'\"`": quote=c
        elif c=='{': depth+=1
        elif c=='}':
            depth-=1
            if depth==0: return SRC[start:i+1]
    raise AssertionError(f'{name} unclosed')
js = "const assert=require('node:assert/strict');\n" + '\n'.join(extract(n) for n in ['robocadMaterialProfile','robocadEstimateWallMaterialMass']) + r'''
let p=robocadMaterialProfile('acrylic');
assert.equal(p.key,'acrylic'); assert.equal(p.densityMin,1.17); assert.ok(p.modulusMax>p.modulusMin);
p=robocadMaterialProfile('plywood'); assert.equal(p.key,'plywood'); assert.ok(p.densityMax>p.densityMin);
p=robocadMaterialProfile('3dprint'); assert.equal(p.key,'3dprint'); assert.ok(p.densityMax>p.densityMin);
assert.equal(robocadMaterialProfile('unknown').key,'acrylic');
const walls=[
 {points:[{x:0,y:0},{x:100,y:0}],height:20,thickness:3,material:'acrylic'},
 {points:[{x:0,y:0},{x:100,y:0}],height:20,thickness:3,material:'plywood'},
 {points:[{x:0,y:0},{x:0,y:100}],height:20,thickness:3,material:'3dprint'},
 {points:[{x:0,y:0},{x:100,y:0}],height:20,thickness:3,material:'acrylic',visible:false}
];
let r=robocadEstimateWallMaterialMass(walls);
assert.equal(r.wallCount,3); assert.equal(r.unknownGeometry,0); assert.ok(r.minGrams>0); assert.ok(r.maxGrams>r.minGrams);
assert.deepEqual(Object.keys(r.byMaterial).sort(),['3dprint','acrylic','plywood']);
assert.ok(r.byMaterial.plywood.maxGrams>r.byMaterial.plywood.minGrams);
r=robocadEstimateWallMaterialMass([{points:[{x:0,y:0}],height:20,thickness:3}]);
assert.equal(r.wallCount,0); assert.equal(r.unknownGeometry,1);
r=robocadEstimateWallMaterialMass(null); assert.equal(r.wallCount,0);
console.log('PASS: 15 material profile/mass assertions');
'''
r=subprocess.run(['node','-e',js],text=True,capture_output=True)
if r.stdout: print(r.stdout,end='')
if r.stderr: print(r.stderr,file=sys.stderr,end='')
if r.returncode: sys.exit(r.returncode)
guards={
 'material profiles include acrylic, plywood and 3D print': all(x in SRC for x in ["acrylic: { key: 'acrylic'", "plywood: { key: 'plywood'", "'3dprint': { key: '3dprint'"]),
 'wall material mass estimate integrated into audit': 'robocadEstimateWallMaterialMass(verticalWalls, state.wallMaterial' in SRC,
 'material modulus is explicitly reference-only': 'Modulus elastisitas yang ditampilkan hanya rentang referensi material' in SRC,
 'no FEA or certification claim': 'bukan FEA atau sertifikasi struktur' in SRC,
 'unknown geometry disclosed': 'dinding tidak masuk estimasi massa' in SRC,
}
for label,ok in guards.items():
 if not ok: raise AssertionError(label)
print(f'PASS: {len(guards)} material integration guards')
