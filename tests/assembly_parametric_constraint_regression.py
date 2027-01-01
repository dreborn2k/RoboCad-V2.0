#!/usr/bin/env python3
"""Regression tests for bidirectional assembly and axle parametric constraints."""
from pathlib import Path
import re, subprocess, sys
root=Path(__file__).resolve().parents[1]
src=(root/'js'/'index.js').read_text(encoding='utf-8')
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
const ASM_COMPONENT_KEYS=['battery','mcu','driver','driver2','reg'];
const ASM_RELATION_LABELS={mirrorX:'Simetri X',alignX:'Sejajar X',alignY:'Sejajar Y',fixedOffset:'Offset tetap',centerX:'Centerline X'};
let assemblyConstraints=[];
let compTransform={battery:{x:20,y:10},mcu:{x:0,y:0},driver:{x:5,y:8},driver2:{x:0,y:0},reg:{x:0,y:0}};
'''+ '\n'.join(extract(n) for n in ['asmNormalizeConstraints','asmApplyConstraints','asmWouldCreateCycle','asmConstrainAxles']) + r'''
const near=(a,b,t=.001)=>assert.ok(Math.abs(a-b)<=t,`${a} != ${b}`);
assemblyConstraints=[{type:'mirrorX',source:'battery',target:'mcu',dx:0,dy:0}];
asmApplyConstraints('battery');near(compTransform.mcu.x,-20);near(compTransform.mcu.y,10);
compTransform.mcu.x=35;compTransform.mcu.y=7;asmApplyConstraints('mcu');near(compTransform.battery.x,-35);near(compTransform.battery.y,7);
assemblyConstraints=[{type:'alignX',source:'battery',target:'mcu',dx:0,dy:0}];compTransform.battery.x=13;asmApplyConstraints('battery');near(compTransform.mcu.x,13);
assemblyConstraints=[{type:'alignY',source:'battery',target:'mcu',dx:0,dy:0}];compTransform.mcu.y=42;asmApplyConstraints('mcu');near(compTransform.battery.y,42);
assemblyConstraints=[{type:'fixedOffset',source:'battery',target:'mcu',dx:12,dy:-5}];compTransform.battery={x:4,y:9};asmApplyConstraints('battery');near(compTransform.mcu.x,16);near(compTransform.mcu.y,4);
compTransform.mcu={x:30,y:11};asmApplyConstraints('mcu');near(compTransform.battery.x,18);near(compTransform.battery.y,16);
assemblyConstraints=[{type:'centerX',source:'battery',target:null,dx:0,dy:0}];compTransform.battery.x=77;asmApplyConstraints('battery');near(compTransform.battery.x,0);
assemblyConstraints=[{type:'mirrorX',source:'battery',target:'mcu',dx:0,dy:0},{type:'alignY',source:'battery',target:'driver',dx:0,dy:0}];compTransform.battery={x:9,y:12};asmApplyConstraints('battery');near(compTransform.mcu.x,-9);near(compTransform.driver.y,12);
assert.equal(asmWouldCreateCycle('driver','mcu'),true);
let normalized=asmNormalizeConstraints([{type:'mirrorX',source:'battery',target:'mcu'},{type:'alignY',source:'mcu',target:'driver'},{type:'fixedOffset',source:'driver',target:'battery'}]);assert.equal(normalized.length,2);
normalized=asmNormalizeConstraints([{type:'centerX',source:'battery'},{type:'alignX',source:'battery',target:'mcu'}]);assert.equal(normalized.length,1);
let a=asmConstrainAxles(40,-30,'symmetric','front',90);near(a.rear,-40);
a=asmConstrainAxles(40,-30,'symmetric','rear',90);near(a.front,30);
a=asmConstrainAxles(40,-30,'wheelbase','front',100);near(a.rear,-60);
a=asmConstrainAxles(40,-30,'wheelbase','rear',100);near(a.front,70);
a=asmConstrainAxles(40,-30,'wheelbase','wheelbase',120);near(a.front,65);near(a.rear,-55);
a=asmConstrainAxles('bad',-30,'symmetric','front',90);assert.equal(a.ok,false);
a=asmConstrainAxles('',-30,'symmetric','front',90);assert.equal(a.ok,false);
console.log('PASS: 24 assembly parametric constraint assertions');
'''
r=subprocess.run(['node','-e',js],capture_output=True,text=True)
if r.stdout: print(r.stdout,end='')
if r.stderr: print(r.stderr,file=sys.stderr,end='')
if r.returncode: sys.exit(r.returncode)

integration={
 'assembly rules are serialized':'assemblyConstraints: Array.isArray(assemblyConstraints)' in src,
 'assembly rules are restored':'assemblyConstraints = asmNormalizeConstraints(payload.assemblyConstraints)' in src,
 'component manual position applies relations':'asmApplyConstraints(selectedCompKey)' in src,
 'component drag applies relations':'asmApplyConstraints(view.dragTarget)' in src,
 'auto-arrange reapplies relations':'asmApplyAllConstraints();' in src,
 'axle relation mode is stored':'assemblyAxleConstraint:' in src,
 'axle inputs route through relation handler':"onAxleConstraintInput('front')" in (root/'index.html').read_text(encoding='utf-8'),
}
for label,ok in integration.items():
    if not ok: raise AssertionError(label)
print(f'PASS: {len(integration)} assembly integration guards')
