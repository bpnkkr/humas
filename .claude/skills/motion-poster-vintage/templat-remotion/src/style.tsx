// Gaya v2: poster vintage / paper-cut (mengikuti video referensi gaya dari Humas).
// Lanskap berlapis generik bernuansa sungai Kalimantan (tanpa landmark nyata), tekstur linen,
// judul slab krem beremboss, bar label biru #1800AD, papan tanda kuning, kartu prangko, pil subtitle.
import React from "react";
import { AbsoluteFill, Img, interpolate, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { clamp } from "./anim";
import { BLUE, CREAM, FONT, INK, LEFT, PAPER, SLAB, TEXT_W, YELLOW } from "./brand";

// ---------------------------------------------------------------------
// Suasana (mood) lanskap: 0 = senja hangat, 1 = siang biru
// ---------------------------------------------------------------------
type Pal = {
  skyTop: string;
  skyBot: string;
  sun: string;
  cloud: string;
  cloudShade: string;
  h1: string;
  h2: string;
  h3: string;
  h4: string;
  waterTop: string;
  waterBot: string;
  line: string;
  leaf: string;
  trunk: string;
};

const SENJA: Pal = {
  skyTop: "#8A3E2E",
  skyBot: "#D8875A",
  sun: "#F6DDA4",
  cloud: "#EDCB9C",
  cloudShade: "#C68A63",
  h1: "#C79C98",
  h2: "#AC7D84",
  h3: "#8F6372",
  h4: "#6E4A5A",
  waterTop: "#AE6A53",
  waterBot: "#5A3C48",
  line: "#F3CFA6",
  leaf: "#4C7A4E",
  trunk: "#3E2A20",
};

const SIANG: Pal = {
  skyTop: "#3F78A8",
  skyBot: "#A8CADF",
  sun: "#FFF1C4",
  cloud: "#F6EEDC",
  cloudShade: "#CFC4AE",
  h1: "#B7C6CF",
  h2: "#98AEB4",
  h3: "#7E9E80",
  h4: "#5F8A55",
  waterTop: "#4C93A6",
  waterBot: "#28586E",
  line: "#E1F1F2",
  leaf: "#4C7A4E",
  trunk: "#3E2A20",
};

const mix = (m: number, a: Pal, b: Pal): Pal => {
  const o = {} as Pal;
  (Object.keys(a) as (keyof Pal)[]).forEach((k) => {
    o[k] = interpolateColors(m, [0, 1], [a[k], b[k]]);
  });
  return o;
};

// Garis waktu suasana (frame global). Senja: pembuka & ringkasan–penutup. Siang: penjelasan & berkas.
export const moodAt = (f: number) => interpolate(f, [84, 96, 922, 936], [0, 1, 1, 0], clamp);
// Sinar matahari (sunburst) untuk ringkasan & penutup
const raysAt = (f: number) =>
  Math.max(interpolate(f, [930, 946, 1026, 1040], [0, 1, 1, 0], clamp), interpolate(f, [1272, 1290], [0, 1], clamp));

// Pseudo-acak deterministik
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const HORIZON = 1180;

const hillPath = (base: number, amp: number, period: number, phase: number, sharp: number) => {
  let d = `M -260 ${HORIZON + 40} L -260 ${base}`;
  for (let x = -260; x <= 1340; x += 10) {
    const a = Math.abs(Math.sin(x / period + phase));
    const y = base - amp * (0.65 * Math.pow(a, sharp) + 0.35 * (0.5 + 0.5 * Math.sin(x / (period * 0.43) + phase * 1.7)));
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  d += ` L 1340 ${HORIZON + 40} Z`;
  return d;
};

const HILLS = [
  { d: hillPath(1010, 170, 120, 0.4, 0.7), k: "h1" as const, par: 0.15 },
  { d: hillPath(1070, 150, 95, 1.9, 0.9), k: "h2" as const, par: 0.3 },
  { d: hillPath(1120, 120, 80, 3.1, 1.1), k: "h3" as const, par: 0.5 },
  { d: hillPath(1165, 80, 64, 0.9, 1.3), k: "h4" as const, par: 0.8 },
];

const Cloud: React.FC<{ x: number; y: number; s: number; p: Pal }> = ({ x, y, s, p }) => {
  const shape = (
    <>
      <ellipse cx={60} cy={60} rx={60} ry={34} />
      <circle cx={120} cy={42} r={48} />
      <circle cx={190} cy={52} r={40} />
      <circle cx={240} cy={66} r={30} />
      <rect x={30} y={60} width={230} height={36} rx={18} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={p.cloudShade} transform="translate(10 12)">
        {shape}
      </g>
      <g fill={p.cloud}>{shape}</g>
      <rect x={34} y={86} width={226} height={8} rx={4} fill={p.cloudShade} opacity={0.6} />
    </g>
  );
};

const Palm: React.FC<{ x: number; top: number; h: number; lean: number; sway: number; p: Pal; flip?: boolean }> = ({
  x,
  top,
  h,
  lean,
  sway,
  p,
  flip,
}) => {
  const bx = x;
  const by = top + h;
  const tx = x + lean;
  const fr = [-160, -130, -100, -70, -40, -10, 20];
  return (
    <g transform={`rotate(${sway} ${bx} ${by})${flip ? ` translate(${2 * x} 0) scale(-1 1)` : ""}`}>
      <path d={`M ${bx} ${by} Q ${bx + lean * 0.2} ${top + h * 0.45} ${tx} ${top}`} stroke={p.trunk} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M ${bx + 3} ${by} Q ${bx + lean * 0.2 + 3} ${top + h * 0.45} ${tx + 3} ${top}`} stroke="#000" strokeOpacity={0.18} strokeWidth={4} fill="none" />
      {fr.map((a, i) => {
        const r = (a * Math.PI) / 180;
        const L = 150 - Math.abs(a + 70) * 0.35;
        const ex = tx + Math.cos(r) * L;
        const ey = top + Math.sin(r) * L * 0.55 + 40;
        const mx = tx + Math.cos(r) * L * 0.5;
        const my = top + Math.sin(r) * L * 0.5 - 12;
        return (
          <g key={i}>
            <path d={`M ${tx} ${top} Q ${mx} ${my - 18} ${ex} ${ey} Q ${mx} ${my + 14} ${tx} ${top} Z`} fill={i % 2 ? p.trunk : p.leaf} />
          </g>
        );
      })}
      <circle cx={tx - 6} cy={top + 10} r={12} fill={p.trunk} />
      <circle cx={tx + 10} cy={top + 12} r={11} fill={p.trunk} />
    </g>
  );
};

const Boat: React.FC<{ x: number; y: number; p: Pal }> = ({ x, y, p }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M60 0 L60 104 L4 104 Z" fill={p.cloud} />
    <path d="M70 18 L70 104 L118 104 Z" fill={p.cloud} />
    <path d="M60 0 L60 104" stroke={INK} strokeWidth={3} />
    <path d="M70 18 L70 104" stroke={INK} strokeWidth={3} />
    <path d="M-10 108 H134 L120 128 H6 Z" fill="#7A3A28" />
    <path d="M-4 112 H128" stroke={INK} strokeWidth={3} opacity={0.5} />
  </g>
);

// Lanskap latar global (dipakai sepanjang video, gerak parallax pelan)
export const Landscape: React.FC = () => {
  const f = useCurrentFrame();
  const m = moodAt(f);
  const p = mix(m, SENJA, SIANG);
  const rays = raysAt(f);
  const sunX = interpolate(m, [0, 1], [560, 800]);
  const sunY = interpolate(m, [0, 1], [1040, 780]);
  const drift = f * 0.35;
  const sway = Math.sin(f / 38) * 1.6;
  const lines = Array.from({ length: 90 }).map((_, i) => {
    const y = HORIZON + 14 + Math.pow(rnd(i), 1.3) * 720;
    const nearSun = rnd(i + 500) < 0.55;
    const cx = nearSun ? sunX + (rnd(i + 900) - 0.5) * 300 : rnd(i + 900) * 1080;
    const len = 40 + rnd(i + 1300) * 180;
    return { y, cx, len, o: 0.18 + rnd(i + 1700) * 0.35, ph: rnd(i + 2100) * 6.28 };
  });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.skyTop} />
            <stop offset="1" stopColor={p.skyBot} />
          </linearGradient>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.waterTop} />
            <stop offset="1" stopColor={p.waterBot} />
          </linearGradient>
          <radialGradient id="glow">
            <stop offset="0" stopColor={p.sun} stopOpacity={0.55} />
            <stop offset="1" stopColor={p.sun} stopOpacity={0} />
          </radialGradient>
          <filter id="paper" x="-10%" y="-30%" width="120%" height="160%">
            <feDropShadow dx="0" dy="-4" stdDeviation="5" floodColor="#1a0d06" floodOpacity="0.28" />
          </filter>
        </defs>
        <rect x={0} y={0} width={1080} height={HORIZON + 10} fill="url(#sky)" />
        {/* sinar matahari */}
        {rays > 0 ? (
          <g opacity={rays * 0.42} transform={`rotate(${f * 0.08} ${sunX} ${sunY})`}>
            {Array.from({ length: 18 }).map((_, i) => {
              const a0 = (i / 18) * Math.PI * 2;
              const a1 = a0 + 0.13;
              const R = 2200;
              return (
                <path
                  key={i}
                  d={`M ${sunX} ${sunY} L ${sunX + Math.cos(a0) * R} ${sunY + Math.sin(a0) * R} L ${sunX + Math.cos(a1) * R} ${sunY + Math.sin(a1) * R} Z`}
                  fill={p.sun}
                />
              );
            })}
          </g>
        ) : null}
        <circle cx={sunX} cy={sunY} r={260} fill="url(#glow)" />
        <circle cx={sunX} cy={sunY} r={96} fill={p.sun} />
        {/* awan, drift pelan */}
        <Cloud x={((560 + drift * 0.6) % 1500) - 200} y={300} s={1.1} p={p} />
        <Cloud x={((-120 + drift * 0.9) % 1500) - 200} y={470} s={1.25} p={p} />
        <Cloud x={((900 + drift * 0.45) % 1500) - 200} y={700} s={0.75} p={p} />
        <Cloud x={((260 + drift * 0.7) % 1500) - 200} y={820} s={0.55} p={p} />
        {/* bukit berlapis (paper-cut), parallax */}
        {HILLS.map((h, i) => (
          <path key={i} d={h.d} fill={p[h.k]} filter="url(#paper)" transform={`translate(${Math.sin(f / 90) * 18 * h.par - f * 0.05 * h.par} 0)`} />
        ))}
        {/* sungai/air + pantulan */}
        <rect x={0} y={HORIZON} width={1080} height={1920 - HORIZON} fill="url(#water)" />
        <rect x={0} y={HORIZON} width={1080} height={6} fill="#000" opacity={0.15} />
        {lines.map((l, i) => (
          <rect
            key={i}
            x={l.cx - l.len / 2 + Math.sin(f / 14 + l.ph) * 8}
            y={l.y}
            width={l.len}
            height={3}
            rx={1.5}
            fill={p.line}
            opacity={l.o * (0.75 + 0.25 * Math.sin(f / 9 + l.ph))}
          />
        ))}
        <Boat x={150 + f * 0.12} y={1240 + Math.sin(f / 16) * 4} p={p} />
        {/* kelapa di tepi kiri & kanan */}
        <Palm x={40} top={760} h={1200} lean={10} sway={sway} p={p} />
        <Palm x={112} top={1150} h={820} lean={-14} sway={-sway * 0.8} p={p} />
        <Palm x={1040} top={1070} h={900} lean={-12} sway={sway * 0.9} p={p} flip />
      </svg>
    </AbsoluteFill>
  );
};

// Tekstur linen + vignette, di atas semua lapisan
export const Texture: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <Img src={staticFile("linen.png")} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, mixBlendMode: "overlay", opacity: 0.42 }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(25,12,6,0.42) 100%)" }} />
  </AbsoluteFill>
);

// ---------------------------------------------------------------------
// Tipografi & komponen
// ---------------------------------------------------------------------
const extrude = (n: number, c: string) =>
  Array.from({ length: n })
    .map((_, i) => `${(i + 1) * 0.5}px ${i + 1}px 0 ${c}`)
    .join(", ");

// Judul besar slab krem dengan emboss/bayangan. Rata tengah di zona teks (x 60–930).
export const SlabTitle: React.FC<{
  top: number;
  size: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  color?: string;
}> = ({ top, size, children, style, color = CREAM }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: LEFT,
      width: TEXT_W,
      textAlign: "center",
      fontFamily: SLAB,
      fontSize: size,
      lineHeight: 1.02,
      color,
      textTransform: "uppercase",
      WebkitTextStroke: `${Math.max(3, size * 0.035)}px ${INK}`,
      paintOrder: "stroke fill",
      textShadow: `${extrude(Math.round(size / 14), INK)}, 0 ${size * 0.14}px ${size * 0.2}px rgba(20,8,2,0.45)`,
      ...style,
    }}
  >
    {children}
  </div>
);

// Bar label gelap (biru kantor) dengan teks kapital berjarak lebar
export const LabelBar: React.FC<{ children: React.ReactNode; size?: number; spacing?: number; style?: React.CSSProperties }> = ({
  children,
  size = 38,
  spacing = 0.24,
  style,
}) => (
  <div style={{ display: "flex", justifyContent: "center", ...style }}>
    <div
      style={{
        background: BLUE,
        color: CREAM,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: size * spacing,
        textTransform: "uppercase",
        padding: `${size * 0.22}px ${size * 0.5}px ${size * 0.22}px ${size * (0.5 + spacing)}px`,
        lineHeight: 1.15,
        boxShadow: "0 6px 0 rgba(20,8,2,0.35)",
        textAlign: "center",
      }}
    >
      {children}
    </div>
  </div>
);

// Papan tanda kuning miring (kata kunci)
export const Sign: React.FC<{ children: React.ReactNode; size: number; rot?: number; style?: React.CSSProperties; bg?: string }> = ({
  children,
  size,
  rot = -3,
  style,
  bg = YELLOW,
}) => (
  <div style={{ display: "flex", justifyContent: "center", ...style }}>
    <div
      style={{
        background: bg,
        border: `6px solid ${INK}`,
        color: INK,
        fontFamily: SLAB,
        fontSize: size,
        lineHeight: 1.05,
        padding: `${size * 0.16}px ${size * 0.4}px ${size * 0.2}px`,
        transform: `rotate(${rot}deg)`,
        boxShadow: "10px 12px 0 rgba(20,8,2,0.38)",
        textAlign: "center",
      }}
    >
      {children}
    </div>
  </div>
);

// Label-pita miring ("tag")
export const Tag: React.FC<{ children: React.ReactNode; size?: number; rot?: number; style?: React.CSSProperties }> = ({
  children,
  size = 36,
  rot = -6,
  style,
}) => (
  <div
    style={{
      display: "inline-block",
      background: BLUE,
      color: YELLOW,
      border: `3px solid ${YELLOW}`,
      outline: `4px solid ${BLUE}`,
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: size,
      letterSpacing: size * 0.2,
      padding: `${size * 0.18}px ${size * 0.45}px ${size * 0.18}px ${size * 0.6}px`,
      transform: `rotate(${rot}deg)`,
      boxShadow: "6px 8px 0 rgba(20,8,2,0.4)",
      whiteSpace: "nowrap",
      lineHeight: 1.1,
      ...style,
    }}
  >
    {children}
  </div>
);

// Kartu kertas miring berbingkai (gaya prangko/foto)
export const StampCard: React.FC<{
  w: number;
  h: number;
  rot?: number;
  panel?: string;
  caption?: React.ReactNode;
  captionSize?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ w, h, rot = -4, panel = "#E9DABA", caption, captionSize = 44, children, style }) => (
  <div
    style={{
      width: w,
      background: PAPER,
      border: `4px solid ${INK}`,
      padding: 16,
      transform: `rotate(${rot}deg)`,
      boxShadow: "12px 16px 0 rgba(20,8,2,0.35)",
      position: "relative",
      ...style,
    }}
  >
    <div style={{ position: "absolute", inset: 7, border: `3px dashed ${INK}`, opacity: 0.55, pointerEvents: "none" }} />
    <div
      style={{
        height: h,
        background: panel,
        border: `3px solid ${INK}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
    {caption ? (
      <div style={{ fontFamily: SLAB, color: INK, fontSize: captionSize, textAlign: "center", lineHeight: 1.05, padding: "12px 4px 4px", textTransform: "uppercase" }}>
        {caption}
      </div>
    ) : null}
  </div>
);

// Pil subtitle bawah: biru kantor, teks putih, kata kunci kuning. Selalu di atas y 1570.
export const Pill: React.FC<{ children: React.ReactNode; top?: number; size?: number; style?: React.CSSProperties }> = ({
  children,
  top = 1390,
  size = 50,
  style,
}) => (
  <div style={{ position: "absolute", top, left: LEFT, width: TEXT_W, display: "flex", justifyContent: "center", ...style }}>
    <div
      style={{
        background: BLUE,
        color: "#FFFFFF",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.18,
        padding: `${size * 0.22}px ${size * 0.62}px ${size * 0.26}px`,
        clipPath: `polygon(${size * 0.32}px 0, 100% 0, calc(100% - ${size * 0.32}px) 50%, 100% 100%, 0 100%, ${size * 0.32}px 50%, 0 0)`,
        textAlign: "center",
        maxWidth: 840,
        boxShadow: "0 6px 0 rgba(20,8,2,0.35)",
      }}
    >
      {children}
    </div>
  </div>
);

export const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: YELLOW }}>{children}</span>;
