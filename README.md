# Tim AI Agent — Humas Kantor Pertanahan Kabupaten Kubu Raya

Tim agen Claude Code untuk memproduksi konten informatif pertanahan (Instagram, TikTok, Facebook, YouTube).

## Cara pakai
Buka repositori ini di Claude Code (web/desktop), lalu tulis permintaan, misalnya:
> Tim, buatkan carousel dan reels tentang cara cek sertifikat elektronik untuk minggu depan.

Koordinator akan menjalankan alur: penulis → pemeriksa regulasi → desainer → editor, dan menyimpan hasilnya di `konten/`.

## Isi dulu sebelum dipakai rutin
1. `pengetahuan/profil-kantor.md` — alamat, kontak, akun media sosial.
2. `pengetahuan/identitas-visual.md` — warna, huruf, logo (unggah logo ke Canva atau `aset/`).
3. `pengetahuan/layanan-dan-regulasi.md` — syarat, biaya, lama proses; ubah status ke `TERVERIFIKASI` setelah dicek.
4. `pengetahuan/gaya-bahasa.md` — sapaan dan tagar resmi.

## Struktur
- `CLAUDE.md` — instruksi Koordinator & aturan tegas
- `.claude/agents/` — 7 agen spesialis
- `pengetahuan/` — basis pengetahuan kantor
- `templat/` — templat brief & checklist
- `konten/` — hasil paket konten
- `tools/validasi.py` — cek struktur (`python3 tools/validasi.py`)
