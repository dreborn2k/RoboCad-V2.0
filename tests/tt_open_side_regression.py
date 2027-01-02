"""TT Vertikal: dinamo di coakan terbuka Deck 2 tidak membatasi spacer; opsi 'sisi ban tanpa dinding' mencabut status gagal wallholes."""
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
          set('driveType','4wd'); set('motorPreset','tt_motor_vertikal'); set('stackedChassis',true); set('spacerHeight','30'); set('genMotorMounts',true);
          set('ttOpenTireSide',false); verticalWalls.length=0; onParamChange();
          const A=()=>{const a=runDesignAudit(); const g=id=>(a.find(x=>x.id===id)||{}).status; return {stack:g('stack'),wallholes:g('wallholes')}};
          const off=A(); set('ttOpenTireSide',true); onParamChange(); const on=A();
          return {off,on,pass:motorsPassDeck2Notch()}; }""")
        print(r)
        ok = r["pass"] and r["off"]["stack"] == "pass" and r["off"]["wallholes"] == "fail" and r["on"]["wallholes"] != "fail" and not errs
        b.close()
    print("LULUS" if ok else "GAGAL"); return 0 if ok else 1
sys.exit(main())
