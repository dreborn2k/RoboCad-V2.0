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
- DXF dan model 3D belum diperiksa di software CAD atau pada mesin potong. Cek ulang sebelum produksi.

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
