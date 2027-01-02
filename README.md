# RoboCAD Design — By DmarchX Robotic

Aplikasi web untuk merancang sasis robot kompetisi (Soccer, Sumo, Line Follower T-Bone) dalam 2D, memeriksa desainnya, lalu mengekspornya untuk dipotong dengan laser atau CNC. Dilengkapi pratinjau 3D dan simulator gerak.

Tidak butuh server, instalasi, atau build. Cukup buka `index.html` di browser.

## Isi folder

```
index.html          Editor 2D (RoboCAD Design)
viewer_3d.html      Pratinjau 3D, layer, explode, simulator
css/
  index.css         Gaya editor 2D
  viewer_3d.css     Gaya viewer 3D
js/
  index.js          Logika editor 2D
  viewer_3d.js      Logika viewer 3D dan simulator
README.md
```

Jaga struktur folder ini. `index.html` dan `viewer_3d.html` tidak berdiri sendiri: keduanya memuat file di `css/` dan `js/` lewat jalur relatif.

## Cara menjalankan

1. Ekstrak seluruh folder ke satu lokasi.
2. Buka `index.html` di browser (Chrome, Edge, atau Samsung Internet).
3. Tombol **3D** di editor membuka `viewer_3d.html` di tab baru.

Viewer 3D memuat Three.js, GLTFLoader, GLTFExporter, dan occt-import-js dari CDN (cdnjs dan jsDelivr). Perlu koneksi internet saat pertama kali membukanya. Editor 2D tidak memerlukan internet.

Desain terakhir dikirim dari editor ke viewer lewat `localStorage` browser, jadi kedua halaman harus dibuka dari alamat (origin) yang sama. Memindahkan folder ke lokasi lain membuat browser menganggapnya situs baru, sehingga pengaturan dan desain tersimpan sebelumnya tidak terbawa.

## Editor 2D (`index.html`)

**Preset:** Sumo 10×10 cm, Soccer 4WD, Soccer 2WD, Line Follower PID, dan Custom/Tersimpan.

**Sasis**
- Dimensi, bentuk, radius sudut, dan coakan ban dengan dogbone untuk endmill CNC (sisi dalam).
- **Gambar Bebas (Draw Chassis):** pilih bentuk *✏️ Gambar Bebas* untuk membuat kontur sasis sendiri. Lihat bagian khusus di bawah.
- Tipe penggerak 4WD, 2WD belakang, 2WD tengah, dan Line Follower T-Bone dengan caster.
- Wheel caster 2WD dan ball caster Line Follower, lengkap dengan lubang braket dan diameter coakan.
- Sasis tumpuk (Deck 2) dengan spacer, serta slot dinding vertikal di Deck 2. Untuk Line Follower, Deck 2 hanya di bodi belakang.

**Gambar Bebas (kontur sasis buatan sendiri)**

Dipakai bila bentuk standar terlalu kaku. Caranya sama dengan Gambar Dinding.
1. Menu **NEW** membuka kanvas kosong dengan sumbu X dan Y sebagai acuan garis tengah. Atau pilih *Bentuk Sasis → ✏️ Gambar Bebas*. Bentuk yang sedang aktif langsung disalin menjadi titik yang bisa diedit. Bila belum ada kontur, mode gambar terbuka otomatis.
2. Tekan **✏️ Gambar Sasis** untuk menggambar dari nol. Ketuk titik di kanvas atau geser dengan D-Pad, lalu tekan **OK** untuk mengunci. **Auto-Snap** menyejajarkan titik dengan titik sebelumnya (garis lurus horizontal atau vertikal) dan menempel ke titik awal. Ketuk titik pertama atau tekan **Tutup & Bangun** untuk menutup kontur (minimal 3 titik, garis tidak boleh bersilangan).
   **Snap Grid:** tombol **▦ Grid** di D-Pad (aktif secara default) menempelkan titik ke kelipatan *Step Grid* (0,5 sampai 10 mm), baik saat mengetuk kanvas, memakai D-Pad, maupun menyeret titik. Matikan untuk titik bebas (0,1 mm).
   **Mirror saat menggambar:** di D-Pad ada pilihan *Mirror*. *Sumbu Vertikal* (kiri↔kanan), *Sumbu Horizontal* (atas↔bawah), atau *Keduanya* (4 kuadran). Gambar satu sisi saja (titik boleh tepat di sumbu, Auto-Snap menempelkannya ke sumbu), pratinjau sisi lain tampil ungu putus-putus, lalu tekan **Mirror & Bangun** agar langsung menjadi satu sasis utuh. Semua titik harus berada di satu sisi sumbu. Sumbu = garis tengah sasis (X=0 / Y=0).
3. Edit: seret titik kuning di kanvas (tahan Alt untuk gerak bebas tanpa snap), ketuk titik tengah sisi untuk menyisipkan titik, atau pakai pilihan titik, kolom X/Y, **＋ Sisip Titik**, dan **− Hapus Titik** di panel.
4. Panjang dan Lebar mengikuti bounding box kontur. Mengubah angka Panjang atau Lebar akan menskalakan kontur. Kontur selalu dipusatkan ke (0,0). Dinding vertikal dan komponen ikut bergeser sebesar yang sama.
5. **Editor Kontur** (panel di bawah kolom X/Y), standar editing polyline CAD:
   - **Pilih:** ketuk titik atau garis di kanvas. Tahan Shift/Ctrl, atau aktifkan **Multi-Pilih** di layar sentuh, untuk memilih banyak. **Pilih Semua** dan **Batal Pilih** tersedia. Titik atau garis terpilih (cyan) bisa diseret bersama.
   - **Hapus Terpilih**, **Putar −/+** (sudut bebas, pusat putar = pusat titik terpilih), **Mirror Kiri↔Kanan** dan **Atas↔Bawah** (terhadap garis tengah sasis), **Fillet** dan **Chamfer** (radius/jarak dalam mm, hanya pada titik terpilih), **Trim Garis Terpilih** (menghapus satu garis lalu menyambung dua garis tetangganya di titik potong).
   - Bila tidak ada pilihan, alat berlaku untuk seluruh kontur. Setiap edit bisa di-Undo. Dinding dan komponen tidak ikut diputar atau di-mirror, hanya ikut digeser saat kontur dipusatkan ulang.
6. Kotak centang *Terapkan Radius Sudut ke semua titik gambar* membulatkan semua titik dengan nilai Radius Sudut. Biarkan mati bila sudut harus tetap tajam.
7. **↺ Kembali ke Bentuk Standar** menghapus kontur gambar.

Kontur tersimpan bersama desain (Save/Open dan Undo). Coakan ban dibuat otomatis, namun hanya pada tepi kontur yang berada di X = ±lebar/2. Bila tepi gambar tidak sampai ke sana, gambar coakan ban sendiri. Kontur dipakai oleh DXF, SVG, nesting, Deck 2, lubang, dan viewer 3D. Check Design memeriksa kontur yang bersilangan atau terlalu sempit.

**Ground Clearance (GC) dan elevasi poros dinamo**

Poros roda selalu setinggi jari-jari ban. Pada ban besar, plat otomatis melayang tinggi (GC besar). Pilihan **Ground Clearance** (tab Motor, bagian *Ban & Rekomendasi Formula*) mengatur ini:
- **Otomatis:** perilaku lama, GC = Ø ban/2 − tinggi as dinamo − tebal plat.
- **Target GC:** isi GC yang diinginkan. Editor menghitung *elevasi poros* = GC alami − GC target, lalu plat diturunkan relatif terhadap poros.
- **Elevasi Manual:** isi elevasi poros langsung (mm).

Elevasi berlaku untuk dinamo yang dipasang pada **dinding vertikal** (JGA25, JGB37, TT lurus/siku/vertikal, custom). Lubang as dan lubang baut braket pada dinding otomatis naik sebesar elevasi (layer `WALL_DRILL`), tampak samping, viewer 3D, perhitungan CoG, dan tinggi caster ikut menyesuaikan. Bila dinding terlalu rendah, Check Design menampilkan tinggi minimal beserta tombol perbaikan. Dinamo yang bertumpu di plat (N20/GA12-N20) dinaikkan dengan **pad mezanine**: satu pad kecil per dinamo, ditopang spacer M3.

#### Pad Bebas (custom)
Tombol **✏️ Jadikan Pad Bebas** (panel Ban/GC, muncul saat dinamo N20/GA12 dipilih) mengubah pad otomatis menjadi polygon mandiri yang bisa diedit:
- Seret titik sudut atau seluruh pad; sisip/hapus titik; isi X/Y titik; fillet titik atau semua; snap grid mengikuti tombol ▦ Grid sasis.
- **Gambar Pad Baru**: ketuk titik-titik sudut, tutup dengan ketuk titik pertama atau ✓ Selesai.
- **Satu pad boleh menopang banyak dinamo**: dinamo yang titik tengah kotaknya berada di dalam pad ikut ditopang, lubang baut dinamo pindah ke pad tersebut.
- Spacer otomatis di sudut pad (jarak aman dari tepi dan badan dinamo); bisa diseret, ditambah (＋ Spacer), dihapus, atau dikembalikan ke otomatis.
- **Salin Mirror L/R** dan **Samakan ke Semua Pad**.
- Check Design memeriksa: dinamo belum tertopang, pad tanpa dinamo, minimal 2 spacer, sisa tepi lubang baut ≥ 2,5 mm, pad/spacer di dalam plat dan tidak masuk coakan ban, pad saling menimpa, spacer menimpa badan dinamo, komponen di bawah pad.
- **Penyangga Pad = Dinding vertikal (tab-slot), tanpa spacer**: pilih "Penyangga Pad → Dinding vertikal". Dinding yang tingginya = elevasi − tebal pad (±0,5 mm) dan berada di bawah pad otomatis mendapat tab di tepi atas, dan pad mendapat slot (layer `MEZZ_CUT_INNER`); tab bawah masuk slot deck seperti dinding biasa. **Tinggi dinding penyangga otomatis** = elevasi − tebal pad dan ikut berubah saat GC target, elevasi, atau tebal pad diubah (untuk dinding buatan tombol di bawah). Sambungan deck dinding penyangga selalu **tab saja** (tanpa T-Slot). Tombol **🧱 Buat Dinding Penyangga** membuat dinding di bawah tiap pad satu kali (sambungan Tab & Slot), setelah itu bebas diedit/digeser/dihapus seperti dinding lain. Check Design memeriksa: pad tanpa dinding, hanya 1 dinding, tinggi dinding tidak cocok (ada tombol perbaikan), slot menabrak lubang baut dinamo atau terlalu dekat tepi pad. Label pasangan rakitan tab atas memakai akhiran `P` (mis. `A1P`).
- Tersimpan di file desain (`customPads`), ikut DXF (`MEZZ_CUT_OUTER`, `MEZZ_DRILL`), daftar baut, dan viewer 3D. **↩ Kembali ke Pad Otomatis** mengembalikan perilaku semula.

- Panjang spacer = elevasi − tebal pad. Pola baut dinamo pindah dari deck ke pad, deck hanya berlubang untuk spacer.
- Parameter (muncul otomatis): *Tebal Pad*, *Margin Pad*, dan *Spacer / Pad* (2 atau 4 titik). Spacer ditempatkan di luar jejak dinamo supaya kepala baut tidak menyentuh badan dinamo, sehingga pad lebih panjang dari dinamo.
- DXF: layer `MEZZ_CUT_OUTER` dan `MEZZ_DRILL`, label bagian `M1…`, label pasangan rakitan `M1a…` pada pad dan deck, dan pad diletakkan berjajar di kiri sasis. BOM memuat spacer, baut pengunci, dan pad. Viewer 3D menampilkan pad di layer *Plat* dan spacer di layer *Hardware*.
- Check Design memeriksa tebal pad terhadap elevasi, spacer terlalu panjang (> 25 mm), pad atau spacer di luar plat, spacer menimpa komponen, dan pad saling menimpa.
- Penyangga dinding vertikal untuk pad belum tersedia, hanya spacer.

**Dinamo dan roda:** database N20, GA12, JGA25, JGB37, TT (Lurus, Siku, Vertikal), dan Custom. Lubang baut braket, lubang as dengan kelonggaran yang bisa diatur, dan coakan deck untuk TT Vertikal dibuat otomatis dari ukuran gearbox.

**Dinding vertikal**
- Posisi kiri/tengah/kanan diatur per segmen, bukan per dinding.
- Dinding yang sudah ada bisa diedit: titik, tinggi, posisi, dan parameter lain.
- Sambungan ke deck: T-Slot + Mortise atau Tab & Slot standar. Sambungan antar-dinding: T-Slot Sudut 45°/90°, Finger Joint, atau Butt Joint.
- Tab dinding otomatis dibuang di area coakan dinamo dan coakan ban, karena tab di sana tidak berguna.
- Dinding yang lebih tinggi dari spacer menembus Deck 2 lewat coakan.

**Snap:** komponen menempel ke tepi sasis, ke dinding vertikal, dan ke komponen lain.

**Check Design / Analisa:** audit desain dengan status lulus, peringatan, atau gagal beserta rumus dan hasilnya. Mencakup berat, pusat massa, kecepatan, torsi, traksi, ground clearance, tabrakan komponen, slot dinding, dan bracket dinamo. Spesifikasi robot (kecepatan, torsi, dan lain-lain) ikut tertulis di report.

**Production Gate:** gerbang kesiapan potong sebelum export produksi (DXF, Nesting, SVG, Lembar Gambar). Badge di header menampilkan status:
- **Belum Layak** (merah) — ada masalah kritis (kontur, tabrakan dinamo, lubang dinding, pad, caster, dll.). Export diblokir; perbaiki dulu lewat auto-fix.
- **Perlu Revisi** (oranye) — kritis lulus, masih ada peringatan penting atau belum generate Lembar Uji Kerf. Export diizinkan setelah konfirmasi.
- **Siap Potong** (hijau) — semua kritis + peringatan penting lulus.

Lembar Uji Kerf selalu bisa diekspor (bahkan saat Belum Layak) agar bisa kalibrasi mesin. Setelah Lembar Uji digenerate, status tersimpan di file desain (`meta.production.couponGeneratedAt`).

**Check Design → Kerf & Toleransi Fit:** memeriksa nilai kerf (0 / terlalu besar), clearance dinding vs kerf, diameter lubang M3 setelah kompensasi, fitur kecil dibanding kerf, status Lembar Uji, dan selisih terhadap `measuredKerf` bila ada. Status **fail** (mis. lubang M3 efektif < 2,7 mm) memblokir Production Gate; **warn** menurunkan status ke Perlu Revisi.

### Validasi geometri produksi (audit polygon, offset kerf, dan tab-slot)

Pemeriksaan tambahan pada Production Gate:
- **Kontur polygon:** mendeteksi sisi dengan panjang nol, luas polygon mendekati nol, titik/segmen non-finite, persilangan antar-segmen, sentuhan non-adjacent, serta segmen berurutan yang overlap balik/kolinear. Garis lurus kolinear yang berlanjut normal tetap diperbolehkan.
- **Offset kerf:** memeriksa polygon sumber dan hasil kompensasi untuk kontur luar sasis, potongan dalam (weight reduction/zip-tie), kontur Deck 2, dan slot Deck 2. Hasil offset harus tetap finite, tidak degeneratif/berpotongan, tidak membalik orientasi, dan tidak menghasilkan sisi di bawah 0,05 mm. Offset yang tidak valid berstatus **fail** dan memblokir ekspor produksi.
- **Tab-slot Deck 2:** slot yang keluar/menembus tepi plat atau terlalu dekat dengan lubang spacer kini berstatus **fail**, bukan sekadar peringatan, sehingga ekspor tidak dapat dilanjutkan sebelum geometri sambungan diperbaiki.
- Pemeriksaan polygon ini merupakan validasi geometri 2D sebelum ekspor; bukan simulasi lintasan toolpath, kompensasi controller CNC, atau verifikasi hasil potong mesin.

**Regression test geometri:** jalankan `python tests/geometry_regression.py` dari folder `RoboCAD`. Tes ini memeriksa polygon valid, bow-tie, overlap kolinear, titik penutup duplikat, titik berulang non-adjacent, dan offset kerf persegi. Membutuhkan Python 3 dan Node.js di PATH. Tes browser terpisah tetap dijalankan melalui `python tests/run_tests.py` bila Playwright dan browser Chromium sudah terpasang.

## Ekspor

| Ekspor | Isi |
|---|---|
| **DXF sasis** | Plat sasis, dinding, label, dan penanda rakitan, dalam layer terpisah (lihat di bawah) |
| **DXF nesting** | Semua potongan disusun rapat di lembar bahan |
| **Lembar uji (DXF)** | Strip uji kerf dan sambungan sebelum memotong sasis penuh |
| **SVG 1:1** | Gambar skala penuh |
| **Report Analisa (HTML/PDF)** | Check Design dengan rumus, hasil, saran, dan spesifikasi robot |
| **CSV daftar potong** | Daftar bagian yang dipotong |
| **CSV baut dan pengencang** | Jumlah dan jenis baut, mur, spacer, dan T-Slot |

**Layer DXF:** `CUT_OUTER`, `CUT_INNER`, `DRILL`, `ENGRAVE`, `UPPER_CUT_OUTER`, `UPPER_CUT_INNER`, `UPPER_DRILL`, `WALL_CUT_OUTER`, `WALL_JOINT_INNER`, `WALL_DRILL`, `WALL_LABEL`, `CHASSIS_LABEL`, `PART_LABEL`, `ASSY_MARK`, `COUPON_DRILL`, `COUPON_LABEL`.

**Label perakitan (`ASSY_MARK`):** sisi yang saling disambung diberi kode yang sama supaya mudah dicocokkan saat merakit.
- **Tab ke slot di deck:** misalnya `A1` di panel dinding A dan di coakan deck.
- **Tab ke slot di Deck 2:** akhiran U (`A1U`).
- **Dinding menembus Deck 2:** akhiran T (`AT`).
- **Sambungan sudut antar-dinding:** `#1`, `#2`, dan seterusnya.

Kotak centang "Label Pasangan Rakitan" di editor mengaktifkan atau mematikannya. Sasis utama diberi label `CH-01` dan Deck 2 diberi `CH-02`.

## Viewer 3D (`viewer_3d.html`)

- **Layer:** delapan tombol ikon untuk kategori, ditambah daftar *Layer Detail Komponen*. Daftar ini bisa mematikan tiap deck, tiap dinding, tiap segmen dinding (A, B, C, …), tiap roda, dinamo, dan modul elektronik, serta baut, spacer, dan caster. Pilihan tersimpan di browser. Setiap grup (kategori dan dinding bersegmen) punya tombol ▸ untuk dilipat/dibuka; tombol **Buka ▾ / Ciutkan ▸** melipat semua sekaligus. Status lipat tersimpan di browser.
- **Exploded view:** slider 0–60 mm. Tiap segmen dinding bergeser sendiri sejauh 2× lebar tab, dan Deck 2 terangkat bersih dari ujung atas dinding.
- **Material:** warna sasis dan dinding, termasuk warna solid, serta tampilan *wireframe* (outline saja, dengan garis belakang tersembunyi atau terlihat).
- **Pencahayaan:** menu Studio.
- **Pinch/zoom:** gerakan jari di layar sentuh.
- **Ekspor 3D:** GLB dan STL. Model GLB kustom bisa diunggah untuk menggantikan komponen.

### Simulator

Tombol **Simulator** menampilkan arena dan menggerakkan robot sesuai desain.

- **Arena:** dohyo Sumo, lapangan Soccer dengan bola dan gawang, lintasan Line Follower, atau lantai kosong.
- **Kontrol:** D-pad transparan (dua pad yang bisa ditukar posisinya), keyboard (WASD atau panah, Spasi untuk rem, R untuk reset), dan gamepad.
- **Fisika:** kinematika penggerak diferensial. Kecepatan puncak dan percepatan memakai angka yang sama dengan Check Design (RPM, rasio gearbox, diameter ban, torsi, berat, koefisien gesek ban).
- **Line Follower:** pencari parameter PID terbaik untuk kestabilan dan kecepatan, serta lintasan manual lewat gambar tangan atau unggahan SVG, JSON, atau gambar PNG/JPG.

## Batasan yang perlu diketahui

- Angka torsi dan traksi adalah estimasi: efisiensi gearbox dianggap 100%, tegangan baterai dianggap tetap, dan selip tidak dimodelkan.
- Simulator adalah model kinematika. Tidak ada fisika kontak penuh, tabrakan antar-robot, atau selip.
- Hasil optimasi PID adalah perkiraan dari model simulator, bukan jaminan di robot nyata.
- Pembacaan lintasan dari foto paling baik untuk garis gelap di latar terang. Foto dengan bayangan atau garis bercabang bisa gagal.
- Ukuran gearbox TT dan beberapa ukuran dinamo diambil dari gambar dimensi yang dikirim pengguna. Ukur komponen asli dengan jangka sorong sebelum memotong.
- Validasi polygon/offset kerf di Production Gate adalah pemeriksaan geometris internal, bukan pengganti pemeriksaan DXF di software CAD/CAM, simulasi toolpath, atau uji potong mesin. Tetap buka DXF di software CAD/CAM dan lakukan uji coupon sebelum produksi penuh.

## Bila tampilan atau tombol tidak berubah setelah update

Browser bisa menyimpan `js/` dan `css/` lama di cache. Tautan di HTML sudah memakai penanda versi (`?v=...`). Naikkan penanda itu di `index.html` dan `viewer_3d.html` setiap kali file di `css/` atau `js/` diubah. Bila masih sama, muat ulang paksa (Ctrl+Shift+R, atau hapus data situs di ponsel) dan pastikan seluruh isi folder lama diganti.

## Pengembangan

Semua kode berupa JavaScript, HTML, dan CSS biasa tanpa framework dan tanpa langkah build. `js/index.js` dan `js/viewer_3d.js` memakai variabel global (script klasik, bukan modul), jadi urutan pemuatan di HTML penting. Ubah file langsung lalu muat ulang browser.

Tambahan penting saat mengubah geometri:
- Preset Soccer dan Sumo dijaga agar tidak berubah. Setelah mengubah geometri, bandingkan hasil DXF-nya dengan versi sebelumnya.
- Data desain dikirim ke viewer lewat `serializeDesign()` di `js/index.js`. Desain lama perlu disimpan ulang dari editor agar viewer memakai data terbaru.


## Pengalaman gambar ala software CAD
- **Dock alat** di kiri kanvas: Pilih, Sasis, Dinding, Pad, Ukur, Snap objek, Browser objek, Undo, Redo, Pas layar, Bantuan. Redo juga ada di toolbar atas.
- **Shortcut keyboard**: `V`/`Esc` pilih, `C` sasis, `W` dinding, `P` pad, `M` ukur, `S` snap objek, `G` snap grid, `O` objek, `F` pas layar, `Enter` selesai gambar, `Del` hapus titik/undo titik, `Ctrl+Z` undo, `Ctrl+Y` atau `Ctrl+Shift+Z` redo, `?` bantuan. Shortcut tidak aktif saat mengetik di kolom input.
- **Snap objek** (tombol 🧲): endpoint (kotak), midpoint (segitiga), center (lingkaran), intersection (silang), origin (plus), dari kontur sasis, dinding, pad, dinamo, komponen, dan sumbu roda. Berlaku saat menggambar sasis/dinding/pad, menggeser titik, dan alat ukur.
- **Alat ukur** (📏): ketuk dua titik untuk jarak, ΔX, ΔY, dan sudut.
- **Input angka langsung**: saat menggambar muncul kotak input. Format: `x,y` (absolut), `@dx,dy` (relatif), `panjang<sudut` (polar relatif, sudut dari sumbu +X berlawanan jarum jam), `panjang` (searah kursor). `Enter` kosong = selesai, `u` = undo titik.
- **Browser objek** (🗂): daftar Sasis, Pad, Dinding, Dinamo, Komponen yang bisa dilipat. Ketuk untuk memilih dan menyorot di kanvas; dinding punya tombol tampil/sembunyi, kunci, ganti nama, edit, hapus; pad bebas punya kunci, ganti nama, hapus. Panel Properti di bawah menampilkan ringkasan objek terpilih dan tombol menuju panel edit yang sesuai.


## Lubang as & baut dinamo pada dinding vertikal
- **Dinamo berbracket dinding** (JGA25, JGB37, TT, Custom): 2–6 lubang baut dan 1 lubang as dibuat otomatis pada dinding di tepi dalam coakan ban. TT Vertikal juga butuh dinding pasangan di muka dalam gearbox.
- **Dinamo N20/GA12**: bila ada dinding vertikal di jalur poros (antara ujung badan dinamo dan sisi luar sasis), dinding otomatis diberi **lubang as** Ø = Ø poros + 3 mm, setinggi poros (ikut elevasi/pad). Tidak ada lubang baut karena baut ada di deck/pad.
- **Check Design → "Lubang As & Baut Dinamo pada Dinding"**: menghitung jumlah lubang per dinding dan memberi peringatan bila dinding bracket tidak ada, dinding terlalu rendah (lubang tidak bisa dibuat; ada tombol perbaikan tinggi dinding), atau lubang terlalu dekat tepi panel.

## Viewer 3D: orbit dari bawah & jendela Layer ringkas
- Orbit kamera sekarang bisa memutar sampai melihat dari bawah body (batas phi = π−0.06). Mode simulator tetap dibatasi di atas lantai.
- Preset kamera baru **BTM** (Tampak Bawah) di menu kamera.
- Jendela Layer dibuat ringkas (lebar 208 px, chip & baris lebih kecil) dan semua kategori tree tertutup secara default; klik ▸ untuk membuka, atau tombol "Buka ▾".
- Velg/roda kustom (GLB): sisi kiri otomatis diputar 180° sehingga kedua sisi simetris (mirror) terhadap sasis.
- Impor STL (biner & ASCII) untuk komponen 3D kustom lewat tombol unggah model; satuan diasumsikan mm, warna dari preset abu-abu (ubah lewat Material), arah/skala diatur di panel transform.

## Pad: celah pendek → lapisan pad, menu File berkategori, toolbar ringkas
- Bila celah penyangga pad (elevasi − tebal pad) < 3 mm (mode dinding) atau < 1 mm (mode spacer), tombol "Buat Dinding Penyangga" menawarkan **lapisan pad** setebal celah: tebal pad total naik sehingga pad menempel langsung di deck (tanpa spacer/dinding). Check Design juga menyediakan tombol perbaikan "Tambah lapisan pad X mm". Potong 2 lapis lalu rekatkan, atau pakai satu plat setebal total.
- Menu File dikelompokkan: Berkas, Analisis & Validasi, Dokumentasi Rakit, Produksi & Potong (+ Ekspor file), Bantuan.
- Toolbar kanvas: layer (Dimensi, Komponen, CoG, Tampak D/S, Grid, Blueprint) masuk dropdown "👁 Tampilan"; Undo/Redo tetap terlihat tanpa scroll horizontal.

## Menu bar gaya Office
Baris menu di bawah header: **File** (Baru/Buka/Simpan), **Edit** (Undo, Redo, Mode Pilih, Browser Objek, Hapus), **Tampilan** (layer, snap, pas layar), **Gambar** (sasis bebas, dinding, pad, ukur, impor DXF), **Analisis** (Check Design, Report), **Produksi** (Cutting List, Nesting, Kerf, BOM, Baut, DXF, SVG), **Bantuan**. Klik membuka menu, lalu geser ke menu lain cukup dengan hover (desktop). Menu otomatis menyesuaikan posisi di layar HP.

## Paket "Pro"
- **Ctrl+K / 🔍**: palet perintah, cari semua menu dan fitur dengan mengetik.
- **Status bar** di kanvas: koordinat kursor (mm), zoom, status snap, jam autosave terakhir.
- **File ▸ Pulihkan Versi Otomatis**: 6 versi terakhir (dicatat ±tiap 1 menit saat mengedit) di browser.
- **Produksi ▸ Lembar Gambar Teknik (PDF)**: A4 landscape dengan kotak judul (nama, ukuran, tanggal, revisi, digambar oleh), tampak atas/depan/samping, dan BOM. Pilih Cetak → Simpan sebagai PDF.
- **PWA**: `manifest.json`, `sw.js`, `icons/`. Bisa "Tambahkan ke layar utama" dan jalan offline. Service worker memakai network-first, jadi versi terbaru selalu diambil saat online.
- Dropdown "Tampilan" kini diposisikan `fixed` dengan z-index tinggi agar selalu di atas baris menu. Service worker memakai `cache: no-cache` agar CSS/JS selalu divalidasi ulang.

## Paket "Pro 2"
- **Edit ▸ Parameter & Rumus**: hubungkan parameter dengan rumus (mis. `chassisLength = chassisWidth*1.1`). Ini parametrik tingkat parameter, bukan solver constraint geometri. Rumus tersimpan di file desain.
- **Properti kontekstual** di Browser Objek (nama, tinggi dinding, kunci, tampil, hapus) dan **pilih banyak** (Ctrl/Shift+klik atau "Mode pilih banyak").
- **Edit ▸ Riwayat Perubahan**: daftar langkah, klik untuk kembali (Redo tetap tersedia).
- **File ▸ Info Dokumen & Revisi**: revisi, penggambar, catatan, log revisi; dipakai di Lembar Gambar.
- **File ▸ Bandingkan Desain**: metrik dan selisih parameter vs versi otomatis/file JSON.
- **Klik kanan / tekan lama** pada kanvas: menu konteks.
- **Tampilan ▸ Tema Terang/Gelap**, **Satuan status bar mm⇄inci** (hanya tampilan status bar), **Cetak Tampilan Kanvas**.
- **Bantuan ▸ Tur Pengenalan** (otomatis sekali untuk pengguna baru) dan **Uji Mandiri**; `tests/run_tests.py` menjalankan uji yang sama lewat Playwright.

## Fisika (terinspirasi Gazebo)
- **Analisis ▸ Analisis Fisika**: inersia yaw otomatis dari massa dan posisi semua komponen (I_zz, radius girasi, percepatan sudut, waktu putar 180°), dan gesekan ban×permukaan (μ efektif, gaya dorong, batas slip, tanjakan maks, kecepatan tikungan). Pilihan permukaan: standar, matte, karpet, vinyl, berdebu, akrilik, atau faktor sendiri. Tersimpan di file desain.
- **Check Design**: item baru "Inersia Yaw & Distribusi Massa" dan "Traksi & Batas Slip".
- **Viewer 3D (Auto Line Follower)**: kolom **Noise %** (probabilitas salah baca sensor per siklus), **Latensi ms**, dan kotak **Inersia yaw** yang membatasi percepatan putar robot. Noise memakai seed tetap pada optimasi/uji headless supaya hasilnya berulang.
- Semua angka adalah estimasi untuk membandingkan desain; kalibrasi μ dengan uji tarik.

## Audit "bukan gimmick" (31 Des 2026)
Hasil audit otomatis (handler HTML, input mati, DXF, rumus):
- **Impor Kontur Sasis (DXF)**: tombol ada tetapi fungsinya belum ada -> sekarang nyata (`dxfParseLoops`, LINE/ARC/LWPOLYLINE/POLYLINE, bulge, `$INSUNITS`); round-trip ekspor->impor cocok (luas & bbox).
- **Sumo: Scoop, Sensor ToF, Sudut** dulu hanya disimpan, tidak berefek -> sekarang digambar di kanvas (garis putus oranye / lingkaran+arah cyan), keluar di DXF layer `SCOOP_REF` dan `TOF_REF` (referensi, bukan potong), dan dicek Check Design (panjang sasis+scoop vs batas 100 mm).
- **Real CoG** (checkbox) dulu tidak berefek -> sekarang menyembunyikan penanda CoG & kotak target.
- **Panjang potong** di telemetri dulu rumus perkiraan `(L+W)*2.4` -> sekarang dihitung dari geometri DXF sebenarnya (kontur + lubang + cutout).
- Self-test bertambah (24 pemeriksaan).

## Wireframe 3D bersih (31 Des 2026)
Mode wireframe/outline sebelumnya menampilkan diagonal triangulasi di bidang sasis (segitiga bidang tidak berbagi titik sehingga `EdgesGeometry` menganggapnya tepi). Kini dipakai `wireCleanSegments` (viewer_3d.js): tepi di antara segitiga koplanar dan T-junction dibuang, hanya kontur, lubang, dan sudut nyata (>25°) yang digambar.

## Tab dinding di sudut miring (31 Des 2026)
Kedalaman tab dinding di sudut non-90° dulu `(tebal + 2·cot)/sinθ` sehingga ujung tab menembus 3-5 mm keluar permukaan luar dinding sebelah (45°, tebal 3 mm). Kini `max(tebal, tebal/sinθ − cot)` (tonjolan sisa ≈1 mm karena ujung tab persegi). Sudut 90° tidak berubah. Berlaku sama di tampilan 3D dan bentangan DXF.

## Dropdown viewer tidak tertutup footer (1 Jan 2027)
Tinggi maksimum dropdown Layer/Material/Studio kini dihitung dari posisi tombol sampai tepi atas footer (`.bottom-hud`), sehingga menu yang panjang bisa di-scroll dan tidak masuk di bawah footer.

## Kapsul 3D + Zoom di editor 2D (1 Jan 2027)
Tombol 3D, +, −, ⌖ di kanan bawah kanvas diganti kapsul mengambang seperti viewer 3D: `[3D] | [🔍 ▴]`. Menekan 🔍 membuka pop-up berisi 🔍+, 🔍−, dan ⌖ FIT; pop-up menutup saat menekan di luar. Fungsi zoom/fit tetap sama (`stepZoom`, `fitView`).

## Panel bawah menutup saat kanvas diketuk (1 Jan 2027)
Di layar HP (<768 px), mengetuk kanvas menutup panel pengaturan (bottom sheet). Menggeser, mencubit (zoom), atau menahan tidak menutupnya. Layar lebar tidak berubah.

## Audit DXF, Nesting, Koordinat & Kerf (1 Jan 2027)

Perbaikan dan pemeriksaan lanjutan:
- **Nesting DXF tidak lagi mengekspor hasil parsial** ketika satu atau lebih komponen tidak muat pada lembar bahan. Ekspor dibatalkan dan nama komponen yang tidak muat ditampilkan agar pengguna dapat memperbesar lembar atau menyesuaikan jarak.
- **Transformasi koordinat nesting dipisahkan** ke `nestTransformPoint()` agar posisi normal dan rotasi 90° dapat diuji secara terisolasi. Transformasi mempertahankan titik asal bounding box, menempatkan hasil rotasi dalam batas lebar/tinggi yang sudah ditukar, serta memberi offset antarlembar pada sumbu X.
- **Audit offset kerf diperluas** ke seluruh kontur luar dan sambungan dalam panel dinding serta pad mezanine, selain kontur sasis dan Deck 2. Tujuannya agar geometri yang dikompensasi ketika ekspor DXF juga diperiksa sebelum dinyatakan siap.
- Regression baru: `python tests/export_regression.py` menguji transformasi normal/rotasi, kondisi nesting kosong/tidak muat, guard ekspor, dan cakupan audit kerf.
- Regression polygon tetap tersedia: `python tests/geometry_regression.py`.

### Batas verifikasi
- Pemeriksaan otomatis Node.js dan regression headless memverifikasi helper serta guard berdasarkan source aktual.
- Pengujian round-trip melalui aplikasi CAD/CAM eksternal dan pengujian mesin fisik belum dilakukan. Sebelum produksi, buka DXF di aplikasi target, periksa unit mm, layer, kontur, lubang, serta lakukan potong coupon untuk memvalidasi kerf dan clearance.
- Nesting RoboCAD tetap menggunakan shelf packing berbasis bounding box; ini aman secara konservatif untuk jarak antar bounding box, tetapi tidak menjamin pemakaian bahan paling optimal.

## Audit Import DXF, Export DXF & Round-trip (1 Jan 2027)

Perbaikan dan pengujian lanjutan:
- **Bug ekspor nesting multi-lembar diperbaiki:** label part pada lembar kedua dan seterusnya sebelumnya memakai variabel `ox` di luar cakupan blok sehingga dapat memicu `ReferenceError` saat ekspor. Offset label sekarang dihitung dari `pl.sheet * (r.W + 40)`, konsisten dengan transformasi geometri part.
- **Parser DXF diuji pada beberapa representasi kontur:** `LWPOLYLINE` tertutup, `POLYLINE` klasik dengan `VERTEX`, rangkaian `LINE`, serta kombinasi `ARC` dan `LINE` yang membentuk loop tertutup.
- **Konversi unit diperluas:** `$INSUNITS` DXF 0–20 dipetakan ke mm (unitless diasumsikan mm), termasuk inch, feet, miles, cm, m, km, mil, yard, micron, dan unit astronomi. Seluruh 21 kode unit diuji.
- **Bulge diuji:** segmen busur pada `LWPOLYLINE` ditessellasi menjadi titik-titik kontur.
- **Akurasi kurva ditingkatkan:** tessellasi `ARC` dan `bulge` kini memakai batas sudut maksimum 5° sekaligus batas sagitta/chord error sekitar 0,05 mm. Jumlah segmen dibatasi maksimum 20.000 per kurva untuk mencegah file ekstrem menghabiskan memori. Pada kurva yang mencapai batas tersebut, toleransi 0,05 mm tidak dijamin; periksa file sumber atau pecah kurva sebelum produksi.
- **Regression kurva adaptif:** ditambahkan pengujian ARC radius 1.000 mm untuk memastikan jumlah segmen bertambah dan deviasi chord terukur tidak melebihi sekitar 0,05 mm.
- Regression: `python tests/dxf_roundtrip_regression.py` menguji parser DXF, 21 kode konversi unit, bulge, ARC adaptif, rangkaian LINE, dan ekspor nesting pada lembar kedua.

### Batasan yang perlu diketahui
- Impor kontur sasis saat ini memilih loop dengan luas absolut terbesar sebagai kontur luar. Loop lain dilaporkan sebagai kontur yang diabaikan; lubang dari loop tambahan belum dimasukkan sebagai fitur lubang sasis secara otomatis.
- ARC dan bulge dikonversi menjadi segmen garis, sehingga geometri kurva tetap merupakan aproksimasi poligonal. Tessellasi adaptif menargetkan sagitta sekitar 0,05 mm dan sudut maksimum 5°, dengan batas 20.000 segmen per kurva. File dengan kurva ekstrem dapat mencapai batas segmen sehingga toleransi target tidak dijamin.
- Pengujian dilakukan terhadap parser dan fungsi ekspor RoboCAD menggunakan Node.js; belum merupakan verifikasi round-trip dengan AutoCAD, LibreCAD, QCAD, atau perangkat lunak CAM eksternal.
- DXF produksi tetap perlu dibuka di perangkat lunak CAM target untuk memeriksa satuan, layer, kontur, dan toolpath sebelum pemotongan.

## Audit Hole Recognition & Polygon Collision (2027-01-01)

### Perubahan
- Menambahkan `dxfClassifyLoops()` untuk mengelompokkan kontur DXF berdasarkan containment/nesting dan kedalaman: kontur luar/material, hole, serta island di dalam hole.
- Import DXF sasis bebas sekarang **menolak** file yang memiliki kontur tambahan (termasuk hole di dalam kontur luar) alih-alih diam-diam membuangnya. Alasannya: model `customChassisPoly` saat ini hanya menyimpan satu kontur luar dan belum memiliki penyimpanan hole DXF. Ini mencegah lubang produksi hilang tanpa pemberitahuan.
- Memperketat `cpPolysOverlap()` agar persinggungan tepi atau titik juga dihitung sebagai collision, bukan hanya overlap area atau crossing yang proper.
- Menambahkan `tests/hole_collision_regression.py` untuk menguji nesting loop DXF dan kasus collision.

### Batasan yang diketahui
- Hole DXF belum diimpor menjadi fitur lubang yang dapat diedit. Import dengan hole/multi-contour sekarang dibatalkan dengan pesan yang jelas; dukungan penyimpanan dan editing hole membutuhkan perluasan model geometri serta UI, sehingga tidak dilakukan diam-diam dalam audit ini.
- Klasifikasi contour menggunakan containment titik dan area polygon hasil tessellasi; file DXF dengan kontur saling bersinggungan/berimpit tetap perlu diperbaiki di CAD sumber.
- `cpPolysOverlap()` mendeteksi collision termasuk boundary contact. Fungsi ini tidak menghitung jarak clearance minimum; pemeriksaan clearance terpisah masih diperlukan untuk toleransi manufaktur.
- Belum dilakukan round-trip pada AutoCAD/LibreCAD/QCAD atau uji potong fisik.

### Regression test
Jalankan dari folder `RoboCAD`:

```bash
python tests/geometry_regression.py
python tests/export_regression.py
python tests/dxf_roundtrip_regression.py
python tests/hole_collision_regression.py
node --check js/index.js
node --check js/viewer_3d.js
```

Hasil pada audit ini: polygon/kerf 9 assertion; DXF nesting/export 9 assertion; DXF parser/INSUNITS/kurva/nesting 40 assertion; hole recognition/collision 10 assertion. Total 68 assertion Python/Node regression lulus. Browser end-to-end dan software CAD eksternal belum diverifikasi.

## Audit Core CAD 2D: drawing engine, transformasi, snapping, Undo/Redo (1 Jan 2027)

### Temuan dan perbaikan
- **FIT pada viewport kecil/desain besar:** cabang `fitView()` saat tampilan ortografik dimatikan sebelumnya membatasi zoom minimum ke `0.75`. Pada kanvas kecil atau sasis besar, batas ini dapat memaksa objek lebih besar daripada viewport sehingga perintah FIT tidak benar-benar memuat seluruh desain. Batas minimum diselaraskan menjadi `0.25`.
- **Batas zoom tidak konsisten:** kontrol zoom tombol dan pinch sebelumnya berhenti di `0.5`, sedangkan cabang FIT ortografik dapat menghasilkan zoom `0.35`. Batas zoom tombol dan pinch kini juga `0.25`, sehingga pengguna dapat memperkecil tampilan sampai batas yang sama dengan FIT.
- **Transformasi koordinat:** `screenToWorld()` diperiksa terhadap transformasi kanvas yang menggunakan pusat viewport, pan, zoom, dan pembalikan sumbu Y. Pengujian mengonfirmasi origin dan skala koordinat sesuai transformasi render.
- **Undo/Redo:** mekanisme snapshot menyimpan payload desain, bukan posisi tampilan; kapasitas riwayat saat ini dibatasi `MAX_UNDO = 12`. Pengujian browser untuk interaksi Undo/Redo belum dapat dijalankan karena executable Chromium Playwright tidak tersedia pada lingkungan audit.
- **Snapping:** source mengandung kandidat endpoint, midpoint, center, intersection, dan snapping komponen. Perhitungan intersection dibatasi pada jumlah edge di bawah 400 untuk menghindari biaya kuadratik berlebihan; perilaku pada desain besar tetap perlu diuji di browser.

### Regression
Jalankan:

```bash
python tests/core_cad_regression.py
python tests/geometry_regression.py
python tests/export_regression.py
python tests/dxf_roundtrip_regression.py
python tests/hole_collision_regression.py
node --check js/index.js
node --check js/viewer_3d.js
```

`tests/core_cad_regression.py` menjalankan fungsi aktual `fitView()`, `stepZoom()`, dan `screenToWorld()` dari source, dengan 5 assertion untuk FIT pada viewport kecil, batas zoom, serta transformasi koordinat.

### Status verifikasi dan batasan
- Core CAD source review dan regression helper: selesai untuk viewport/zoom/transformasi.
- Seluruh regression Python yang tersedia: 73 assertion lulus pada lingkungan audit.
- `tests/run_tests.py` (Playwright/browser self-test): **belum berjalan**; gagal saat meluncurkan Chromium karena executable browser tidak terpasang. Ini bukan hasil lulus.
- Drag interaktif, snap pada objek kompleks, Undo/Redo melalui keyboard/touch, perubahan ukuran panel, serta performa desain besar tetap memerlukan pengujian end-to-end di browser desktop dan Android.
- Tidak ada perubahan pada UI/layout atau algoritma geometri produksi dalam tahap ini.


## Audit Assembly & Component Management (2027-01-01)

Perbaikan pada modul penempatan komponen elektronik dan pemeriksaan tabrakan:

- Transformasi komponen dari file proyek dinormalisasi saat proyek dibuka. Nilai X/Y non-finite diganti dengan nilai aman, koordinat dibatasi pada ±5000 mm, rotasi diselaraskan ke kelipatan 90°, dan deck dibatasi ke `upper` atau `lower`.
- Pemilihan komponen memvalidasi key agar data proyek yang tidak dikenal tidak dapat membuat editor mengakses komponen yang tidak tersedia.
- Pemeriksaan tabrakan memakai helper AABB yang sama dan mengabaikan data kotak yang tidak valid. Komponen pada deck yang sama diperiksa dengan toleransi jarak 1 mm.
- Modul elektronik di deck bawah sekarang juga diperiksa terhadap kotak badan dinamo. Modul di deck atas tidak dibandingkan dengan dinamo deck bawah.
- Input koordinat manual mengabaikan nilai sementara yang kosong/tidak valid saat pengguna sedang mengetik dan membatasi koordinat pada ±5000 mm.

### Regression test Assembly

Jalankan dari folder proyek:

```bash
python3 tests/assembly_component_regression.py
```

Test memeriksa normalisasi transformasi proyek, koordinat ekstrem, rotasi/deck, deteksi overlap dan clearance, serta guard integrasi pada proses load, selection, dan validasi geometri. Pengujian ini tidak menggantikan uji interaksi browser atau pemeriksaan fisik rakitan.

### Audit Chassis & Mechanical Design (2027-01-01)

Pemeriksaan mekanis tambahan menemukan dua celah validasi yang telah diperbaiki:

- **Tabrakan dinamo 4WD searah sumbu panjang:** pemeriksaan sebelumnya hanya menghitung celah dinamo kiri–kanan pada posisi sumbu yang sama. Kini seluruh pasangan bounding-box dinamo dibandingkan pada bidang X/Y. Dinamo depan dan belakang yang saling tumpang tindih menghasilkan status **fail** pada Check Design dan status tabrakan pada telemetry. Kontak tepi tanpa overlap area tidak dianggap tabrakan.
- **Lebar total robot dengan offset roda independen:** perhitungan sebelumnya hanya memakai sisi positif posisi pusat roda. Kini lebar dihitung dari nilai absolut pusat roda, sehingga offset negatif maupun positif ikut dihitung.

Regression test baru: `python tests/chassis_mechanical_regression.py` (membutuhkan Python 3 dan Node.js). Tes mencakup overlap motor depan/belakang, motor terpisah, kontak tepi, data bounding-box tidak valid, offset roda kiri/kanan, dan integrasi ke `computeGeometry()` serta Check Design.

**Batasan audit:** pemeriksaan motor masih memakai bounding-box 2D konservatif, bukan model bentuk gearbox 3D. Distribusi beban suspensi, lendutan plat, kekuatan baut, tegangan material, dan validasi manufaktur fisik belum disimulasikan. Hasil ini bukan pengganti analisis FEA atau uji prototipe.

## Audit Parametric Design & Formula Constraints (2027-01-01)

### Temuan yang diperbaiki

- **Eksekusi rumus dinamis:** evaluator sebelumnya memakai `new Function()`. Evaluator sekarang menggunakan parser aritmetika recursive-descent tanpa `eval`/`new Function`, sehingga rumus hanya dapat menjalankan operator aritmetika, angka, variabel desain, konstanta `PI`, dan fungsi yang diizinkan (`min`, `max`, `round`, `abs`, `sqrt`, `floor`, `ceil`). Akses properti, pemanggilan global, karakter lain, rumus terlalu panjang/kompleks, hasil tak hingga, dan hasil `NaN` ditolak.
- **Urutan ketergantungan:** aturan parameter sekarang disusun secara topologis. Jika `chassisThickness` bergantung pada `chassisLength`, dan `chassisLength` bergantung pada `chassisWidth`, nilai dihitung dari sumber ke tujuan tanpa mengandalkan tiga putaran iterasi.
- **Siklus dan target ganda:** siklus ketergantungan (A → B → A), target parameter yang dipakai lebih dari satu aturan, dan target yang bukan input numerik valid ditolak. Konflik struktural menghentikan penerapan seluruh aturan.
- **Penerapan atomik dan batas input:** hasil rumus dihitung ke staging object lebih dahulu. Nilai baru ditulis ke input setelah seluruh aturan aktif berhasil; jika satu rumus gagal atau hasil melampaui atribut `min`/`max` input tujuan, tidak ada hasil parsial yang diterapkan.
- **Undo parameter:** snapshot diambil pada awal sesi fokus/edit sebelum pengguna mengubah input. Snapshot duplikat setelah input berubah ditekan, sehingga Undo dapat mengembalikan nilai sebelum sesi edit. Perubahan aturan pada dialog Parameter & Rumus juga menggunakan snapshot sebelum perubahan.
- **Target aturan:** mengganti parameter tujuan sekarang menjalankan penerapan dan penyimpanan aturan, bukan sekadar mengganti pilihan di dialog.

### Batas cakupan

Fitur **parametric field rules** menghubungkan rumus antar-input desain. Solver geometric constraint 2D untuk kontur sasis bebas ditambahkan pada audit 1 Januari 2027; cakupan dan batasnya dijelaskan pada bagian berikut. Sistem ini belum menjadi model parametrik berbasis fitur/riwayat konstruksi seperti CAD mekanik profesional.

### Regression test

Jalankan dari folder proyek:

```bash
python3 tests/parametric_constraint_regression.py
python3 tests/core_cad_regression.py
python3 tests/assembly_component_regression.py
python3 tests/chassis_mechanical_regression.py
python3 tests/geometry_regression.py
python3 tests/hole_collision_regression.py
python3 tests/export_regression.py
python3 tests/dxf_roundtrip_regression.py
node --check js/index.js
node --check js/viewer_3d.js
```

Hasil audit: 25 assertion formula/dependency + 7 integration guards; keseluruhan suite Python regression yang tersedia menghasilkan 123 assertion perilaku lulus, ditambah integration guards yang dilaporkan masing-masing test. Pemeriksaan sintaks kedua file JavaScript lulus.

### Belum diverifikasi

- Browser end-to-end belum berjalan karena executable Chromium Playwright tidak tersedia pada lingkungan audit. `python3 tests/run_tests.py` gagal saat meluncurkan Chromium karena binary browser tidak ditemukan; hasil tersebut bukan status lulus.
- Perilaku fokus, Undo/Redo, dan perubahan aturan pada browser desktop/Android masih perlu pengujian interaktif.
- Belum ada solver constraint geometri 2D atau penyelesaian constraint simultan.


## Geometric Constraint Engine 2D — Kontur Sasis (2027-01-01)

### Fitur

Pada **Sasis → Bentuk Gambar Bebas → Geometric Constraints (2D)** tersedia:

- **Coincident:** menyatukan dua vertex.
- **Horizontal / Vertical:** mengunci satu sisi agar mendatar atau tegak.
- **Parallel:** membuat dua sisi sejajar.
- **Perpendicular:** membuat dua sisi saling tegak lurus.
- **Equal length:** menyamakan panjang dua sisi.
- **Tangent untuk polyline lurus:** membuat dua sisi yang bertemu pada vertex yang sama menjadi segaris/berarah sama. Ini bukan solver tangensi kurva ARC/spline.
- **Driving dimension:** menetapkan panjang target satu sisi dalam mm.

Pilih titik awal/sisi A dan, bila diperlukan, sisi/titik B. Sisi selalu berarti vertex terpilih ke vertex berikutnya dalam urutan kontur (termasuk sisi penutup). Tambahkan constraint, lalu tekan **Terapkan**. Constraint yang tersimpan juga diselesaikan kembali saat kontur diedit melalui alur commit.

### Perilaku dan batasan

- Constraint tersimpan pada file proyek JSON dan ikut Undo/Redo/autosave.
- Solver menggunakan proyeksi iteratif deterministik dengan toleransi residual 0,01 mm dan batas 160 iterasi; bukan solver parametrik global berbasis least-squares seperti CAD profesional.
- Jika constraint bertentangan/tidak konvergen, atau hasil membuat polygon invalid/bersilangan, geometri tidak diganti oleh hasil solver.
- Referensi constraint menggunakan indeks vertex. Operasi yang mengubah jumlah/urutan vertex (sisip/hapus titik, fillet/chamfer yang mengubah topologi, trim, gambar ulang, dan impor kontur baru) menghapus constraint agar tidak menunjuk vertex yang salah. Operasi yang hanya mengubah koordinat mempertahankan constraint.
- Tangent hanya tersedia untuk dua sisi polyline yang bersebelahan dan bertemu pada satu vertex. ARC/spline tangent belum didukung.
- Solver ini hanya mengatur **custom chassis polyline**; belum berlaku pada dinding, pad, komponen assembly, atau sketch multi-entity.

### Regression test

Jalankan:

```bash
python3 tests/geometric_constraint_regression.py
python3 tests/parametric_constraint_regression.py
python3 tests/core_cad_regression.py
python3 tests/assembly_component_regression.py
python3 tests/chassis_mechanical_regression.py
python3 tests/geometry_regression.py
python3 tests/hole_collision_regression.py
python3 tests/export_regression.py
python3 tests/dxf_roundtrip_regression.py
node --check js/index.js
node --check js/viewer_3d.js
```

Pengujian geometric constraint mencakup coincidence, horizontal, vertical, parallel, perpendicular, equal length, tangent polyline, driving dimension, dan penolakan referensi/parameter tidak valid. Pengujian browser end-to-end tetap memerlukan Playwright + Chromium.


## Assembly Parametric Constraint (2027-01-01)

### Relasi komponen

Panel **Assembly Parametric Constraint** ditambahkan pada Inspector Komponen di tab Tata Letak. Relasi yang tersedia:

- **Simetri kiri-kanan (X):** target mengikuti `X = -X sumber` dan `Y = Y sumber`.
- **Sejajar sumbu X:** target mengikuti koordinat X sumber.
- **Sejajar sumbu Y:** target mengikuti koordinat Y sumber.
- **Offset tetap:** selisih X/Y target terhadap sumber direkam ketika relasi dibuat, lalu dipertahankan ketika salah satu komponen digeser.
- **Centerline X=0:** mengunci satu komponen pada garis tengah sasis.

Relasi pasangan bersifat dua arah. Ketika sumber digerakkan, target mengikuti; ketika target digerakkan, sumber dihitung balik. Relasi dapat membentuk cabang satu-ke-banyak, tetapi siklus, target ganda, relasi duplikat, dan penguncian centerline yang bertabrakan ditolak. Relasi yang tersimpan dari project lama dinormalisasi dan relasi yang membentuk siklus/konflik dibuang saat pemuatan.

Relasi diterapkan pada input posisi manual, tombol nudge, drag komponen, serta setelah Auto-Arrange. Daftar relasi disimpan dalam project JSON dan local autosave; tambah/hapus relasi menggunakan snapshot Undo. Transformasi rotasi dan deck tetap mengikuti mekanisme komponen yang sudah ada.

### Relasi sumbu roda 4WD

Ketika **Atur posisi sumbu depan & belakang secara terpisah** aktif, tersedia pilihan:

- **Bebas:** posisi depan dan belakang tidak saling mengubah.
- **Simetris terhadap tengah sasis:** `rearY = -frontY` atau sebaliknya, sesuai input yang terakhir diubah.
- **Jaga wheelbase tetap:** selisih `frontY - rearY` dijaga sama dengan nilai wheelbase tersimpan. Mengubah posisi depan menggeser belakang; mengubah belakang menggeser depan.

Mode relasi sumbu roda ikut disimpan dalam project JSON. Input kosong/tidak numerik tidak dipakai untuk menghitung pasangan.

### Batasan teknis

- Relasi komponen saat ini berbasis transformasi pusat X/Y; belum ada mate berbasis permukaan, sumbu 3D, sudut, atau jarak muka-ke-muka.
- Komponen yang berelasi tetap dapat bertabrakan; Production Gate/Collision Check tetap menjadi pemeriksaan terpisah dan tidak otomatis menggeser komponen untuk menghindari tabrakan.
- Relasi hanya diterapkan pada lima slot komponen elektronik (baterai, MCU, driver 1, driver 2, regulator), bukan motor, roda, dinding, atau bracket.
- Wheelbase constraint berlaku pada mode 4WD dengan posisi sumbu independen. Pada mode sumbu otomatis, wheelbase tetap dikendalikan parameter wheelbase 4WD yang sudah ada.
- Tidak ada solver mate 3D atau analisis kekuatan mekanis pada tahap ini.

### Regression test

Jalankan:

```bash
python3 tests/assembly_parametric_constraint_regression.py
```

Test mencakup relasi simetri dua arah, alignment X/Y, offset tetap dua arah, centerline, propagasi cabang, penolakan siklus, normalisasi data project, simetri sumbu roda, wheelbase tetap, dan validasi input kosong/tidak valid. Test ini berjalan headless menggunakan Node.js; belum menggantikan pengujian interaksi browser.

**Status validasi browser:** `python3 tests/run_tests.py` belum dapat dijalankan sampai selesai pada lingkungan audit ini karena executable Chromium untuk Playwright tidak tersedia. Seluruh regression test headless di atas dan pemeriksaan sintaks berhasil; interaksi visual/drag di desktop dan Android tetap perlu diuji di browser.


## 3D Viewer & Assembly Inspection (2027-01-01)

### Sinkronisasi model 2D ke 3D

Viewer membangun ulang model 3D dari objek desain yang diterima melalui penyimpanan browser, file JSON, atau pemuatan Cloud. `buildRobot3D()` tetap menjadi jalur pembentukan model utama untuk deck, dinding, pad mezanine, roda, dinamo, caster, elektronik, dan hardware. Pemeriksaan awal kini dijalankan sebelum model dibangun:

- Dimensi chassis yang tersedia harus berupa angka positif dan tidak melebihi 5.000 mm.
- Kontur utama yang disediakan harus memiliki sedikitnya tiga titik.
- Project lama tanpa `exactLayout` tetap diizinkan memakai fallback; viewer memberi catatan bahwa layout eksak tidak tersedia.
- Data desain yang tidak valid ditolak sebelum geometri 3D lama dibersihkan/dibangun ulang.

### Pemeriksaan Assembly 3D

Buka **Layer → Periksa Assembly 3D**. Laporan menampilkan jumlah objek per layer, kesalahan preflight, serta kandidat interferensi untuk pasangan:

- Elektronik ↔ dinamo.
- Elektronik ↔ dinding vertikal.
- Elektronik/dinamo yang menembus bidang lantai (Y = 0).

Pemeriksaan pasangan menggunakan bounding box axis-aligned (AABB) dalam koordinat dunia Three.js. Overlap harus sekurangnya 0,5 mm pada ketiga sumbu agar dilaporkan sebagai kandidat. Kontak motor-dinding dan komponen dengan plat tidak dinilai sebagai tabrakan karena pada sejumlah desain merupakan sambungan/mounting yang disengaja.

**Batasan penting:** AABB adalah screening awal, bukan pemeriksaan Boolean mesh. Pada komponen miring, bentuk kompleks, atau geometri dengan ruang kosong, hasil dapat berupa false positive/false negative. Kandidat interferensi wajib diperiksa visual dengan layer dan exploded view. Belum ada solver collision mesh, simulasi tegangan/FEA, maupun validasi kekuatan sambungan.

### Exploded view dan simulator

Exploded view dan simulator yang telah ada tetap menggunakan geometri hasil `buildRobot3D()`. Pemeriksaan baru tidak mengubah posisi komponen, tidak melakukan auto-fix, dan tidak mengubah desain sumber. Ini sengaja dipisahkan dari mekanisme edit agar laporan inspeksi tidak menggeser assembly secara diam-diam.

### Regression test

Jalankan:

```bash
python3 tests/viewer_3d_assembly_regression.py
node --check js/viewer_3d.js
node --check js/index.js
```

Test headless mencakup overlap AABB tiga sumbu, kontak tanpa penetrasi, batas kedalaman minimum, data bounds tidak valid, preflight dimensi, kontur utama, fallback project lama, serta integration guard untuk tombol inspeksi, modal, disclaimer, dan preflight sebelum build.

### Status verifikasi

- 160 assertion headless dari regression suite sebelumnya: lulus.
- 12 assertion baru untuk AABB/preflight 3D: lulus.
- 8 integration guard 3D: lulus.
- JavaScript syntax dan struktur ZIP: diperiksa.
- Browser end-to-end, rendering WebGL, interaksi touchscreen, dan collision mesh eksak: belum diverifikasi pada Chromium; Playwright membutuhkan executable browser.


## Mechanical Engineering & Manufacturing Validation (2027-01-01)

### Cakupan audit tambahan

Panel **Engineering Design Check** kini menambahkan item **Mechanical & Manufacturing Screening**. Pemeriksaan ini melengkapi pemeriksaan yang sudah ada untuk benturan dinamo/elektronik, CoG, ground clearance, stabilitas guling, kekakuan plat, sambungan tab-slot, kerf, dan batas dimensi.

Pemeriksaan tambahan:

- **Ligament lubang ke tepi plat:** menghitung jarak tepi terdekat dari pusat lubang dikurangi radius lubang. Sisa material di bawah 1,5 mm diberi peringatan; pusat lubang di luar kontur plat utama juga diberi peringatan. Lubang yang ditandai milik pad mezanine/deck terpisah tidak dihitung sebagai lubang plat utama.
- **Kelangsingan dinding:** rasio tinggi/tebal di atas 12:1 diberi peringatan untuk pemeriksaan manual. Rasio ini hanya indikator geometri, bukan prediksi tekuk atau kapasitas beban.
- **Berat plat:** laporan audit menyertakan estimasi berat plat dan mengingatkan bahwa massa/CoG menggunakan densitas serta bobot komponen preset.

Tidak ada auto-fix untuk item baru karena perubahan posisi lubang, tebal material, atau struktur dinding harus diputuskan berdasarkan material dan beban nyata. Tidak ada perubahan layout/UI utama; item baru masuk ke daftar audit yang sudah tersedia.

### Interpretasi dan batasan

Ambang ligament 1,5 mm dan rasio dinding 12:1 adalah screening konservatif untuk menandai geometri yang perlu ditinjau, bukan standar universal. Nilai aman bergantung pada jenis material (misalnya akrilik, plywood, FR4, atau hasil cetak 3D), diameter/jenis baut, jarak washer, arah serat/layer, kualitas proses, beban statis/dinamis, getaran, dan konfigurasi tumpuan.

Berat plat pada model tetap memakai densitas asumsi yang telah ada di kalkulasi geometri; pemilihan material dinding tidak otomatis mengubah densitas plat sasis. Estimasi CoG dan stabilitas juga tetap mengandalkan bobot preset serta asumsi tinggi komponen. Untuk validasi kekuatan diperlukan data material aktual, beban desain, kondisi tumpuan, dan analisis FEA atau uji fisik. Audit ini **bukan FEA, sertifikasi struktur, atau jaminan aman produksi**.

### Regression test

Jalankan:

```bash
python3 tests/manufacturing_mechanical_regression.py
node --check js/index.js
node --check js/viewer_3d.js
```

Test mencakup jarak ligament lubang, lubang di luar kontur, titik batas poligon, penolakan diameter tidak valid, deduplikasi lubang, pengecualian lubang pad terpisah, rasio tinggi/tebal dinding, dan integration guard pada Design Audit.


### Status regression suite setelah audit mekanis

Seluruh 12 skrip `tests/*_regression.py` lulus: **184 assertion headless** dan **39 integration guard**. `node --check` untuk `js/index.js` dan `js/viewer_3d.js` lulus. Pemeriksaan ID dan referensi aset lokal dilakukan per halaman HTML; tidak ditemukan ID ganda dalam halaman atau referensi lokal yang hilang. Pengujian browser/WebGL tetap memerlukan Playwright + Chromium dan belum dijalankan pada lingkungan audit ini.


## Material Profile & Wall Mass Screening (2027-01-01)

### Data profile yang ditambahkan

Audit mekanis kini membaca material pada setiap dinding (`wall.material`, dengan fallback ke pilihan `wallMaterial`) dan menampilkan estimasi massa dinding berdasarkan panjang polyline, tinggi, tebal, serta rentang densitas efektif: 

- **Akrilik/PMMA:** 1,17–1,20 g/cm³; modulus elastisitas referensi 2,5–3,3 GPa.
- **Plywood:** 0,45–0,75 g/cm³; modulus referensi 4–10 GPa. Nilai sangat bergantung arah serat, susunan lapisan, lem, dan kelembapan.
- **3D Print (termoplastik):** 0,45–1,20 g/cm³; modulus referensi 1,5–3,5 GPa. Rentang efektif sangat dipengaruhi polimer, infill, perimeter, orientasi layer, suhu, dan kualitas cetak.

Hasil massa disajikan sebagai rentang dan dikelompokkan per material. Dinding tersembunyi dikecualikan; dinding dengan titik, tinggi, atau tebal yang tidak valid dilaporkan sebagai geometri yang tidak dapat dihitung. Data material yang tidak dikenal memakai fallback akrilik agar hasil tetap eksplisit, bukan gagal diam-diam.

### Batas interpretasi

Angka densitas dan modulus merupakan rentang referensi awal, bukan data grade/produk yang dipakai pengguna. Gunakan datasheet material aktual sebelum produksi. Modulus tidak diubah menjadi prediksi defleksi atau kapasitas beban karena model belum memiliki beban, kondisi tumpuan, sambungan, arah serat/layer, dan kondisi lingkungan yang memadai. Estimasi massa ini hanya untuk dinding; berat plat utama dan CoG tetap memakai asumsi densitas/bobot preset lama. Tidak ada FEA, fatigue analysis, buckling solver, atau sertifikasi struktur.

### Regression test

Jalankan `python3 tests/material_profile_regression.py`. Test mencakup profil ketiga material, fallback material tidak dikenal, estimasi rentang massa multi-material, pengecualian dinding tersembunyi, dan geometri tidak lengkap.

### Status regression suite setelah material profile

Seluruh 13 skrip `tests/*_regression.py` lulus: **199 assertion headless** dan **44 integration guard**. `node --check js/index.js` dan `node --check js/viewer_3d.js` lulus. Pengujian browser/WebGL tetap belum dilakukan pada Chromium.

## Integrasi update Material Profile + Production Gate dengan Lembar Gambar halaman 2 (1 Jan 2027)
Lembar Gambar Teknik kini berisi halaman 2 (dan seterusnya): tata letak potong semua bagian (sasis, Deck 2, dinding, pad mezanine) skala 1:1 pada lembar bahan sesuai pengaturan Nesting. Pad mezanine (`PD-*`, layer MEZZ_*) ikut di Nesting/DXF nesting.

### Production Gate: Ekspor Tetap untuk kegagalan aturan desain (1 Jan 2027)
Gate memblokir ekspor bila ada status `fail`. Agar preset/desain awal tetap bisa diekspor, kegagalan **aturan desain** saja (`cog`, `elec`, `motor`, `wallholes`, `volt`) kini menampilkan tombol **⚠️ Ekspor Tetap** yang aktif setelah mencentang konfirmasi. Kegagalan **geometri** (kontur bersilang, slot menembus tepi, offset kerf tidak valid, dll.) tetap memblokir tanpa opsi lewati. Uji: `python tests/gate_override_regression.py`.

## Slot dinding tembus di tepi Deck 2
Dinding yang lebih tinggi dari spacer (H > spacer + 0,5 mm) menembus Deck 2 dan mendapat coakan tembus. Sebelumnya, bila dinding itu berada di tepi Deck 2 sehingga keempat sudut strip coakan berada di luar plat (garis tengahnya tetap melintasi plat), coakan dibuang diam-diam: Deck 2 tanpa slot dan audit lolos. Sekarang coakan tetap dibuat dan audit "Slot Dinding di Deck 2" melaporkan masalah (mis. "memutus Deck 2"). Untuk sambungan tab-slot seperti Deck 1, samakan tinggi dinding dengan tinggi spacer (±0,5 mm). Tes: `tests/upper_slot_regression.py`.

## TT Vertikal: dinding 3 sisi dan spacer dengan coakan Deck 2
- **Sisi ban tanpa dinding** (checkbox di pengaturan dinamo TT Vertikal, tersimpan di file desain): audit "Lubang As & Baut Dinamo" tidak lagi gagal karena dinding di tepi coakan ban tidak ada; lubang as/baut dibuat hanya di dinding sisi dalam gearbox. Default mati, perilaku lama tidak berubah.
- **Audit Spacer:** bila semua kotak dinamo berada di luar kontur Deck 2 (dinamo berdiri di coakan terbuka), tinggi dinamo tidak lagi dihitung sebagai pembatas tinggi spacer (`motorsPassDeck2Notch()`).
- Tes: `tests/tt_open_side_regression.py`.

## Header di layar sempit
Pada lebar ≤ 767 px kelompok kiri header (brand, preset, status kelayakan) menyusut di dalam ruangnya sendiri (`overflow:hidden`, preset boleh mengecil sampai 34 px) sehingga pil "Belum Layak" tidak lagi tertimpa pil Tampilan/Undo/Redo.

## Header HP: preset di menu File, status kelayakan berupa ikon
Pada lebar ≤ 767 px pilihan preset di header disembunyikan dan dapat dipilih dari **File → Preset: …** (`applyPresetFromMenu`); di layar lebar tetap di header. Pil status Production Gate hanya berupa ikon (⛔ belum layak, ⚠️ perlu revisi, ✅ siap); keterangan lengkap tetap muncul di tooltip dan saat diklik.

## Dinding bracket terkunci pada coakan dinamo
Dinding yang seluruh titiknya berada di sekitar satu dinamo (motor ber-bracket dinding, mis. TT Vertikal) diberi jangkar `anchor {id, ax, ay}` = tepi coakan (x) dan sumbu roda (y) dinamo itu. Saat wheelbase, offset sumbu, lebar sasis atau lebar coakan berubah, seluruh titik dinding bergeser sebesar selisih jangkarnya (`followMotorWalls()` di `computeGeometry`). Dinding lain yang titik ujungnya bersambung dengan dinding terkunci ikut memindahkan titik sambungnya. Checkbox "Dinding bracket mengikuti coakan dinamo" (default aktif) mematikan perilaku ini. Jangkar tersimpan di file desain dan ikut Undo/Redo. Tes: `tests/wall_follow_regression.py`.
