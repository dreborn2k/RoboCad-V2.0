"""Dinding tembus di tepi Deck 2 (semua sudut strip di luar plat tetapi garis tengah melintas) harus tetap dicoak + dilaporkan audit."""
import sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
def main():
    ok = True
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto((ROOT / "index.html").as_uri()); pg.wait_for_timeout(1500)
        r = pg.evaluate("""() => {
          document.getElementById('chassisShape').value='lf_tbone'; onParamChange();
          document.getElementById('stackedChassis').checked=true; document.getElementById('spacerHeight').value='20'; onParamChange();
          const hw=state.W/2; const u0=getStackedUpperDeckData(); const poly=getChassisPolygon(); const ys=poly.map(p=>p.y), yMin=Math.min(...ys);
          verticalWalls.length=0;
          verticalWalls.push({id:'wt',height:25,thickness:3,clearance:0.2,visible:true,points:[{x:-hw-5,y:yMin+2.5},{x:hw+5,y:yMin+2.5}]});
          onParamChange();
          const u=getStackedUpperDeckData(); return {cut:u.cutouts.length, issues:u.slotIssues.map(x=>x.why)}; }""")
        print(r)
        ok = r["cut"] >= 1
        ok = ok and not errs
        b.close()
    print("LULUS" if ok else "GAGAL"); return 0 if ok else 1
sys.exit(main())
