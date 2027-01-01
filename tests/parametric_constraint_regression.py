#!/usr/bin/env python3
"""Regression tests for safe parametric formulas, dependency ordering and edit history."""
from pathlib import Path
import re, subprocess, sys

root = Path(__file__).resolve().parents[1]
src = (root / "js" / "index.js").read_text(encoding="utf-8")

def extract_function(name):
    m = re.search(rf"function\s+{re.escape(name)}\s*\([^)]*\)\s*\{{", src)
    if not m:
        raise AssertionError(f"Function {name} not found")
    start, brace = m.start(), m.end() - 1
    depth, quote, esc, template = 0, None, False, False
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
            if depth == 0: return src[start:i + 1]
    raise AssertionError(f"Unclosed function {name}")

helpers = '''
const PRO_FN = { min: Math.min, max: Math.max, round: Math.round, abs: Math.abs, sqrt: Math.sqrt, floor: Math.floor, ceil: Math.ceil, PI: Math.PI };
''' + "\n".join(extract_function(n) for n in ("proEval", "proRulePlan"))
js = r'''
const assert = require('node:assert/strict');
''' + helpers + r'''
let v = { chassisWidth: 100, chassisLength: 175, chassisThickness: 3 };
assert.equal(proEval('2+3*4', v), 14);
assert.equal(proEval('-(2+3)*4', v), -20);
assert.equal(proEval('min(chassisWidth, 80)+max(2, 5)', v), 85);
assert.equal(proEval('round(sqrt(81))+abs(-2)', v), 11);
assert.ok(Math.abs(proEval('PI*2', v) - Math.PI*2) < 1e-12);
assert.equal(proEval('1.5e2/3', v), 50);
assert.equal(proEval('17%5', v), 2);
assert.equal(proEval('ceil(2.01)+floor(3.99)', v), 6);
assert.throws(() => proEval('globalThis.alert(1)', v));
assert.throws(() => proEval('unknownField+1', v), /variabel tidak dikenal/);
assert.throws(() => proEval('1/0', v), /bukan angka hingga/);
assert.throws(() => proEval('sqrt(-1)', v), /bukan angka hingga/);
assert.throws(() => proEval('1 2', v), /token berlebih/);
assert.throws(() => proEval('min()', v), /minimal 1 argumen/);
assert.throws(() => proEval('abs(1,2)', v), /membutuhkan 1 argumen/);
assert.throws(() => proEval('2^3', v));
assert.throws(() => proEval('x'.repeat(241), v), /terlalu panjang/);
assert.throws(() => proEval('1;alert(1)', v));
assert.equal(proEval('max(1,min(5,3))+2', v), 5);

const allowed = new Set(['chassisWidth','chassisLength','chassisThickness']);
let plan = proRulePlan([
  {id:'chassisThickness',expr:'chassisLength/50'},
  {id:'chassisLength',expr:'chassisWidth*1.2'}
], allowed);
assert.equal(plan.errors.length, 0);
assert.deepEqual(plan.ordered.map(x => x.id), ['chassisLength','chassisThickness']);
plan = proRulePlan([{id:'chassisLength',expr:'chassisWidth*2'},{id:'chassisThickness',expr:'chassisLength/10'}], allowed);
assert.deepEqual(plan.ordered.map(x => x.id), ['chassisLength','chassisThickness']);
plan = proRulePlan([{id:'chassisLength',expr:'chassisWidth'},{id:'chassisLength',expr:'chassisThickness'}], allowed);
assert.ok(plan.errors.length >= 2);
plan = proRulePlan([{id:'chassisLength',expr:'chassisWidth'},{id:'chassisWidth',expr:'chassisLength'}], allowed);
assert.ok(plan.errors.length === 2 && /siklus/.test(plan.errors[0].message));
plan = proRulePlan([{id:'notAField',expr:'chassisWidth'}], allowed);
assert.match(plan.errors[0].message, /tujuan tidak valid/);
plan = proRulePlan([{id:'chassisLength',expr:'chassisWidth',off:true}], allowed);
assert.equal(plan.ordered.length, 0);
console.log('PASS: 25 parametric formula and dependency assertions');
'''
r = subprocess.run(["node", "-e", js], text=True, capture_output=True)
if r.stdout: print(r.stdout, end="")
if r.stderr: print(r.stderr, file=sys.stderr, end="")
if r.returncode: sys.exit(r.returncode)

checks = {
    "formula evaluator no longer executes dynamic JavaScript": "new Function(" not in extract_function("proEval"),
    "parametric rules are topologically ordered": "proRulePlan(paramRules, allowed)" in src,
    "rule results are staged before commit": "plan.ordered.forEach(r => { const el = $(r.id); if (el) el.value = staged[r.id]; })" in src,
    "rule output respects input min/max": "nv < min || nv > max" in src,
    "Undo snapshot can be captured before editing": "proInstallParamUndoHooks" in src and 'addEventListener("focusin"' in src,
    "parameter input handler suppresses post-edit duplicate snapshot": "proSkipUndoPush = proParamEditActive" in src,
    "rule target selector applies and persists the change": 'paramRules[${i}].id=this.value;proParamApplyAll()' in src,
}
for label, ok in checks.items():
    if not ok: raise AssertionError(label)
print(f"PASS: {len(checks)} parametric integration guards")
