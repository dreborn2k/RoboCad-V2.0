"""Dinding bracket terkunci pada coakan dinamo: ikut bergeser saat wheelbase / offset sumbu berubah; dinding tersambung ikut; bisa dimatikan."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
def main():
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_timeout(1500)
        r = pg.evaluate("""() => {
          const set=(id,v)=>{const e=document.getElementById(id); if(e.type==='checkbox') e.checked=v; else e.value=v;};
          set('driveType','4wd'); set('motorPreset','tt_motor_vertikal'); set('wheelbase4wd','68'); set('wallFollowMotor',true);
          verticalWalls.length=0; onParamChange();
          const bx=geom.motorBoxes.find(m=>m.id==='M_L_0'), ay=bx.ay, x0=bx.xMin;
          const mk=(id,pts)=>({id,name:id,align:'right',thickness:3,clearance:0.2,height:45,jointType:'tab',cornerJoint:'finger_joint',material:'acrylic',color:'#10b981',visible:true,points:pts});
          verticalWalls.push(mk('u1',[{x:x0,y:ay-11.7},{x:x0+19,y:ay-11.7},{x:x0+19,y:ay+11.7},{x:x0,y:ay+11.7}]));
          verticalWalls.push(mk('j1',[{x:x0-26,y:ay+27},{x:x0,y:ay+27},{x:x0,y:ay+11.7}]));   // tersambung ke ujung u1
          onParamChange();
          const rel=()=>{const b2=geom.motorBoxes.find(m=>m.id==='M_L_0'), w=verticalWalls[0]; return [Math.min(...w.points.map(q=>q.y))-b2.yMin, Math.min(...w.points.map(q=>q.x))-b2.xMin].map(v=>+v.toFixed(3));};
          const r0=rel(); set('wheelbase4wd','80'); onParamChange(); const r1=rel();
          set('axleOffsetPct','5'); onParamChange(); const r2=rel();
          const j=verticalWalls[1].points[2], u=verticalWalls[0].points[3]; const joined=Math.hypot(j.x-u.x,j.y-u.y)<0.01;
          set('wallFollowMotor',false); set('wheelbase4wd','60'); onParamChange(); const r3=rel();
          return {r0,r1,r2,r3,joined,anch:verticalWalls[0].anchor&&verticalWalls[0].anchor.id}; }""")
        print(r)
        ok = r["r0"] == r["r1"] == r["r2"] and r["joined"] and r["anch"] == "M_L_0" and r["r3"] != r["r0"] and not errs
        b.close()
    print("LULUS" if ok else "GAGAL"); return 0 if ok else 1
sys.exit(main())
