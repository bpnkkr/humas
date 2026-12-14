import React from "react";
import { Img, staticFile } from "remotion";
import { BLUE, BLUE_TINT, FONT, GRAY, WHITE } from "./brand";

// Ikon datar sederhana. Semua dokumen memakai stempel "CONTOH" dan tidak memuat
// nomor, nama, foto, barcode, lambang negara, atau tata letak dokumen asli.

type IconProps = { size?: number; c?: string; bg?: string; style?: React.CSSProperties };

// ---------- Stempel CONTOH (HTML agar selalu tajam & terbaca) ----------
export const Contoh: React.FC<{ fontSize: number; c?: string; bg?: string; top?: string }> = ({
  fontSize,
  c = BLUE,
  bg = WHITE,
  top = "50%",
}) => (
  <div
    style={{
      position: "absolute",
      left: "50%",
      top,
      transform: "translate(-50%, -50%) rotate(-12deg)",
      border: `${Math.max(3, fontSize * 0.14)}px solid ${c}`,
      color: c,
      background: bg,
      fontFamily: FONT,
      fontWeight: 900,
      fontSize,
      letterSpacing: fontSize * 0.08,
      lineHeight: 1,
      padding: `${fontSize * 0.22}px ${fontSize * 0.4}px`,
      borderRadius: fontSize * 0.2,
      whiteSpace: "nowrap",
    }}
  >
    CONTOH
  </div>
);

const Box: React.FC<{ w: number; h: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  w,
  h,
  style,
  children,
}) => <div style={{ position: "relative", width: w, height: h, ...style }}>{children}</div>;

// ---------- Dokumen generik (kertas + garis isi) ----------
const Paper: React.FC<{ c: string; bg: string; lines?: number; header?: boolean; emblem?: boolean }> = ({
  c,
  bg,
  lines = 4,
  header,
  emblem,
}) => (
  <svg viewBox="0 0 100 130" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
    <path d="M6 4 H72 L94 26 V126 H6 Z" fill={bg} stroke={c} strokeWidth={4} strokeLinejoin="round" />
    <path d="M72 4 V26 H94" fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" />
    {header ? <rect x={16} y={14} width={46} height={8} rx={3} fill={c} /> : null}
    {emblem ? <circle cx={50} cy={44} r={9} fill="none" stroke={c} strokeWidth={3} /> : null}
    {Array.from({ length: lines }).map((_, i) => (
      <rect key={i} x={16} y={(emblem ? 64 : 36) + i * 14} width={i % 2 ? 52 : 68} height={5} rx={2.5} fill={GRAY} />
    ))}
  </svg>
);

export const Sertipikat: React.FC<IconProps> = ({ size = 200, c = BLUE, bg = WHITE, style }) => (
  <Box w={size} h={size * 1.3} style={style}>
    <Paper c={c} bg={bg} header emblem lines={4} />
    <Contoh fontSize={Math.max(22, size * 0.17)} c={c} bg={bg} top="62%" />
  </Box>
);

export const Akta: React.FC<IconProps & { title?: boolean; stampTop?: string }> = ({
  size = 200,
  c = BLUE,
  bg = WHITE,
  style,
  title = true,
  stampTop = "66%",
}) => (
  <Box w={size} h={size * 1.3} style={style}>
    <Paper c={c} bg={bg} lines={5} />
    {title ? (
      <div
        style={{
          position: "absolute",
          top: size * 0.1,
          left: size * 0.14,
          width: size * 0.56,
          fontFamily: FONT,
          fontWeight: 900,
          color: c,
          fontSize: size * 0.085,
          lineHeight: 1.05,
          background: bg,
        }}
      >
        AKTA JUAL BELI
      </div>
    ) : null}
    <Contoh fontSize={Math.max(22, size * 0.17)} c={c} bg={bg} top={stampTop} />
  </Box>
);

export const IzinDoc: React.FC<IconProps> = ({ size = 200, c = BLUE, bg = WHITE, style }) => (
  <Box w={size} h={size * 1.3} style={style}>
    <Paper c={c} bg={bg} lines={3} header />
    <svg viewBox="0 0 100 130" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <circle cx={70} cy={102} r={15} fill="none" stroke={c} strokeWidth={4} />
      <circle cx={70} cy={102} r={8} fill={c} opacity={0.35} />
    </svg>
    <Contoh fontSize={Math.max(22, size * 0.17)} c={c} bg={bg} top="56%" />
  </Box>
);

export const LembarPajak: React.FC<IconProps> = ({ size = 200, c = BLUE, bg = WHITE, style }) => (
  <Box w={size} h={size * 1.3} style={style}>
    <svg viewBox="0 0 100 130" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <rect x={6} y={4} width={88} height={122} rx={6} fill={bg} stroke={c} strokeWidth={4} />
      <rect x={6} y={4} width={88} height={20} rx={6} fill={c} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={16} y={38 + i * 20} width={40} height={5} rx={2.5} fill={GRAY} />
          <rect x={64} y={38 + i * 20} width={20} height={5} rx={2.5} fill={GRAY} />
        </g>
      ))}
    </svg>
    <Contoh fontSize={Math.max(22, size * 0.17)} c={c} bg={bg} top="62%" />
  </Box>
);

export const Kuitansi: React.FC<IconProps> = ({ size = 200, c = BLUE, bg = WHITE, style }) => (
  <Box w={size} h={size * 1.3} style={style}>
    <svg viewBox="0 0 100 130" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <path
        d="M10 4 H90 V118 L82 126 L74 118 L66 126 L58 118 L50 126 L42 118 L34 126 L26 118 L18 126 L10 118 Z"
        fill={bg}
        stroke={c}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect x={22} y={16} width={56} height={8} rx={3} fill={c} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={22} y={36 + i * 14} width={i === 1 ? 40 : 56} height={5} rx={2.5} fill={GRAY} />
      ))}
      <rect x={22} y={92} width={56} height={4} rx={2} fill={c} />
    </svg>
    <Contoh fontSize={Math.max(22, size * 0.17)} c={c} bg={bg} top="58%" />
  </Box>
);

// Kartu identitas: tanpa foto, nama, nomor — hanya garis abu-abu
export const KartuId: React.FC<IconProps> = ({ size = 240, c = BLUE, bg = WHITE, style }) => (
  <Box w={size} h={size * 0.63} style={style}>
    <svg viewBox="0 0 160 100" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <rect x={4} y={4} width={152} height={92} rx={10} fill={bg} stroke={c} strokeWidth={4} />
      <rect x={4} y={4} width={152} height={18} rx={8} fill={c} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={16} y={34 + i * 14} width={i % 2 ? 90 : 120} height={5} rx={2.5} fill={GRAY} />
      ))}
    </svg>
    <Contoh fontSize={Math.max(20, size * 0.11)} c={c} bg={bg} top="64%" />
  </Box>
);

// ---------- Ikon non-dokumen ----------
export const Rumah: React.FC<IconProps> = ({ size = 300, c = WHITE, bg = BLUE, style }) => (
  <svg viewBox="0 0 200 160" width={size} height={size * 0.8} style={style}>
    {/* bidang tanah */}
    <path d="M10 130 L60 100 H190 L140 130 Z" fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" strokeDasharray="10 8" />
    {/* rumah */}
    <path d="M70 112 V66 L105 36 L140 66 V112 Z" fill={c} />
    <rect x={96} y={84} width={18} height={28} rx={2} fill={bg} />
    <path d="M62 70 L105 30 L148 70" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Orang: React.FC<IconProps> = ({ size = 160, c = BLUE, style }) => (
  <svg viewBox="0 0 100 140" width={size} height={size * 1.4} style={style}>
    <circle cx={50} cy={30} r={22} fill={c} />
    <path d="M10 136 V104 C10 78 28 62 50 62 C72 62 90 78 90 104 V136 Z" fill={c} />
  </svg>
);

export const OrangDuduk: React.FC<IconProps & { flip?: boolean }> = ({ size = 150, c = BLUE, style, flip }) => (
  <svg viewBox="0 0 100 120" width={size} height={size * 1.2} style={{ ...style, transform: flip ? "scaleX(-1)" : undefined }}>
    <circle cx={44} cy={22} r={18} fill={c} />
    <path d="M18 92 V70 C18 52 30 44 44 44 C58 44 70 52 70 70 V92 Z" fill={c} />
    <rect x={10} y={92} width={66} height={10} rx={5} fill={c} opacity={0.5} />
  </svg>
);

export const Meja: React.FC<IconProps> = ({ size = 600, c = BLUE, style }) => (
  <svg viewBox="0 0 300 80" width={size} height={size * 0.267} style={style}>
    <rect x={0} y={0} width={300} height={16} rx={6} fill={c} />
    <rect x={20} y={16} width={12} height={64} fill={c} />
    <rect x={268} y={16} width={12} height={64} fill={c} />
  </svg>
);

export const Pena: React.FC<IconProps> = ({ size = 120, c = BLUE, style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={style}>
    <path d="M70 8 L92 30 L36 86 L10 92 L16 66 Z" fill={c} />
    <path d="M60 18 L82 40" stroke={WHITE} strokeWidth={5} />
  </svg>
);

export const MapBerkas: React.FC<IconProps & { open?: number }> = ({ size = 300, c = BLUE, bg = WHITE, style, open = 0 }) => (
  <svg viewBox="0 0 200 160" width={size} height={size * 0.8} style={style}>
    <path d="M10 30 Q10 20 20 20 H72 L88 36 H180 Q190 36 190 46 V140 Q190 150 180 150 H20 Q10 150 10 140 Z" fill={c} />
    <rect x={28} y={44 - open * 22} width={144} height={80} rx={6} fill={bg} />
    <path
      d={`M10 ${70 + open * 20} H190 V140 Q190 150 180 150 H20 Q10 150 10 140 Z`}
      fill={c}
      opacity={0.92}
    />
  </svg>
);

export const Checklist: React.FC<IconProps> = ({ size = 180, c = BLUE, bg = WHITE, style }) => (
  <svg viewBox="0 0 100 120" width={size} height={size * 1.2} style={style}>
    <rect x={6} y={10} width={88} height={106} rx={10} fill={c} />
    <rect x={32} y={2} width={36} height={16} rx={6} fill={c} stroke={bg} strokeWidth={4} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path d={`M20 ${42 + i * 24} l6 6 l12 -12`} fill="none" stroke={bg} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={46} y={38 + i * 24} width={36} height={6} rx={3} fill={bg} />
      </g>
    ))}
  </svg>
);

export const Centang: React.FC<IconProps & { p?: number }> = ({ size = 64, c = BLUE, bg = WHITE, style, p = 1 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} style={style}>
    <circle cx={32} cy={32} r={30} fill={c} />
    <path
      d="M18 33 L28 43 L47 22"
      fill="none"
      stroke={bg}
      strokeWidth={7}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={50}
      strokeDashoffset={50 * (1 - p)}
    />
  </svg>
);

export const Loket: React.FC<IconProps> = ({ size = 260, c = BLUE, bg = WHITE, style }) => (
  <svg viewBox="0 0 200 180" width={size} height={size * 0.9} style={style}>
    <rect x={20} y={10} width={160} height={30} rx={6} fill={c} />
    <rect x={30} y={40} width={140} height={90} fill={bg} stroke={c} strokeWidth={6} />
    <rect x={56} y={56} width={88} height={56} rx={4} fill={BLUE_TINT} stroke={c} strokeWidth={4} />
    <rect x={10} y={128} width={180} height={16} rx={4} fill={c} />
    <rect x={30} y={144} width={140} height={34} fill={c} opacity={0.85} />
  </svg>
);

export const Gelembung: React.FC<IconProps & { mark?: string }> = ({ size = 140, c = BLUE, bg = WHITE, style, mark = "?" }) => (
  <div style={{ position: "relative", width: size, height: size, ...style }}>
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ position: "absolute", inset: 0 }}>
      <path d="M50 6 C78 6 94 22 94 44 C94 66 78 82 50 82 C44 82 39 81 34 80 L14 94 L20 74 C10 66 6 56 6 44 C6 22 22 6 50 6 Z" fill={c} />
    </svg>
    <div
      style={{
        position: "absolute",
        inset: 0,
        bottom: size * 0.14,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: bg,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size * 0.5,
      }}
    >
      {mark}
    </div>
  </div>
);

export const Dilarang: React.FC<IconProps> = ({ size = 160, c = WHITE, style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={style}>
    <circle cx={50} cy={50} r={42} fill="none" stroke={c} strokeWidth={9} />
    <path d="M21 21 L79 79" stroke={c} strokeWidth={9} strokeLinecap="round" />
  </svg>
);

export const PanahPutar: React.FC<IconProps> = ({ size = 120, c = WHITE, style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={style}>
    <path d="M80 40 A32 32 0 0 0 22 32" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
    <path d="M14 18 L20 36 L38 30" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 60 A32 32 0 0 0 78 68" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
    <path d="M86 82 L80 64 L62 70" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Panah: React.FC<IconProps & { p?: number }> = ({ size = 300, c = BLUE, style, p = 1 }) => (
  <svg viewBox="0 0 200 40" width={size} height={size * 0.2} style={style}>
    <path d="M6 20 H180" stroke={c} strokeWidth={8} strokeLinecap="round" strokeDasharray={180} strokeDashoffset={180 * (1 - p)} />
    <path d="M164 6 L186 20 L164 34" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.9 ? 1 : 0} />
  </svg>
);

// Placeholder logo: logo resmi (brand kit kAFl3HHFylk / aset MAHdrOvlSyQ) belum tersedia
// dalam resolusi layak. JANGAN diganti gambar ulang logo — pasang berkas resmi dari Humas.
export const LogoPlaceholder: React.FC<{ w: number; h: number; c?: string; style?: React.CSSProperties }> = ({
  w,
  h,
  c = WHITE,
  style,
}) => (
  <div
    style={{
      width: w,
      height: h,
      border: `4px dashed ${c}`,
      borderRadius: 14,
      color: c,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: Math.min(44, h * 0.4),
      letterSpacing: 6,
      ...style,
    }}
  >
    LOGO
  </div>
);

// Logo resmi dari Humas (public/logo.png, PNG transparan, rasio 1856:626). Tidak digambar ulang,
// proporsi tidak diubah. Teks logo berwarna hitam, jadi di atas latar biru diberi pelat putih.
export const LogoResmi: React.FC<{ w: number; pad?: number; style?: React.CSSProperties }> = ({ w, pad = 22, style }) => (
  <div style={{ background: WHITE, borderRadius: 24, padding: `${pad}px ${pad * 1.3}px`, display: "inline-block", ...style }}>
    <Img src={staticFile("logo.png")} style={{ width: w, height: (w * 626) / 1856, display: "block" }} />
  </div>
);
