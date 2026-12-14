import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, Mark, PopIn, Underline, useExit, usePop } from "./anim";
import { BLUE, BLUE_TINT, GRAY, LEFT, TEXT_W, WHITE } from "./brand";
import {
  Akta,
  Centang,
  Checklist,
  Dilarang,
  Gelembung,
  IzinDoc,
  KartuId,
  Kuitansi,
  LembarPajak,
  LogoPlaceholder,
  Loket,
  MapBerkas,
  Meja,
  Orang,
  OrangDuduk,
  Panah,
  PanahPutar,
  Pena,
  Rumah,
  Sertipikat,
} from "./icons";

// ---------- Tata letak dasar ----------
const Bg: React.FC<{ color: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({
  color,
  children,
  style,
}) => <AbsoluteFill style={{ background: color, ...style }}>{children}</AbsoluteFill>;

// Blok teks di zona teks utama (x 60–930)
const T: React.FC<{
  top: number;
  children: React.ReactNode;
  size: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
}> = ({ top, children, size, color = BLUE, weight = 800, style }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: LEFT,
      width: TEXT_W,
      fontSize: size,
      fontWeight: weight,
      color,
      lineHeight: 1.12,
      letterSpacing: -0.5,
      ...style,
    }}
  >
    {children}
  </div>
);

const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  x,
  y,
  children,
  style,
}) => <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>;

// =====================================================================
// 1 — 0:00–0:01.5  "Baru beli tanah?"
// =====================================================================
export const S01: React.FC = () => {
  const frame = useCurrentFrame();
  const s = usePop(0);
  const scale = 1.2 - 0.2 * s; // slam-in 120% → 100%, terbaca sejak frame 0
  const logoOp = interpolate(frame, [4, 18], [0, 1], clamp);
  const bounce = usePop(4);
  return (
    <Bg color={BLUE}>
      <At x={LEFT} y={300} style={{ opacity: logoOp }}>
        <LogoPlaceholder w={260} h={96} />
      </At>
      <T top={600} size={136} color={WHITE} weight={900} style={{ transform: `scale(${scale})`, transformOrigin: "left center" }}>
        Baru beli tanah?
      </T>
      <At x={290} y={1020} style={{ transform: `translateY(${(1 - bounce) * 120}px)`, opacity: Math.min(1, bounce * 2) }}>
        <Rumah size={460} />
      </At>
    </Bg>
  );
};

// =====================================================================
// 2 — 0:01.5–0:03  "Nama di sertipikat sudah ganti?"  (frame cover)
// =====================================================================
export const S02: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cert = usePop(2);
  const spin = interpolate(frame, [16, 38], [0, 360], clamp);
  const wipe = useExit(8);
  return (
    <Bg color={BLUE}>
      <T top={470} size={108} color={WHITE} weight={900}>
        Nama di sertipikat <Underline delay={8}>sudah ganti?</Underline>
      </T>
      <At x={200} y={930} style={{ transform: `translateY(${(1 - cert) * 500}px)` }}>
        <Sertipikat size={300} c={BLUE} bg={WHITE} />
      </At>
      <At x={600} y={900} style={{ transform: `rotate(${Math.sin(frame / 3) * 10}deg)` }}>
        <Gelembung size={170} c={WHITE} bg={BLUE} />
      </At>
      <At x={640} y={1140} style={{ transform: `rotate(${spin}deg)` }}>
        <PanahPutar size={170} c={WHITE} />
      </At>
      {/* wipe ke putih dari ikon panah */}
      <div
        style={{
          position: "absolute",
          left: 725 - 2400 * wipe,
          top: 1225 - 2400 * wipe,
          width: 4800 * wipe,
          height: 4800 * wipe,
          borderRadius: "50%",
          background: WHITE,
          display: frame > durationInFrames - 9 ? "block" : "none",
        }}
      />
    </Bg>
  );
};

// =====================================================================
// 3 — 0:03–0:06.5  "Balik nama (peralihan hak): catat pemilik baru di sertipikat"
// =====================================================================
export const S03: React.FC = () => {
  const frame = useCurrentFrame();
  const exit = useExit(10);
  const move = interpolate(frame, [28, 72], [0, 1], clamp);
  const ease = (1 - Math.cos(move * Math.PI)) / 2;
  return (
    <Bg color={WHITE}>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-1080 * exit * exit}px)` }}>
        <PopIn delay={0}>
          <T top={400} size={92} weight={900}>
            <Mark delay={4}>Balik nama</Mark> (peralihan hak):
          </T>
        </PopIn>
        <PopIn delay={12}>
          <T top={640} size={72} weight={700}>
            catat pemilik baru di sertipikat
          </T>
        </PopIn>
        <PopIn delay={8} style={{ position: "absolute", inset: 0 }}>
          <At x={110} y={1010}>
            <Orang size={170} />
          </At>
          <At x={720} y={1010}>
            <Orang size={170} />
          </At>
          <T top={1260} size={44} weight={700} style={{ left: 95, width: 200, textAlign: "center" }}>
            Penjual
          </T>
          <T top={1260} size={44} weight={700} style={{ left: 700, width: 210, textAlign: "center" }}>
            Pembeli
          </T>
          <At x={320} y={1150}>
            <Panah size={360} p={interpolate(frame, [20, 40], [0, 1], clamp)} />
          </At>
        </PopIn>
        <At x={130 + ease * 610} y={830} style={{ opacity: interpolate(frame, [14, 20], [0, 1], clamp) }}>
          <Sertipikat size={130} />
        </At>
      </div>
    </Bg>
  );
};

// =====================================================================
// 4 — 0:06.5–0:09  "Langkah awal: Akta Jual Beli (AJB)"
// =====================================================================
export const S04: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = useExit(10);
  const draw = interpolate(frame, [22, 52], [0, 1], clamp);
  const penX = 330 + draw * 190;
  const penY = 1222 + Math.sin(draw * 18) * 14;
  return (
    <Bg color={WHITE}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${1 + zoom * zoom * 1.6})`,
          transformOrigin: "440px 1080px",
          opacity: 1 - interpolate(zoom, [0.7, 1], [0, 1], clamp),
        }}
      >
        <PopIn delay={0}>
          <At x={LEFT} y={410}>
            <div
              style={{
                background: BLUE_TINT,
                color: BLUE,
                fontWeight: 900,
                fontSize: 40,
                letterSpacing: 4,
                padding: "10px 22px",
                borderRadius: 12,
              }}
            >
              LANGKAH 1
            </div>
          </At>
        </PopIn>
        <PopIn delay={3}>
          <T top={510} size={80} weight={700}>
            Langkah awal:
          </T>
        </PopIn>
        <PopIn delay={8}>
          <T top={610} size={100} weight={900}>
            Akta Jual Beli <Mark delay={14}>(AJB)</Mark>
          </T>
        </PopIn>
        <PopIn delay={10} dy={120}>
          <At x={300} y={900}>
            <Akta size={280} stampTop="48%" />
          </At>
        </PopIn>
        {/* coretan tanda tangan tanpa nama */}
        <svg style={{ position: "absolute", left: 0, top: 0 }} width={1080} height={1920}>
          <path
            d="M340 1222 c20 -30 30 -30 36 0 s20 30 34 -4 s22 -28 30 2 s20 26 36 -6 s24 -20 36 4 s18 16 30 -2"
            fill="none"
            stroke={BLUE}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={420}
            strokeDashoffset={420 * (1 - draw)}
          />
        </svg>
        <At x={penX} y={penY - 104} style={{ opacity: interpolate(frame, [16, 22], [0, 1], clamp) }}>
          <Pena size={110} />
        </At>
      </div>
    </Bg>
  );
};

// =====================================================================
// 5 — 0:09–0:11  "Dibuat di hadapan PPAT"
// (teks kecil kepanjangan PPAT opsional → TIDAK dipakai, PERLU DICEK)
// =====================================================================
export const S05: React.FC = () => (
  <Bg color={WHITE}>
    <PopIn delay={0}>
      <T top={480} size={104} weight={900}>
        Dibuat di hadapan <Mark delay={8}>PPAT</Mark>
      </T>
    </PopIn>
    <PopIn delay={6} dy={100} style={{ position: "absolute", inset: 0 }}>
      <At x={150} y={1066}>
        <OrangDuduk size={140} flip />
      </At>
      <At x={300} y={1066}>
        <OrangDuduk size={140} flip />
      </At>
      <At x={750} y={1066}>
        <OrangDuduk size={140} />
      </At>
      <At x={470} y={1078}>
        <Akta size={120} title={false} />
      </At>
      <At x={140} y={1230}>
        <Meja size={760} />
      </At>
    </PopIn>
  </Bg>
);

// =====================================================================
// 6 — 0:11–0:13  "AJB jadi dasar balik nama"
// =====================================================================
export const S06: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = usePop(2);
  const into = interpolate(frame, [18, 42], [0, 1], clamp);
  const open = useExit(10);
  return (
    <Bg color={WHITE}>
      <T top={400} size={220} weight={900} style={{ transform: `scale(${0.75 + 0.35 * grow})`, transformOrigin: "left center" }}>
        AJB
      </T>
      <PopIn delay={8}>
        <T top={680} size={92} weight={800}>
          jadi dasar balik nama
        </T>
      </PopIn>
      <At x={220 + into * 200} y={930 + into * 160} style={{ opacity: 1 - interpolate(into, [0.7, 1], [0, 1], clamp), transform: `scale(${1 - into * 0.4})` }}>
        <Akta size={160} title={false} />
      </At>
      <PopIn delay={6} style={{ position: "absolute", left: 330, top: 1040 }}>
        <MapBerkas size={380} open={open} />
      </PopIn>
    </Bg>
  );
};

// =====================================================================
// 7 — 0:13–0:14.5  "Siapkan berkas ini"
// =====================================================================
export const S07: React.FC = () => {
  const flip = useExit(8);
  return (
    <Bg color={WHITE}>
      <div style={{ position: "absolute", inset: 0, transform: `perspective(1600px) rotateY(${flip * 90}deg)`, transformOrigin: "495px 900px" }}>
        <PopIn delay={0}>
          <T top={500} size={108} weight={900}>
            Siapkan <Mark delay={5}>berkas</Mark> ini
          </T>
        </PopIn>
        <At x={170} y={960}>
          <MapBerkas size={380} open={1} />
        </At>
        <PopIn delay={6} dy={80} style={{ position: "absolute", left: 600, top: 900 }}>
          <Checklist size={220} />
        </PopIn>
      </div>
    </Bg>
  );
};

// Catatan sumber: tampil dari adegan 7 sampai 8f
export const CatatanSumber: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const op = interpolate(frame, [0, 8, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], clamp);
  return (
    <T top={1460} size={34} weight={600} style={{ opacity: op, letterSpacing: 0 }}>
      Sumber: Buku Pintar Pelayanan Kantah Kubu Raya
    </T>
  );
};

// =====================================================================
// 8a–8e — kartu berkas (tanpa label hitungan; penanda titik tanpa angka)
// =====================================================================
type Line = { text: string; sub?: string; delay: number };

const BerkasCard: React.FC<{
  lines: Line[];
  icons: React.ReactNode;
  dots: number; // jumlah titik penanda yang sudah muncul (tanpa total)
}> = ({ lines, icons, dots }) => {
  const frame = useCurrentFrame();
  const exit = useExit(8);
  const lastDot = usePop(2);
  return (
    <Bg color={WHITE}>
      {/* penanda kemajuan: titik bertambah, tanpa angka & tanpa total */}
      <div style={{ position: "absolute", top: 470, left: LEFT, display: "flex", gap: 16 }}>
        {Array.from({ length: dots }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              background: BLUE,
              opacity: i === dots - 1 ? 1 : 0.35,
              transform: i === dots - 1 ? `scale(${lastDot})` : undefined,
            }}
          />
        ))}
      </div>
      {/* tepi kartu sebelumnya (kesan tumpukan) */}
      {dots > 1 ? (
        <div style={{ position: "absolute", top: 530, left: LEFT + 40, width: TEXT_W - 80, height: 60, borderRadius: 36, border: `5px solid ${BLUE}`, opacity: 0.25 }} />
      ) : null}
      <div
        style={{
          position: "absolute",
          top: 550,
          left: LEFT,
          width: TEXT_W,
          transform: `translateY(${-exit * 300}px) scale(${1 - exit * 0.08})`,
          opacity: 1 - exit,
        }}
      >
        <PopIn delay={0} dy={220}>
          <div
            style={{
              background: WHITE,
              border: `6px solid ${BLUE}`,
              borderRadius: 40,
              padding: "44px 44px 52px",
              boxShadow: "0 18px 40px rgba(24,0,173,0.12)",
            }}
          >
            <div style={{ height: 250, display: "flex", alignItems: "center", justifyContent: "center", gap: 50 }}>{icons}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 30 }}>
              {lines.map((l, i) => {
                const op = interpolate(frame - l.delay, [0, 4], [0, 1], clamp);
                const tick = interpolate(frame - l.delay - 6, [0, 7], [0, 1], clamp);
                const s = usePopSafe(frame - l.delay);
                return (
                  <div key={i} style={{ display: "flex", gap: 26, alignItems: "flex-start", opacity: op, transform: `translateY(${(1 - s) * 40}px)` }}>
                    <Centang size={68} p={tick} style={{ flexShrink: 0, marginTop: 4 }} />
                    <div>
                      <div style={{ fontSize: 66, fontWeight: 900, color: BLUE, lineHeight: 1.1, letterSpacing: -0.5 }}>{l.text}</div>
                      {l.sub ? (
                        <div style={{ fontSize: 54, fontWeight: 600, fontStyle: "italic", color: BLUE, lineHeight: 1.15, marginTop: 8 }}>{l.sub}</div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </PopIn>
      </div>
    </Bg>
  );
};

// pegas tanpa hook (dipakai di dalam map)
const usePopSafe = (f: number) => {
  if (f <= 0) return 0;
  // aproksimasi pegas teredam dengan sedikit overshoot
  const t = f / 30;
  return 1 - Math.exp(-t * 14) * Math.cos(t * 22);
};

const IconPop: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => (
  <PopIn delay={delay} dy={50} style={{ transformOrigin: "center" }}>
    {children}
  </PopIn>
);

export const S08a: React.FC = () => (
  <BerkasCard
    dots={1}
    lines={[
      { text: "Sertipikat asli", delay: 4 },
      { text: "AJB dari PPAT", delay: 20 },
    ]}
    icons={
      <>
        <IconPop delay={4}>
          <Sertipikat size={170} />
        </IconPop>
        <IconPop delay={20}>
          <Akta size={170} title={false} />
        </IconPop>
      </>
    }
  />
);

export const S08b: React.FC = () => (
  <BerkasCard
    dots={2}
    lines={[{ text: "Fotokopi KTP penjual & pembeli", delay: 4 }]}
    icons={
      <IconPop delay={4}>
        <div style={{ position: "relative", width: 360, height: 230 }}>
          <KartuId size={280} style={{ position: "absolute", left: 0, top: 0, opacity: 0.55 }} />
          <KartuId size={280} style={{ position: "absolute", left: 80, top: 54 }} />
        </div>
      </IconPop>
    }
  />
);

export const S08c: React.FC = () => (
  <BerkasCard
    dots={3}
    lines={[{ text: "Izin pemindahan hak", sub: "(bila tercantum di sertipikat)", delay: 4 }]}
    icons={
      <IconPop delay={4}>
        <IzinDoc size={170} />
      </IconPop>
    }
  />
);

export const S08d: React.FC = () => (
  <BerkasCard
    dots={4}
    lines={[{ text: "Fotokopi SPPT PBB tahun berjalan", delay: 4 }]}
    icons={
      <IconPop delay={4}>
        <LembarPajak size={170} />
      </IconPop>
    }
  />
);

export const S08e: React.FC = () => (
  <BerkasCard
    dots={5}
    lines={[
      { text: "Bukti bayar BPHTB", delay: 4 },
      { text: "Bukti bayar PPh", sub: "(sesuai ketentuan)", delay: 49 },
    ]}
    icons={
      <>
        <IconPop delay={4}>
          <Kuitansi size={170} />
        </IconPop>
        <IconPop delay={49}>
          <Kuitansi size={170} />
        </IconPop>
      </>
    }
  />
);

// =====================================================================
// 8f — 0:26.5–0:28.5  "Persyaratan umum lain? Tanyakan di loket"
// Bukan kartu berkas: tanpa centang, tanpa penanda, tanpa kata "lengkap".
// =====================================================================
export const S08f: React.FC = () => {
  const out = useExit(10);
  return (
    <Bg color={WHITE}>
      <PopIn delay={0}>
        <T top={440} size={96} weight={900}>
          Persyaratan umum lain?
        </T>
      </PopIn>
      <PopIn delay={10}>
        <T top={680} size={84} weight={800}>
          Tanyakan <Mark delay={16}>di loket</Mark>
        </T>
      </PopIn>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${out * out * 1080}px)` }}>
        <PopIn delay={6} dy={90} style={{ position: "absolute", left: 90, top: 1060 }}>
          <MapBerkas size={300} open={1} />
        </PopIn>
        <PopIn delay={10} dy={90} style={{ position: "absolute", left: 450, top: 1020 }}>
          <Loket size={300} />
        </PopIn>
        <PopIn delay={16} dy={60} style={{ position: "absolute", left: 720, top: 880 }}>
          <Gelembung size={150} />
        </PopIn>
      </div>
    </Bg>
  );
};

// =====================================================================
// 9 — 0:28.5–0:31  "Waris atau hibah? Syaratnya beda. Tanyakan di loket."
// =====================================================================
const Kartu: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <div
    style={{
      width: 250,
      height: 250,
      borderRadius: 32,
      background: active ? BLUE : WHITE,
      border: `6px solid ${active ? BLUE : GRAY}`,
      color: active ? WHITE : GRAY,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      fontSize: 46,
      fontWeight: 900,
      textAlign: "center",
      lineHeight: 1.05,
    }}
  >
    {active ? null : <Gelembung size={80} c={GRAY} />}
    {label}
  </div>
);

export const S09: React.FC = () => {
  const grow = useExit(10);
  return (
    <Bg color={WHITE}>
      <PopIn delay={0}>
        <T top={420} size={92} weight={900}>
          Waris atau hibah?
        </T>
      </PopIn>
      <PopIn delay={10}>
        <T top={540} size={80} weight={800}>
          Syaratnya beda.
        </T>
      </PopIn>
      <PopIn delay={20}>
        <T top={650} size={72} weight={700}>
          Tanyakan di loket.
        </T>
      </PopIn>
      <PopIn delay={4} dy={80} style={{ position: "absolute", left: 340, top: 1010 }}>
        <Kartu label="Waris" />
      </PopIn>
      <PopIn delay={6} dy={80} style={{ position: "absolute", left: 620, top: 1010 }}>
        <Kartu label="Hibah" />
      </PopIn>
      <PopIn delay={2} dy={80} style={{ position: "absolute", left: 60, top: 1010 }}>
        <div style={{ transform: `scale(${1 + grow * grow * 9})`, transformOrigin: "125px 125px" }}>
          <Kartu label="Jual Beli" active />
        </div>
      </PopIn>
    </Bg>
  );
};

// =====================================================================
// 10 — 0:31–0:34.5  "1 AJB di PPAT · 2 Berkas lengkap · 3 Jalur resmi"
// =====================================================================
const Nomor: React.FC<{ n: string; text: string; delay: number; top: number }> = ({ n, text, delay, top }) => (
  <PopIn delay={delay} style={{ position: "absolute", top, left: LEFT, width: TEXT_W }}>
    <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
      <div
        style={{
          width: 150,
          height: 150,
          borderRadius: 75,
          background: WHITE,
          color: BLUE,
          fontSize: 104,
          fontWeight: 900,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {n}
      </div>
      <div style={{ fontSize: 84, fontWeight: 900, color: WHITE, lineHeight: 1.05, letterSpacing: -0.5 }}>{text}</div>
    </div>
  </PopIn>
);

export const S10: React.FC = () => {
  const wipe = useExit(10);
  return (
    <Bg color={BLUE}>
      <Nomor n="1" text="AJB di PPAT" delay={0} top={470} />
      <Nomor n="2" text="Berkas lengkap" delay={30} top={690} />
      <Nomor n="3" text="Jalur resmi" delay={60} top={910} />
      <PopIn delay={4} dy={60} style={{ position: "absolute", left: 120, top: 1180, transformOrigin: "center" }}>
        <Akta size={140} c={WHITE} bg={BLUE} title={false} />
      </PopIn>
      <PopIn delay={34} dy={60} style={{ position: "absolute", left: 360, top: 1210, transformOrigin: "center" }}>
        <MapBerkas size={210} c={WHITE} bg={BLUE} />
      </PopIn>
      <PopIn delay={64} dy={60} style={{ position: "absolute", left: 640, top: 1190, transformOrigin: "center" }}>
        <Loket size={210} c={WHITE} bg={BLUE} />
      </PopIn>
      <div style={{ position: "absolute", inset: 0, background: WHITE, transform: `scaleX(${wipe})`, transformOrigin: "left center" }} />
    </Bg>
  );
};

// =====================================================================
// 11 — 0:34.5–0:36.5  "Ragu soal berkas atau cara pengajuannya?"
// =====================================================================
export const S11: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = useExit(8);
  return (
    <Bg color={WHITE}>
      <PopIn delay={0}>
        <T top={420} size={96} weight={900}>
          Ragu soal <Mark delay={6}>berkas</Mark> atau cara pengajuannya?
        </T>
      </PopIn>
      <PopIn delay={6} dy={80} style={{ position: "absolute", left: 300, top: 1060 }}>
        <Orang size={210} />
      </PopIn>
      <PopIn delay={12} dy={40} style={{ position: "absolute", left: 540, top: 900 }}>
        <div style={{ transform: `translateY(${Math.sin(frame / 5) * 8}px) scale(${1 + pop * 0.8})`, opacity: 1 - pop }}>
          <Gelembung size={190} />
        </div>
      </PopIn>
    </Bg>
  );
};

// =====================================================================
// 12 — 0:36.5–0:40.5  "Tanyakan PPAT Anda" → "atau loket Kantor Pertanahan Kabupaten Kubu Raya"
// =====================================================================
export const S12: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [34, 42], [1, 0], clamp);
  const show2 = frame >= 42;
  return (
    <Bg color={WHITE}>
      {frame < 42 ? (
        <div style={{ position: "absolute", inset: 0, opacity: p1 }}>
          <PopIn delay={0}>
            <T top={520} size={110} weight={900}>
              Tanyakan <Mark delay={6}>PPAT Anda</Mark>
            </T>
          </PopIn>
          <PopIn delay={6} dy={80} style={{ position: "absolute", inset: 0 }}>
            <At x={230} y={1046}>
              <OrangDuduk size={140} flip />
            </At>
            <At x={660} y={1046}>
              <OrangDuduk size={140} />
            </At>
            <At x={450} y={1060}>
              <Akta size={120} title={false} />
            </At>
            <At x={190} y={1210}>
              <Meja size={680} />
            </At>
          </PopIn>
        </div>
      ) : null}
      {show2 ? <Frasa2 /> : null}
    </Bg>
  );
};

const Frasa2: React.FC = () => {
  // frame lokal mulai 0 saat frasa 2 tampil
  const frame = useCurrentFrame() - 42;
  const op = interpolate(frame, [0, 6], [0, 1], clamp);
  const s = usePopSafe(frame);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: op }}>
      <T top={440} size={88} weight={900} style={{ transform: `translateY(${(1 - s) * 50}px)` }}>
        atau <Mark delay={48}>loket</Mark> Kantor Pertanahan Kabupaten Kubu Raya
      </T>
      <At x={300} y={1050} style={{ transform: `translateY(${(1 - usePopSafe(frame - 6)) * 80}px)`, opacity: frame > 6 ? 1 : 0 }}>
        <Loket size={360} />
      </At>
    </div>
  );
};

// =====================================================================
// 13 — 0:40.5–0:45  "Lewat jalur resmi, tanpa calo" → penutup
// =====================================================================
export const S13: React.FC = () => {
  const frame = useCurrentFrame();
  const aOut = interpolate(frame, [52, 60], [1, 0], clamp);
  return (
    <Bg color={BLUE}>
      {frame < 60 ? (
        <div style={{ position: "absolute", inset: 0, opacity: aOut }}>
          <PopIn delay={0}>
            <T top={480} size={108} color={WHITE} weight={900}>
              Lewat jalur resmi, <Underline delay={10}>tanpa calo</Underline>
            </T>
          </PopIn>
          <PopIn delay={8} dy={80} style={{ position: "absolute", left: 360, top: 1000 }}>
            <div style={{ position: "relative", width: 300, height: 300 }}>
              <div style={{ position: "absolute", left: 85, top: 50, opacity: 0.7 }}>
                <Orang size={130} c={WHITE} />
              </div>
              <Dilarang size={300} c={WHITE} />
            </div>
          </PopIn>
        </div>
      ) : (
        <Penutup />
      )}
    </Bg>
  );
};

const Penutup: React.FC = () => {
  const frame = useCurrentFrame() - 60;
  const s1 = usePopSafe(frame);
  const s2 = usePopSafe(frame - 6);
  const s3 = usePopSafe(frame - 12);
  const op = (f: number) => interpolate(f, [0, 5], [0, 1], clamp);
  return (
    <>
      <At x={LEFT} y={470} style={{ width: TEXT_W, display: "flex", justifyContent: "center", opacity: op(frame), transform: `scale(${0.9 + 0.1 * s1})` }}>
        <LogoPlaceholder w={380} h={150} />
      </At>
      <T top={730} size={64} color={WHITE} weight={700} style={{ textAlign: "center", opacity: op(frame - 6), transform: `translateY(${(1 - s2) * 40}px)` }}>
        Info lengkap:
      </T>
      <At
        x={LEFT}
        y={840}
        style={{
          width: TEXT_W,
          opacity: op(frame - 12),
          transform: `translateY(${(1 - s3) * 60}px) scale(${0.94 + 0.06 * s3})`,
        }}
      >
        <div
          style={{
            background: WHITE,
            color: BLUE,
            borderRadius: 36,
            padding: "30px 24px 36px",
            textAlign: "center",
            fontWeight: 900,
            fontSize: 74,
            lineHeight: 1.12,
            letterSpacing: -0.5,
          }}
        >
          IG @kantahkabkuburaya
        </div>
      </At>
      <T top={1200} size={44} color={WHITE} weight={600} style={{ textAlign: "center", opacity: op(frame - 20), letterSpacing: 0.5 }}>
        Melayani, Profesional, Terpercaya
      </T>
    </>
  );
};
