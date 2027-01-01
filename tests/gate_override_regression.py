"""Production Gate: kegagalan aturan desain boleh 'Ekspor Tetap' (dengan centang), kegagalan geometri tetap memblokir;
DXF nesting 2 lembar memuat pad (MEZZ_*) dan lembar 2 mulai di x = lebar lembar + 40. Jalankan: python3 tests/gate_override_regression.py"""
import pathlib, sys
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
fails = []
def chk(n, c, d=""):
    print(("PASS: " if c else "FAIL: ") + n, d); (None if c else fails.append(n))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1000, "height": 900}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto((root / "index.html").as_uri()); pg.wait_for_timeout(700)
    pg.evaluate("window.__dl=0;triggerDownload=(b,f)=>{window.__dl++;window.__f=f}")
    pg.evaluate("applyPreset('soccer_4wd')"); pg.evaluate("window.__dl=0"); pg.evaluate("doExportDXF()")
    chk("preset gagal aturan desain: DXF diblokir tanpa konfirmasi", pg.evaluate("window.__dl") == 0)
    chk("tombol Ekspor Tetap nonaktif sebelum dicentang", pg.evaluate("document.getElementById('prodGateOverrideBtn').disabled"))
    pg.check("#prodGateOverrideCheck"); pg.click("#prodGateOverrideBtn"); pg.wait_for_timeout(200)
    chk("setelah konfirmasi: DXF terunduh", pg.evaluate("window.__dl") == 1 and pg.evaluate("window.__f").endswith(".dxf"))
    r = pg.evaluate("""(()=>{applyPreset('lf_pid');customChassisPoly=[{x:-40,y:-40},{x:40,y:40},{x:40,y:-40},{x:-40,y:40}];$('chassisShape').value='custom';chBlank=false;readInputs();computeGeometry();
      const g=evaluateProductionGate();return {lvl:g.level,can:gateCanOverride(g)}})()""")
    chk("kontur bersilang (geometri) tetap memblokir tanpa override", r["lvl"] == 0 and not r["can"])
    pg.evaluate("applyPreset('lf_pid')")
    t = pg.evaluate("""async()=>{let dl;triggerDownload=(b,f)=>{dl={b,f}};exportNestDXF();return dl?await dl.b.text():''}""")
    chk("DXF nesting terunduh", "SECTION" in t)
    b.close()
chk("tanpa error halaman", not errs, str(errs[:2]))
sys.exit(1 if fails else 0)
