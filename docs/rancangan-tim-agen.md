# Rancangan Tim AI Agent — Humas Kantor Pertanahan Kabupaten Kubu Raya

Tanggal: 2026-12-14

## Tujuan
Tim Humas bisa rutin menerbitkan konten informatif pertanahan yang **akurat** dan **mudah dipahami warga**
di Instagram, TikTok, Facebook, dan YouTube, tanpa mengerjakan semuanya dari nol.
Cukup satu permintaan ("buat 3 konten soal cek sertifikat elektronik"), dan hasilnya satu paket siap tinjau.

## Sasaran
- Format yang dilayani: foto (caption), desain grafis/carousel, poster, motion grafis, video landscape (YouTube), video reels (IG/TikTok/FB/Shorts).
- Setiap klaim regulasi, biaya, dan syarat berkas diperiksa oleh agen terpisah sebelum naskah dianggap selesai.
- Bahasa ramah warga, tidak kaku birokratis, tetap sopan sebagai instansi pemerintah.

## Bukan sasaran
- Tidak memposting otomatis. Keputusan tayang tetap di tangan Humas.
- Tidak menggantikan verifikasi resmi oleh pejabat/seksi teknis terkait.

## Yang dianggap gagal (walau secara teknis jalan)
- Konten memuat angka biaya, syarat, atau dasar hukum yang dikarang/tidak dapat dirujuk.
- Konten memuat data pribadi warga (NIK, nomor sertifikat, alamat persil) tanpa izin.
- Gaya visual tidak konsisten dengan identitas kantor.

## Pendekatan (dipilih: A)
- **A. Tim agen Claude Code di repositori GitHub** — dipilih. Benar-benar multi-agen, pemeriksa regulasi independen, bisa memakai Canva/Remotion/skill media sosial, mudah diperbarui.
- B. Satu Project di claude.ai — paling mudah, tapi hanya satu asisten bergantian peran.
- C. Plugin organisasi — paling rapi untuk tim besar; jadi langkah lanjutan setelah A terbukti.

## Susunan tim
Sesi utama Claude berperan sebagai **Koordinator (Pemimpin Redaksi)**, diatur oleh `CLAUDE.md`.
Koordinator memecah permintaan dan memanggil agen spesialis (`.claude/agents/`):

| Agen | Tugas |
|---|---|
| perencana-konten | Kalender bulanan, pilar konten, ide topik, momen (hari besar, Hari Agraria 24 Sep, program PTSL) |
| penulis-video | Naskah reels vertikal & video landscape YouTube: hook, storyboard, arahan shot, teks layar |
| penulis-grafis | Isi poster, carousel, infografis, caption foto kegiatan |
| pemeriksa-regulasi | Cek setiap angka/syarat/dasar hukum; tandai **PERLU DICEK** bila tak bisa dirujuk; tidak menulis ulang konten |
| desainer-grafis | Draf poster/carousel/grafis di Canva sesuai identitas visual |
| desainer-motion | Rancangan motion grafis (adegan, durasi, teks bergerak); eksekusi di Canva atau Remotion |
| editor-akhir | Gaya bahasa, konsistensi, ukuran per platform, caption & tagar per platform, checklist siap unggah |

Alur standar: perencana (bila perlu) → penulis → pemeriksa-regulasi → (revisi penulis) → desainer → editor-akhir → diserahkan ke Humas.

## Basis pengetahuan (`pengetahuan/`)
- `profil-kantor.md` — alamat, jam layanan, kontak, akun media sosial (**diisi Humas**)
- `identitas-visual.md` — warna, logo, font, aturan penggunaan logo (**diisi Humas**)
- `layanan-dan-regulasi.md` — daftar layanan & rujukan dasar hukum, tiap butir berstatus terverifikasi/belum
- `gaya-bahasa.md` — sapaan, istilah baku vs istilah warga, larangan
- `spesifikasi-platform.md` — rasio, durasi, batas caption per platform

## Keluaran
Setiap paket konten disimpan di `konten/YYYY-MM/<judul-singkat>/`:
`brief.md`, `naskah.md`, `cek-fakta.md`, `caption.md` (per platform), `desain.md` (link Canva / berkas render), `checklist.md`.

## Keputusan yang saya ambil (bisa dikoreksi)
- Koordinator = sesi utama, bukan agen terpisah, karena agen spesialis tidak bisa memanggil agen lain.
- Unggah via Posty hanya setelah persetujuan eksplisit Humas per unggahan.
- Isian khusus kantor (alamat, warna, kontak) dibuat sebagai templat bertanda `[ISI]`, bukan dikarang.

## Diserahkan ke pembangun
Isi instruksi rinci tiap agen, templat berkas keluaran, dan contoh satu paket konten uji.
