---
name: motion-poster-vintage
description: Gaya motion grafis Humas Kantah Kubu Raya "poster vintage / paper-cut" (Remotion, 9:16) — lanskap berlapis bertekstur kain, judul slab krem, label biru #1800AD, kartu kertas berstempel CONTOH, pil subtitle. Pakai saat Humas meminta motion grafis/reels edukasi bergaya poster vintage, "gaya seperti video balik nama", atau menyebut gaya referensi ini.
---

# Motion grafis gaya poster vintage (Humas Kantah Kubu Raya)

Gaya ini disetujui Humas pada 14-12-2026 untuk motion grafis edukasi layanan. Contoh jadinya ada di
`konten/2026-12/syarat-balik-nama-motion/`: hasil render di `syarat-balik-nama-motion.mp4` dan gambar pratinjau di `pratinjau/`.
Templat proyek Remotion yang siap disalin ada di `templat-remotion/` (folder skill ini).

## Kapan dipakai
- Humas meminta motion grafis atau reels 9:16 berupa teks kinetik dan ilustrasi, tanpa syuting.
- Humas menyebut "gaya poster", "gaya vintage", "seperti video balik nama", atau mengirim referensi bergaya serupa.
- Jangan dipakai untuk video yang berisi rekaman kegiatan atau narasumber. Gunakan arahan penulis-video seperti biasa.

## Ciri gaya (wajib dijaga)
| Unsur | Ketentuan | Komponen (`src/style.tsx`) |
|---|---|---|
| Latar | Satu lanskap berlapis untuk seluruh video: bukit bergelombang, sungai dengan garis pantulan, awan krem, matahari, pohon kelapa, perahu layar, dengan parallax/drift pelan. Bernuansa Kalimantan, **tanpa landmark nyata**. | `Landscape` |
| Suasana | Senja hangat untuk pembuka, ringkasan, dan penutup; langit biru siang untuk penjelasan dan daftar berkas. Ringkasan dan penutup memakai sinar matahari (sunburst). | `moodAt`, `raysAt` (garis waktu frame) |
| Tekstur | Pola kain/linen dan vignette di atas semua lapisan | `Texture` (`public/linen.png`) |
| Judul | Huruf slab tebal warna krem dengan tepi dan bayangan cokelat tinta; huruf kapital | `SlabTitle` |
| Label | Bar biru `#1800AD` dengan teks kapital berjarak huruf lebar, di bawah judul | `LabelBar` |
| Kata kunci | Papan kuning miring | `Sign` |
| Penanda | Pita/tag miring (mis. PENJUAL, LANGKAH 1) | `Tag` |
| Dokumen | Kartu kertas miring berbingkai, bayangan, dan stempel **CONTOH** | `StampCard` + ikon `src/icons.tsx` |
| Subtitle | Pil biru `#1800AD`, teks putih, satu kata kunci kuning | `Pill`, `Hi` |

Palet (`src/brand.ts`):
- Warna resmi: biru `#1800AD`.
- Warna usulan, masih **PERLU DICEK** selama warna pendamping di `pengetahuan/identitas-visual.md` masih `[ISI]`: krem `#F3E6C8`, kertas `#F7EDD6`, cokelat tinta `#3A2418`, kuning `#F5C342`, terakota `#B5432E`, hijau `#5F8A55`, tan `#B7A585`.

Huruf: Alfa Slab One untuk judul dan Inter untuk isi. Keduanya berlisensi SIL OFL 1.1, berkas dan lisensinya ada di `public/fonts/`.

## Aturan kantor yang tetap berlaku
- **Tanpa logo kantor** di video bergaya ini (keputusan Humas 14-12-2026). Logo arsip `aset/logo-kantah-kubu-raya.png` hanya dipakai bila Humas memintanya untuk konten tertentu.
- Teks layar harus **persis** seperti storyboard `naskah.md` yang sudah lolos `cek-fakta.md`. Kalimat boleh dipecah menjadi judul, papan, label, dan pil, asalkan kata-katanya diambil utuh dari adegan itu dan tidak ada kata baru.
- Tidak boleh ada jangka waktu layanan, angka biaya/"Rp", nomor peraturan, data pribadi, atau wajah warga (siluet saja). Semua dokumen berstempel CONTOH tanpa nomor, nama, atau foto.
- Daftar berkas tidak boleh terkesan sudah lengkap: tanpa angka atau total pada penanda, tanpa kata atau visual "lengkap". Kartu ajakan "tanyakan di loket" tidak boleh berbentuk kartu berkas.
- Zona aman 1080×1920: 0–250 px atas dan 1570–1920 px bawah bebas teks; teks utama di x 60–930. Gunakan prop `showSafeZone` untuk memeriksanya.
- Kanal ajakan hanya `IG @kantahkabkuburaya`. Tagline: "Melayani, Profesional, Terpercaya".
- Tanpa audio kecuali ada trek yang lisensinya berlaku untuk Instagram, TikTok, Facebook, dan YouTube.
- Jangan meniru isi, karakter, atau handle akun video referensi. Yang ditiru hanya gaya umumnya.

## Langkah kerja
1. Pastikan paket konten punya `naskah.md` dengan storyboard (timecode dan teks layar) dan `cek-fakta.md` berkesimpulan LAYAK LANJUT.
2. Salin templat ke paket, tanpa `node_modules`:
   ```bash
   mkdir -p konten/<YYYY-MM>/<judul>/remotion
   cp -r .claude/skills/motion-poster-vintage/templat-remotion/. konten/<YYYY-MM>/<judul>/remotion/
   cd konten/<YYYY-MM>/<judul>/remotion && npm install
   ```
3. Sesuaikan isi templat:
   - `package.json`: ganti `name`, `description`, dan nama berkas keluaran pada skrip `render` dan `stills` (`../<judul>.mp4`, `../pratinjau/*.png`), termasuk nomor frame pratinjaunya.
   - `src/brand.ts`: ganti `SCENES` sesuai timecode storyboard dan `TOTAL_FRAMES` sesuai durasi.
   - `src/style.tsx`: geser garis waktu `moodAt` dan `raysAt` (dalam frame) agar senja dan siang jatuh pada bagian yang tepat.
   - `src/Scenes.tsx`: tulis ulang komponen per adegan. Komponen `S01`–`S13` yang ada adalah contoh pola untuk hook, penjelasan, langkah, papan berkas, ringkasan bernomor, dan penutup ajakan. Hapus yang tidak dipakai.
   - `src/Video.tsx`: perbarui pemetaan `MAP` dan lapisan khusus (mis. `PapanBerkas`, `CatatanSumber`).
   - `src/Root.tsx`: ganti id dan nama komposisi bila perlu.
4. Render. Bila unduhan Chrome Headless Shell diblokir, gunakan `--browser-executable=/usr/bin/google-chrome` (sudah ada di skrip templat).
   ```bash
   npm run lint && npm run render && npm run stills
   ```
5. Periksa sendiri ±15 frame atau lebih, termasuk frame transisi, dengan `--props='{"showSafeZone":true}'`. Periksa keterbacaan judul di atas langit siang dan senja, serta teks pada kartu kertas.
6. Tulis `desain.md`: alat, lokasi berkas, cara render ulang, keputusan per adegan, dan PERLU DICEK (palet usulan, huruf, musik, uji tonton di ponsel).
7. Jangan mengunggah atau menjadwalkan unggahan. Jangan meng-commit `node_modules` (sudah ada di `.gitignore` templat).

## Catatan teknis
- Ukuran MP4 cukup besar karena tekstur kain (±42 MB untuk 45 detik dengan CRF 18). Bila perlu lebih kecil, render dengan `--crf=22`.
- Remotion 4.0.549, React 19, Node ≥ 20.19.
