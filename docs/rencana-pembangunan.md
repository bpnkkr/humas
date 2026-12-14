# Rencana Pembangunan Tim Agen Humas Kantah Kubu Raya

**Goal:** Membangun tim agen Claude Code (koordinator + 7 spesialis) dan basis pengetahuan untuk produksi konten pertanahan.
**Architecture:** `CLAUDE.md` menjadikan sesi utama Koordinator; spesialis di `.claude/agents/*.md`; pengetahuan di `pengetahuan/`; keluaran di `konten/`.
**Tech:** Markdown + frontmatter YAML Claude Code subagent; validator Python 3 (stdlib) di `tools/validasi.py`.
**Spec:** `docs/rancangan-tim-agen.md`

## Global Constraints
- Tidak ada posting otomatis; unggah hanya dengan persetujuan eksplisit Humas per unggahan.
- Klaim biaya/syarat/dasar hukum tanpa rujukan wajib ditandai `PERLU DICEK`.
- Tidak memuat data pribadi warga (NIK, nomor sertifikat, alamat persil).
- Data khusus kantor yang belum diketahui ditulis `[ISI]`, tidak dikarang.

## Review Focus
- Agen dipanggil tanpa folder paket → agen membuat `konten/YYYY-MM/<slug>/` sendiri.
- Permintaan menyebut biaya PNBP → pemeriksa wajib minta rujukan, bukan menebak.
- Foto kegiatan memuat wajah warga → editor mengingatkan izin/persetujuan.
- Permintaan "langsung posting" → koordinator meminta persetujuan dulu.
- Berkas pengetahuan masih `[ISI]` → koordinator memberi tahu Humas apa yang kosong.

### Task 1: Validator
- Create `tools/validasi.py`: cek 7 agen ada dengan frontmatter `name` (= nama berkas), `description`, `tools`; cek 5 berkas pengetahuan + `CLAUDE.md` ada; cek tiap agen menyebut aturan `PERLU DICEK` atau data pribadi bila relevan. Exit 0 = lulus.
- Jalankan → gagal (belum ada berkas).

### Task 2: Agen + CLAUDE.md + pengetahuan + templat
- Buat semua berkas; jalankan `python3 tools/validasi.py` → `LULUS`.

### Task 3: Uji coba satu paket konten
- Jalankan alur penuh untuk topik "Cara cek sertifikat elektronik"; simpan di `konten/2026-12/cek-sertifikat-elektronik/`.

### Task 4: Simpan ke GitHub
- `git init`, commit; push setelah repositori tersedia.
