# Desain — Motion Grafis "Syarat Balik Nama Sertipikat (Jual Beli)"

## Motion

> **Berlaku sekarang: Gaya v2** (lihat bagian "Gaya v2 — mengikuti referensi Humas" di akhir berkas). Tabel dan keputusan di bawah ini adalah versi pertama (v1); bagian yang diubah v2 (visual, huruf, warna, logo, ukuran berkas) mengikuti bagian v2.

| Butir | Isi |
|---|---|
| Alat | **Remotion 4.0.549** (React, dirender lokal). Canva tidak dipakai: dari pekerjaan carousel, elemen Canva AI tidak bisa disunting lewat API dan latar AI memuat logo/judul samar (logo dobel). Di Remotion teks, warna, timecode, dan zona aman dikendalikan persis lewat kode. |
| Berkas render (master) | `konten/2026-12/syarat-balik-nama-motion/syarat-balik-nama-motion.mp4` |
| Spesifikasi | 1080×1920 (9:16), 30 fps, H.264 (CRF 18), **45,0 detik** (1.350 frame), ±5,4 MB. **Tanpa trek audio.** |
| Platform | Satu master untuk Instagram Reels, TikTok, Facebook Reels, YouTube Shorts |
| Pratinjau PNG (1080×1920) | `pratinjau/01-cover-adegan2.png` (cover, frame 78) · `pratinjau/02-kartu-berkas-8b.png` (frame 545) · `pratinjau/03-kartu-berkas-8e.png` (frame 785) · `pratinjau/04-penutup.png` (frame 1345) · `pratinjau/05-cek-zona-aman-penutup.png` (penutup dengan lapisan zona aman) |
| Cover Reels/TikTok | `pratinjau/01-cover-adegan2.png` (adegan 2, sesuai naskah) |
| Proyek | `konten/2026-12/syarat-balik-nama-motion/remotion/` (`node_modules/` diabaikan lewat `remotion/.gitignore`) |
| Sumber teks | `naskah.md` (lolos `cek-fakta.md`, kesimpulan LAYAK LANJUT) |

### Pemeriksaan yang sudah saya lakukan
- Teks layar dicocokkan kata per kata dengan kolom "Teks layar" storyboard `naskah.md`. Tidak ada teks tambahan selain label yang diizinkan naskah ("LANGKAH 1", "Penjual/Pembeli", "Jual Beli/Waris/Hibah", "CONTOH", catatan sumber, tagline).
- Zona aman: 20 frame (termasuk frame transisi) dirender dengan lapisan panduan. Tidak ada teks di 0–250 px atas atau 1570–1920 px bawah. Teks utama berada di x 60–930 px. Teks terbawah adalah catatan sumber di y ±1460–1500.
- Keterbacaan: judul 92–136 px, teks pendukung ≥ 54 px, catatan sumber 34 px, "(sesuai ketentuan)" 54 px. Kontras: biru `#1800AD` di atas putih dan sebaliknya.
- Frame 0 langsung menampilkan "Baru beli tanah?", jadi tidak ada layar kosong.
- Tidak ada jangka waktu, biaya/"Rp", nomor peraturan, data pribadi, wajah, atau logo PPAT/notaris. Semua dokumen berupa ilustrasi datar berstempel **CONTOH**, tanpa nomor, nama, foto, atau barcode.

### Keputusan per adegan

| # | Timecode (frame) | Teks layar | Visual & gerak | Keputusan |
|---|---|---|---|---|
| 1 | 0:00–0:01.5 (0–44) | Baru beli tanah? | Latar biru, teks putih *slam-in* 120%→100% (sudah terbaca di frame 0); ikon rumah + bidang tanah memantul; placeholder LOGO memudar masuk (y 300) | Logo asli belum ada, jadi dipakai placeholder (lihat PERLU DICEK) |
| 2 | 0:01.5–0:03 (45–89) | Nama di sertipikat sudah ganti? | Garis bawah putih tergambar di "sudah ganti?"; sertipikat CONTOH masuk dari bawah; gelembung "?" bergoyang; panah berputar 360°, lalu *wipe* lingkaran ke putih | Frame cover = 78 |
| 3 | 0:03–0:06.5 (90–194) | Balik nama (peralihan hak): / catat pemilik baru di sertipikat | Blok sorot biru pada "Balik nama"; siluet Penjual→Pembeli, panah tergambar, sertipikat CONTOH bergeser; keluar slide ke kiri | — |
| 4 | 0:06.5–0:09 (195–269) | LANGKAH 1 · Langkah awal: Akta Jual Beli (AJB) | Akta "AKTA JUAL BELI" + CONTOH; pena menggores tanda tangan abstrak tanpa nama; keluar zoom-in ke akta | Stempel dinaikkan agar tidak tertutup pena |
| 5 | 0:09–0:11 (270–329) | Dibuat di hadapan PPAT | Sorot "PPAT"; meja, dua siluet duduk berhadapan dengan satu petugas, akta CONTOH | **Teks kecil "PPAT = Pejabat Pembuat Akta Tanah" tidak dipakai** (opsional dan PERLU DICEK; naskah: "bila ragu, hilangkan") |
| 6 | 0:11–0:13 (330–389) | AJB jadi dasar balik nama | "AJB" membesar; akta masuk ke map; map terbuka di akhir | Tanpa "=" |
| 7 | 0:13–0:14.5 (390–434) | Siapkan berkas ini | Map terbuka + checklist; catatan sumber muncul; keluar *flip* | Tanpa angka jumlah berkas |
| 8a | 0:14.5–0:16.5 (435–494) | Sertipikat asli · AJB dari PPAT | Kartu berkas; dua baris masuk berurutan dengan centang tergambar | Penanda = titik kecil yang **bertambah** satu per kartu, tanpa angka dan tanpa titik "kosong" untuk total |
| 8b | 0:16.5–0:18.5 (495–554) | Fotokopi KTP penjual & pembeli | Dua kartu identitas bertumpuk berlabel CONTOH, hanya garis abu-abu (tanpa foto/nama/nomor) | — |
| 8c | 0:18.5–0:21 (555–629) | Izin pemindahan hak / (bila tercantum di sertipikat) | Dokumen dengan stempel; baris kedua lebih kecil dan miring | Tidak disatukan dengan izin Kanwil/pusat |
| 8d | 0:21–0:23 (630–689) | Fotokopi SPPT PBB tahun berjalan | Lembar pajak CONTOH tanpa angka | — |
| 8e | 0:23–0:26.5 (690–794) | Bukti bayar BPHTB · Bukti bayar PPh / (sesuai ketentuan) | Dua kuitansi CONTOH tanpa angka; baris kedua masuk 1,5 detik kemudian; tumpukan naik dan memudar | Tanpa "Rp" |
| 8f | 0:26.5–0:28.5 (795–854) | Persyaratan umum lain? / Tanyakan di loket | Putih polos **tanpa kartu, titik, atau centang**; map + loket + gelembung "?"; ikon keluar ke kanan; catatan sumber memudar | Tanpa kata/visual "lengkap" |
| 9 | 0:28.5–0:31 (855–929) | Waris atau hibah? / Syaratnya beda. / Tanyakan di loket. | Kartu "Jual Beli" (biru), "Waris" dan "Hibah" (abu-abu + "?"); kartu Jual Beli membesar menjadi latar biru | — |
| 10 | 0:31–0:34.5 (930–1034) | 1 AJB di PPAT · 2 Berkas lengkap · 3 Jalur resmi | Latar biru; angka dalam lingkaran masuk bertahap tiap 1 detik; ikon akta, map, loket di bawahnya; *wipe* ke putih | Ikon diletakkan di baris bawah agar teks tidak melewati x 930 |
| 11 | 0:34.5–0:36.5 (1035–1094) | Ragu soal berkas atau cara pengajuannya? | Siluet tanpa wajah + gelembung "?" yang "pecah" di akhir | Dipertahankan karena tidak ada VO |
| 12 | 0:36.5–0:40.5 (1095–1214) | Tanyakan PPAT Anda → atau loket Kantor Pertanahan Kabupaten Kubu Raya | Dua ketukan: frasa 1 (meja PPAT generik) memudar, lalu frasa 2 (ikon loket) | Dua frasa tidak pernah tampil bersamaan |
| 13 | 0:40.5–0:45 (1215–1349) | Lewat jalur resmi, tanpa calo → Info lengkap: IG @kantahkabkuburaya · Melayani, Profesional, Terpercaya | Latar biru; garis bawah "tanpa calo"; ikon "dilarang" di atas siluet perantara (ramah, tidak menyindir); penutup: placeholder LOGO, handle IG dalam kotak putih (y 840–1070), tagline; tahan ±1,5 detik di akhir | Tidak ada kanal lain |

Warna: biru `#1800AD`, putih, dan tint biru transparan (blok "LANGKAH 1", bayangan). Abu-abu netral `#9C9CB0` hanya untuk kartu Waris/Hibah dan garis isi dokumen.
Huruf: Inter (SIL OFL 1.1, berkas di `remotion/public/fonts/`, lisensi `LICENSE-Inter.txt`), sebagai pengganti sementara huruf brand kit.

### Cara render ulang
```bash
cd konten/2026-12/syarat-balik-nama-motion/remotion
npm install                       # sekali saja
npx remotion studio               # pratinjau interaktif (opsional)
npm run render                    # → ../syarat-balik-nama-motion.mp4
npm run stills                    # → ../pratinjau/*.png
# Cek zona aman: tambahkan --props='{"showSafeZone":true}' pada perintah still/render
```
- Di lingkungan tanpa akses unduh Chrome Headless Shell (seperti saat produksi ini), tambahkan
  `--browser-executable=/usr/bin/google-chrome` pada `npm run render -- …` / `npx remotion still …`.
- Timecode adegan ada di `remotion/src/brand.ts` (`SCENES`). Teks dan visual per adegan ada di `remotion/src/Scenes.tsx`, ikon di `remotion/src/icons.tsx`.
- **Memasang logo resmi:** simpan PNG transparan resolusi tinggi dari Humas ke `remotion/public/logo.png`, lalu ganti `<LogoPlaceholder …/>` di adegan 1 dan penutup (`Scenes.tsx`) dengan `<Img src={staticFile("logo.png")} …/>` tanpa mengubah proporsi.
- **Memasang musik:** simpan trek berlisensi ke `remotion/public/musik.mp3`, lalu tambahkan `<Audio src={staticFile("musik.mp3")} />` di `Video.tsx`. Bisa juga ditambahkan di aplikasi penyunting atau saat unggah.

### Audio
Video **tanpa audio**. Tidak ada trek yang lisensinya terbukti berlaku untuk keempat platform, jadi musik dan SFX ditambahkan Humas
(instrumental ±100–115 BPM tanpa vokal; SFX pop/tick/whoosh ringan). Catat judul trek dan sumber lisensinya di sini setelah dipasang.
Semua pesan sudah tersampaikan tanpa suara.

### PERLU DICEK (motion)
1. **Logo kantor belum terpasang (placeholder "LOGO" di adegan 1 dan penutup).** Aset brand kit `MAHdrOvlSyQ` hanya bisa diambil sebagai thumbnail 200×133 px berlatar putih lewat API, jadi tidak layak untuk video 1080 px. Logo tidak digambar ulang. Humas perlu menyediakan berkas logo resmi (PNG transparan, ≥ 1000 px) dan menetapkan posisi logo (`identitas-visual.md` masih `[ISI]`). **Tanpa logo ini video belum siap unggah.**
2. **Huruf:** brand kit tidak bisa dibaca dari sini, jadi dipakai Inter. Konfirmasi huruf resmi brand kit lalu ganti di `Root.tsx`/`brand.ts`.
3. **Warna pendamping:** abu-abu netral `#9C9CB0` dan tint biru adalah usulan (`identitas-visual.md` masih `[ISI]`).
4. **Musik/SFX:** belum ada. Pilih trek dengan lisensi yang berlaku untuk Instagram, TikTok, Facebook, dan YouTube, lalu catat lisensinya.
5. **Kepanjangan PPAT:** sengaja tidak ditampilkan di adegan 5. Bila Humas ingin memuatnya, konfirmasi dulu.
6. Butir isi dari naskah/cek fakta tetap berlaku: siapa yang mengajukan pendaftaran, kebaruan syarat (Buku Pintar 2010) dan penerapan persyaratan umum, pesan "tanpa calo", tanggal tayang.
7. **Uji di ponsel:** tonton tanpa suara dengan UI platform menyala, terutama kolom tombol kanan dan caption bawah.

Tidak ada unggahan atau penjadwalan yang dilakukan.

### Pembaruan 14-12-2026 — logo resmi dipasang (koordinator)
- Logo dari Humas (PNG transparan, dipangkas marginnya saja → `remotion/public/logo.png`, 1856×626; salinan arsip `aset/logo-kantah-kubu-raya.png`). Tidak digambar ulang, proporsi tetap.
- Komponen `LogoResmi` (`src/icons.tsx`) menggantikan `LogoPlaceholder`: teks logo hitam sehingga di latar biru diberi pelat putih membulat.
- Adegan 1: lebar logo 400 px di y 300. Penutup: lebar 520 px, dinaikkan ke y 420 agar tidak rapat dengan "Info lengkap:". Dicek dengan lapisan zona aman (`pratinjau/05-cek-zona-aman-penutup.png`, `pratinjau/00-pembuka-logo.png`).
- MP4 dirender ulang: 1080×1920, 45,0 detik. Posisi logo final tetap PERLU DICEK Humas (masih [ISI] di identitas-visual.md).

## Gaya v2 — mengikuti referensi Humas (14-12-2026)

Motion dirombak gayanya mengikuti video referensi gaya dari Humas (poster vintage / paper-cut). Yang ditiru hanya **gaya umum**; isi, karakter, dan handle akun referensi tidak dipakai. Teks, timecode, dan isi faktual tidak berubah.

| Butir | Isi |
|---|---|
| Berkas render (master) | `konten/2026-12/syarat-balik-nama-motion/syarat-balik-nama-motion.mp4` |
| Spesifikasi | 1080×1920 (9:16), 30 fps, H.264 (CRF 18), **45,0 detik** (1.350 frame), **±42,5 MB** (naik dari ±5,4 MB karena tekstur linen). **Tanpa audio.** Timecode adegan tetap (`SCENES` di `remotion/src/brand.ts`). |
| Pratinjau | `pratinjau/00-pembuka.png` (frame 0) · `01-cover-adegan2.png` (cover, frame 78) · `02-kartu-berkas-8b.png` (545) · `03-kartu-berkas-8e.png` (785) · `04-penutup.png` (1345) · `05-cek-zona-aman-penutup.png` (penutup + lapisan zona aman). `00-pembuka-logo.png` dihapus karena logo tidak dipakai lagi. |
| Kode | `remotion/src/style.tsx` (baru: lanskap, tekstur, komponen judul/bar/papan/kartu/pil), `Scenes.tsx` (ditulis ulang), `Video.tsx` (lanskap global + papan berkas + tekstur), `icons.tsx` (warna tinta/kertas, komponen logo dihapus), `brand.ts` (palet v2), `Root.tsx` (huruf slab). Aset baru: `public/linen.png` (tekstur buatan sendiri, dibuat dengan skrip derau acak), `public/fonts/AlfaSlabOne-Regular.woff2`. |
| Render ulang | `cd remotion && npm run render && npm run stills` (opsi `--browser-executable=/usr/bin/google-chrome` sudah ada di skrip npm). |

### Ciri gaya yang diterapkan
- **Lanskap berlapis paper-cut** (satu lapisan global di bawah semua adegan): langit gradasi, matahari dengan pendar, awan krem dua tona, 4 lapis bukit bergelombang dengan bayangan kertas, sungai dengan garis pantulan berkilau, perahu layar, tiga pohon kelapa di tepi kiri/kanan. Nuansa sungai Kalimantan/Kubu Raya yang generik, **tanpa landmark nyata**.
- **Gerak:** awan *drift* pelan, bukit *parallax* (lapis depan bergerak lebih jauh), kelapa bergoyang, perahu terombang-ambing dan bergeser pelan, garis air berkilau. Elemen adegan masuk dengan *pop*/naik halus dan keluar dengan pudar/geser.
- **Pergantian suasana:** senja hangat (adegan 1–2, lalu 10–13 dengan sinar matahari/*sunburst* di ringkasan dan penutup) dan siang biru (adegan 3–9, termasuk bagian berkas). Peralihan warna berlangsung ±12 frame di batas adegan.
- **Tekstur linen** di seluruh layar (PNG derau serat horizontal/vertikal, *blend* overlay ±42%) + **vignette** lembut.
- **Judul besar** huruf slab krem, kapital, dengan garis tepi dan bayangan/emboss cokelat tinta.
- **Bar label** biru `#1800AD` dengan teks kapital berjarak lebar (mis. "(PERALIHAN HAK):", "JADI DASAR BALIK NAMA", "SYARATNYA BEDA.", tagline).
- **Papan tanda kuning** miring untuk kata kunci (mis. "SUDAH GANTI?", "PPAT", "TANPA CALO", handle IG).
- **Kartu kertas miring** berbingkai garis putus-putus dengan bayangan (gaya prangko/foto) untuk semua ilustrasi dokumen dan ikon; **label-pita miring** ("PENJUAL", "PEMBELI", "LANGKAH 1").
- **Pil subtitle** biru `#1800AD`, teks putih, satu kata kunci kuning (adegan 3, 9, 11), selalu di y ±1390–1530.
- **Papan kertas** (adegan 7–8e) dengan kepala bar biru tanpa teks, berisi kartu dokumen dan teks berkas.

### Palet v2 (usulan — PERLU DICEK)
| Peran | Warna |
|---|---|
| Warna resmi: bar label, pil subtitle, kepala papan, catatan sumber | biru `#1800AD` |
| Teks judul, awan, kertas | krem `#F3E6C8`, kertas `#F7EDD6` |
| Garis/bingkai/bayangan judul, teks di kertas | cokelat tinta `#3A2418` |
| Sorot kata kunci, papan tanda | kuning `#F5C342` |
| Stempel CONTOH, tanda dilarang | terakota `#B5432E` |
| Centang berkas, daun, bukit siang | hijau `#5F8A55` |
| Garis isi dokumen (pengganti abu-abu v1) | tan `#B7A585` |
| Lanskap senja / siang | gradasi terakota–jingga–mauve / biru langit–hijau–teal (lihat `style.tsx`) |

### Huruf dan lisensi
- **Alfa Slab One** (judul, papan tanda, teks berkas). Hak cipta 2016 The Alfa Slab One Project Authors, **SIL Open Font License 1.1**. Berkas diambil dari paket npm `@fontsource/alfa-slab-one` 5.3.1 (subset latin); lisensi disalin ke `remotion/public/fonts/LICENSE-AlfaSlabOne.txt`.
- **Inter** (bar label, pil subtitle, stempel, catatan sumber), SIL OFL 1.1, tetap seperti v1 (`LICENSE-Inter.txt`).
- Huruf resmi brand kit belum terbaca dari sini; kedua huruf ini tetap pengganti (PERLU DICEK).

### Logo dihapus
Atas permintaan Humas terbaru, **logo kantor tidak dimuat sama sekali** di video (adegan 1 dan penutup), tanpa placeholder pengganti. Komponen `LogoResmi`/`LogoPlaceholder` dihapus dari kode. Berkas `remotion/public/logo.png` dibiarkan di folder tetapi tidak dipakai. Petunjuk "Memasang logo resmi" di bagian v1 tidak berlaku lagi.

### Keputusan per adegan yang berubah (teks tetap persis naskah)
Teks dipecah menjadi judul / papan tanda / bar / pil. Semua kata diambil utuh dari teks layar adegan yang sama; tidak ada kata atau klaim baru. Judul, papan tanda, dan bar memakai huruf kapital sebagai gaya (kata tidak berubah). Handle IG tetap huruf kecil.

| # | Susunan teks v2 | Visual v2 |
|---|---|---|
| 1 | Judul "BARU BELI TANAH?" (*slam-in*, terbaca sejak frame 0) | Senja; kartu prangko rumah + bidang tanah memantul masuk. **Logo dihapus.** |
| 2 | Judul "NAMA DI SERTIPIKAT" + papan kuning "SUDAH GANTI?" | Kartu sertipikat CONTOH naik (tetap di atas y 1570), gelembung "?" kuning, panah berputar; cover frame 78 |
| 3 | Judul "BALIK NAMA" + bar "(PERALIHAN HAK):" + pil "catat **pemilik baru** di sertipikat" | Siang; siluet tanpa wajah dengan pita "PENJUAL"/"PEMBELI", kartu sertipikat CONTOH berpindah; keluar geser kiri |
| 4 | Pita "LANGKAH 1" + judul "LANGKAH AWAL:" + papan kuning "AKTA JUAL BELI (AJB)" | Kartu akta CONTOH + pena menggores tanda tangan abstrak; keluar: teks memudar lalu kartu akta *zoom* (tanpa teks masuk zona aman) |
| 5 | Judul "DIBUAT DI HADAPAN" + papan kuning "PPAT" | Kartu adegan meja: dua siluet berhadapan dengan satu petugas, akta CONTOH. Kepanjangan PPAT tetap tidak dipakai |
| 6 | Judul besar "AJB" + bar "JADI DASAR BALIK NAMA" | Kartu akta masuk ke map; map terbuka |
| 7 | Judul "SIAPKAN BERKAS INI" (tetap tampil sebagai judul bagian sampai akhir 8e) | Papan kertas naik dari bawah; map terbuka + checklist; catatan sumber di bar biru y ±1438–1500 |
| 8a–8e | Teks berkas di papan (slab cokelat tinta, centang hijau per baris); "(sesuai ketentuan)" Inter miring 50 px | Kartu prangko dokumen CONTOH per berkas; **penanda kemajuan = kartu mini berkas sebelumnya yang bertambah, tanpa angka dan tanpa total**; papan naik dan memudar di akhir 8e |
| 8f | Judul "PERSYARATAN UMUM LAIN?" + papan kuning "TANYAKAN DI LOKET" | **Tanpa papan, kartu mini, atau centang**, tanpa kata "lengkap"; map + kartu loket + gelembung "?" bergeser keluar kanan |
| 9 | Judul "WARIS ATAU HIBAH?" + bar "SYARATNYA BEDA." + pil "Tanyakan **di loket.**" | Tiga kartu prangko: "JUAL BELI" (panel kuning, akta CONTOH), "WARIS" dan "HIBAH" (panel redup + "?") |
| 10 | Tiga baris: lingkaran angka 1/2/3 + papan kuning "AJB DI PPAT", "BERKAS LENGKAP", "JALUR RESMI" (masuk tiap 1 detik) | Senja + sinar matahari berputar pelan; kartu akta, map, loket |
| 11 | Judul "RAGU SOAL BERKAS" + pil "atau cara **pengajuannya?**" | Siluet tanpa wajah + gelembung "?" kuning yang "pecah" |
| 12 | Ketukan 1: judul "TANYAKAN" + papan kuning "PPAT ANDA". Ketukan 2: judul "ATAU LOKET" + papan kertas "KANTOR PERTANAHAN KABUPATEN KUBU RAYA" | Kartu meja PPAT generik, lalu kartu loket; dua frasa tidak tampil bersamaan |
| 13 | Judul "LEWAT JALUR RESMI," + papan kuning "TANPA CALO" → judul "INFO LENGKAP:" + papan kuning "IG @kantahkabkuburaya" (y ±870–960) + bar tagline "MELAYANI, PROFESIONAL, TERPERCAYA" | Kartu tanda dilarang terakota di atas siluet perantara (ramah); penutup dengan sinar matahari. **Logo dihapus.** |

### Pemeriksaan v2
- Teks dicocokkan dengan kolom "Teks layar" naskah: tidak ada kata tambahan selain label yang diizinkan naskah (LANGKAH 1, PENJUAL/PEMBELI, JUAL BELI/WARIS/HIBAH, CONTOH, catatan sumber, tagline). Tanpa jangka waktu, biaya/"Rp", nomor peraturan, data pribadi, wajah, logo PPAT/notaris. Semua dokumen berstempel CONTOH. Kartu 8f tanpa centang dan tanpa kesan "lengkap".
- Zona aman: ±55 frame diperiksa dengan lapisan zona aman atau garis batas, termasuk frame transisi (masuk adegan 2, *zoom* adegan 4, papan naik/turun, peralihan suasana, pergantian frasa 12 dan 13). Dua masalah transisi ditemukan dan diperbaiki: kartu sertipikat adegan 2 yang sempat masuk dari bawah y 1570, dan judul adegan 4 / papan berkas yang sempat terdorong ke 0–250 px saat keluar. Hasil akhir: tidak ada teks di 0–250 px atau 1570–1920 px. Teks utama di x 60–930.
- Keterbacaan di ponsel: judul slab 84–250 px dengan garis tepi + bayangan cokelat tinta sehingga terbaca di langit siang maupun senja; teks di papan/kartu berwarna gelap di atas kertas krem; pil dan bar biru pekat dengan teks putih/krem; catatan sumber 33 px. Tekstur dibuat halus agar tidak mengganggu huruf.
- `npx tsc` dan `eslint` lulus. Hasil `ffprobe`: 1080×1920, 30 fps, 1.350 frame, 45,000 detik, tanpa trek audio.

### PERLU DICEK (gaya v2)
1. **Warna pendamping usulan** (krem, cokelat tinta, kuning, terakota, hijau, tan, palet lanskap senja/siang). `identitas-visual.md` masih `[ISI]`. Hanya biru `#1800AD` yang warna resmi.
2. **Huruf**: Alfa Slab One + Inter (OFL) masih pengganti huruf brand kit.
3. **Gaya ilustrasi** (poster vintage/paper-cut, lanskap sungai generik) sebagai gaya kantor: konfirmasi Humas, karena `identitas-visual.md` masih `[ISI]` untuk gaya ilustrasi.
4. **Tanpa logo**: sesuai permintaan Humas. Pastikan ini juga keputusan untuk unggahan akhir (identitas kantor hanya dari handle IG dan tagline).
5. **Ukuran berkas ±42,5 MB** karena tekstur. Masih wajar untuk diunggah; bila perlu lebih kecil, render ulang dengan `--crf=22`.
6. Butir sebelumnya tetap berlaku: musik/SFX berlisensi untuk keempat platform (video masih tanpa audio), kepanjangan PPAT tidak ditampilkan, siapa yang mengajukan pendaftaran, kebaruan syarat (Buku Pintar 2010) dan persyaratan umum, pesan "tanpa calo", tanggal tayang, uji tonton di ponsel dengan UI platform menyala.

Tidak ada unggahan, penjadwalan, atau commit yang dilakukan.
