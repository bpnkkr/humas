// Identitas visual: lihat pengetahuan/identitas-visual.md
// Warna utama resmi: #1800AD. Abu-abu netral = usulan (PERLU DICEK Humas, warna pendamping masih [ISI]).
export const BLUE = "#1800AD";
export const WHITE = "#FFFFFF";
export const BLUE_TINT = "rgba(24, 0, 173, 0.08)";
export const BLUE_SOFT = "rgba(24, 0, 173, 0.18)";

// ---- Gaya v2 (poster vintage / paper-cut, mengikuti referensi Humas) ----
// Semua warna di bawah ini USULAN pendamping biru #1800AD (PERLU DICEK Humas;
// warna pendamping di identitas-visual.md masih [ISI]).
export const CREAM = "#F3E6C8"; // krem: judul, awan, kertas
export const PAPER = "#F7EDD6"; // kertas kartu/papan
export const PAPER_DARK = "#E6D3AE"; // kertas tua (tepi, bayangan)
export const INK = "#3A2418"; // cokelat tinta: bingkai, bayangan judul, teks di kertas
export const YELLOW = "#F5C342"; // kuning sorot (kata kunci, papan tanda)
export const TERRA = "#B5432E"; // terakota: stempel CONTOH, coret
export const GREEN = "#5F8A55"; // hijau daun/bukit
export const GRAY = "#B7A585"; // garis isi dokumen (tan netral, usulan)

// Huruf: Alfa Slab One (SIL OFL 1.1) untuk judul; Inter (SIL OFL 1.1) untuk label & subtitle.
export const FONT = "Inter";
export const SLAB = "Alfa Slab One";

export const FPS = 30;
export const W = 1080;
export const H = 1920;

// Zona aman (naskah + spesifikasi-platform.md)
export const SAFE_TOP = 250; // 0–250 px bebas teks
export const SAFE_BOTTOM = 1570; // 1570–1920 px bebas teks
export const LEFT = 60; // margin kiri
export const RIGHT = 930; // batas kanan teks (kolom tombol platform)
export const TEXT_W = RIGHT - LEFT; // 870

// Timecode adegan (detik) — persis tabel storyboard naskah.md
export const SCENES = [
  { id: "s01", start: 0, end: 1.5 },
  { id: "s02", start: 1.5, end: 3 },
  { id: "s03", start: 3, end: 6.5 },
  { id: "s04", start: 6.5, end: 9 },
  { id: "s05", start: 9, end: 11 },
  { id: "s06", start: 11, end: 13 },
  { id: "s07", start: 13, end: 14.5 },
  { id: "s08a", start: 14.5, end: 16.5 },
  { id: "s08b", start: 16.5, end: 18.5 },
  { id: "s08c", start: 18.5, end: 21 },
  { id: "s08d", start: 21, end: 23 },
  { id: "s08e", start: 23, end: 26.5 },
  { id: "s08f", start: 26.5, end: 28.5 },
  { id: "s09", start: 28.5, end: 31 },
  { id: "s10", start: 31, end: 34.5 },
  { id: "s11", start: 34.5, end: 36.5 },
  { id: "s12", start: 36.5, end: 40.5 },
  { id: "s13", start: 40.5, end: 45 },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

export const sec = (s: number) => Math.round(s * FPS);
export const TOTAL_FRAMES = sec(45);
