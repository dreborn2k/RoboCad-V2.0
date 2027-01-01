#!/usr/bin/env python3
"""Regression tests for DXF loop nesting classification and polygon collision."""
from pathlib import Path
import re, subprocess, sys
ROOT = Path(__file__).resolve().parents[1]
SOURCE = (ROOT / 'js' / 'index.js').read_text(encoding='utf-8')
def extract(name):
    m = re.search(rf'function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{', SOURCE)
    if not m: raise RuntimeError(f'missing function {name}')
    start=m.start(); i=SOURCE.find('{',m.start()); depth=0; quote=None; esc=False; line=False; block=False
    while i < len(SOURCE):
        c=SOURCE[i]; n=SOURCE[i+1] if i+1<len(SOURCE) else ''
        if line:
            if c=='\n': line=False
        elif block:
            if c=='*' and n=='/': block=False; i+=1
        elif quote:
            if esc: esc=False
            elif c=='\\': esc=True
            elif c==quote: quote=None
        elif c in "'\"`": quote=c
        elif c=='/' and n=='/': line=True; i+=1
        elif c=='/' and n=='*': block=True; i+=1
        elif c=='{': depth+=1
        elif c=='}':
            depth-=1
            if depth==0: return SOURCE[start:i+1]
        i+=1
    raise RuntimeError(f'unclosed {name}')
names=['chPolyArea','lfOrient2D','lfPointOnSegment','lfSegmentsIntersectInclusive','lfPtInPoly','dxfClassifyLoops','cpPolysOverlap']
js='\n'.join(extract(n) for n in names)+r'''
const assert=require('node:assert/strict');
const p=a=>a.map(([x,y])=>({x,y}));
const outer=p([[0,0],[20,0],[20,20],[0,20]]);
const hole=p([[5,5],[15,5],[15,15],[5,15]]);
const island=p([[8,8],[12,8],[12,12],[8,12]]);
let c=dxfClassifyLoops([outer,hole,island]);
assert.equal(c[0].role,'island','outer contour classified as material island');
assert.equal(c[1].role,'hole','nested contour classified as hole');
assert.equal(c[1].parent,0,'hole parent is outer contour');
assert.equal(c[2].depth,2,'nested island depth is two');
assert.equal(c[2].role,'island','island inside hole is material');
assert.equal(dxfClassifyLoops([outer,p([[30,30],[35,30],[35,35],[30,35]])]).length,2,'disjoint contours retained');
assert.equal(cpPolysOverlap(p([[0,0],[10,0],[10,10],[0,10]]),p([[10,0],[20,0],[20,10],[10,10]])),true,'shared edge is collision');
assert.equal(cpPolysOverlap(p([[0,0],[10,0],[10,10],[0,10]]),p([[10,10],[20,10],[20,20],[10,20]])),true,'shared vertex is collision');
assert.equal(cpPolysOverlap(p([[0,0],[10,0],[10,10],[0,10]]),p([[9,9],[20,9],[20,20],[9,20]])),true,'area overlap is collision');
assert.equal(cpPolysOverlap(p([[0,0],[10,0],[10,10],[0,10]]),p([[11,0],[20,0],[20,10],[11,10]])),false,'separated polygons do not collide');
console.log('PASS: 10 hole/collision regression assertions');
'''
r=subprocess.run(['node','-e',js],text=True,capture_output=True)
if r.stdout: print(r.stdout,end='')
if r.stderr: print(r.stderr,file=sys.stderr,end='')
sys.exit(r.returncode)
