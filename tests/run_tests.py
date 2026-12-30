"""Uji otomatis RoboCAD (butuh: pip install playwright && playwright install chromium).
Jalankan dari folder proyek:  python3 tests/run_tests.py
Menjalankan runSelfTest() bawaan aplikasi (semua preset, Check Design, ekspor DXF,
Undo/Redo, simpan-muat, evaluator rumus) dan gagal (exit 1) bila ada yang tidak lulus."""
import pathlib, sys
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
errors = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1300, "height": 800})
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.goto((root / "index.html").as_uri()); pg.wait_for_timeout(800)
    r = pg.evaluate("runSelfTest(true)")
    b.close()
for x in r["results"]:
    print(("OK   " if x["c"] else "GAGAL"), x["n"], x["d"])
print(f"\n{r['total'] - r['failed']}/{r['total']} lulus; error halaman: {len(errors)}")
for e in errors: print("  !", e)
sys.exit(1 if r["failed"] or errors else 0)
