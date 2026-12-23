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

- **Layer:** delapan tombol ikon untuk kategori, ditambah daftar *Layer Detail Komponen*. Daftar ini bisa mematikan tiap deck, tiap dinding, tiap segmen dinding (A, B, C, …), tiap roda, dinamo, dan modul elektronik, serta baut, spacer, dan caster. Pilihan tersimpan di browser.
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
