// Gaya v2 — poster vintage / paper-cut. Lanskap global ada di style.tsx (Landscape), dipasang di Video.tsx.
// Semua teks layar diambil utuh dari kolom "Teks layar" storyboard naskah.md (dipecah judul / papan / bar / pil).
// Logo kantor TIDAK dimuat (permintaan Humas).
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { clamp, useExit, usePop } from "./anim";
import {
  BLUE,
  CREAM,
  FONT,
  GREEN,
  INK,
  LEFT,
  PAPER,
  SLAB,
  TERRA,
  TEXT_W,
  YELLOW,
} from "./brand";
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
import { Hi, LabelBar, Pill, SlabTitle, Sign, StampCard, Tag } from "./style";

// ---------- Utilitas tata letak & gerak ----------
const At: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ x, y, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, ...style }}>
    {children}
  </div>
);

// Masuk: naik + pop (titik pusat di tengah)
const Pop: React.FC<{
  delay?: number;
  dy?: number;
  from?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, dy = 60, from = 0.9, children, style }) => {
  const frame = useCurrentFrame();
  const s = usePop(delay);
  const op = interpolate(frame - delay, [0, 4], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: op,
        transform: `translateY(${(1 - s) * dy}px) scale(${from + (1 - from) * s})`,
        transformOrigin: "50% 40%",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Keluar halus pada n frame terakhir adegan (pudar + geser)
const Out: React.FC<{
  n?: number;
  dx?: number;
  dy?: number;
  children: React.ReactNode;
}> = ({ n = 8, dx = 0, dy = -40, children }) => {
  const e = useExit(n);
  const k = e * e;
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - e,
        transform: `translate(${dx * k}px, ${dy * k}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Pegas tanpa hook (untuk elemen di dalam map)
const spr = (f: number) => {
  if (f <= 0) return 0;
  const t = f / 30;
  return 1 - Math.exp(-t * 14) * Math.cos(t * 22);
};

const PANEL = "#E9DABA";
const PANEL_SKY = "#C9DCE3";

// =====================================================================
// 1 — 0:00–0:01.5  "Baru beli tanah?"  (senja; terbaca sejak frame 0)
// =====================================================================
export const S01: React.FC = () => {
  const s = usePop(0);
  const scale = 1.2 - 0.2 * s; // slam-in 120% → 100%
  const b = usePop(4);
  return (
    <AbsoluteFill>
      <SlabTitle
        top={360}
        size={114}
        style={{ transform: `scale(${scale})`, transformOrigin: "50% 50%" }}
      >
        Baru beli
        <br />
        tanah?
      </SlabTitle>
      <At
        x={290}
        y={720}
        style={{
          transform: `translateY(${(1 - b) * 160}px)`,
          opacity: Math.min(1, b * 2),
        }}
      >
        <StampCard w={420} h={300} rot={-5} panel={PANEL}>
          <Rumah size={330} c={INK} bg={PANEL} />
        </StampCard>
      </At>
    </AbsoluteFill>
  );
};

// =====================================================================
// 2 — 0:01.5–0:03  "Nama di sertipikat sudah ganti?"  (frame cover = 78)
// =====================================================================
export const S02: React.FC = () => {
  const frame = useCurrentFrame();
  const cert = usePop(2);
  const spin = interpolate(frame, [14, 36], [0, 360], clamp);
  return (
    <Out n={8} dy={60}>
      <SlabTitle top={330} size={116}>
        Nama di
        <br />
        sertipikat
      </SlabTitle>
      <Pop delay={6} dy={40} from={0.6}>
        <Sign
          size={80}
          rot={-3}
          style={{ position: "absolute", top: 610, left: LEFT, width: TEXT_W }}
        >
          SUDAH GANTI?
        </Sign>
      </Pop>
      <At
        x={330}
        y={830}
        style={{
          transform: `translateY(${(1 - cert) * 300}px)`,
          opacity: Math.min(1, cert * 1.5),
        }}
      >
        <StampCard w={300} h={330} rot={5} panel={PANEL}>
          <Sertipikat size={210} />
        </StampCard>
      </At>
      <At
        x={170}
        y={900}
        style={{ transform: `rotate(${Math.sin(frame / 3) * 10}deg)` }}
      >
        <Gelembung size={150} c={YELLOW} bg={INK} />
      </At>
      <At x={700} y={1060} style={{ transform: `rotate(${spin}deg)` }}>
        <PanahPutar size={150} c={CREAM} />
      </At>
    </Out>
  );
};

// =====================================================================
// 3 — 0:03–0:06.5  "Balik nama (peralihan hak): catat pemilik baru di sertipikat"
// =====================================================================
export const S03: React.FC = () => {
  const frame = useCurrentFrame();
  const move = interpolate(frame, [30, 72], [0, 1], clamp);
  const ease = (1 - Math.cos(move * Math.PI)) / 2;
  return (
    <Out n={10} dx={-1080} dy={0}>
      <Pop delay={0} dy={40}>
        <SlabTitle top={320} size={108}>
          Balik nama
        </SlabTitle>
      </Pop>
      <Pop delay={6} dy={20}>
        <LabelBar
          size={42}
          style={{ position: "absolute", top: 470, left: LEFT, width: TEXT_W }}
        >
          (peralihan hak):
        </LabelBar>
      </Pop>
      <Pop delay={10} dy={80}>
        <At x={120} y={880}>
          <Orang size={160} c={INK} />
        </At>
        <At x={700} y={880}>
          <Orang size={160} c={INK} />
        </At>
        <At x={100} y={1120}>
          <Tag size={32} rot={-5}>
            PENJUAL
          </Tag>
        </At>
        <At x={660} y={1120}>
          <Tag size={32} rot={4}>
            PEMBELI
          </Tag>
        </At>
        <At x={330} y={1000}>
          <Panah
            size={330}
            c={CREAM}
            p={interpolate(frame, [20, 40], [0, 1], clamp)}
          />
        </At>
      </Pop>
      <At
        x={130 + ease * 590}
        y={640}
        style={{
          opacity: interpolate(frame, [14, 20], [0, 1], clamp),
          transform: `rotate(${-6 + ease * 12}deg)`,
        }}
      >
        <StampCard w={190} h={200} rot={0} panel={PANEL}>
          <Sertipikat size={130} />
        </StampCard>
      </At>
      <Pop delay={16} dy={30}>
        <Pill>
          catat <Hi>pemilik baru</Hi> di sertipikat
        </Pill>
      </Pop>
    </Out>
  );
};

// =====================================================================
// 4 — 0:06.5–0:09  "Langkah awal: Akta Jual Beli (AJB)"   (+ label kecil "LANGKAH 1")
// =====================================================================
export const S04: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = useExit(10);
  const draw = interpolate(frame, [22, 52], [0, 1], clamp);
  const penX = 400 + draw * 190;
  const penY = 1150 + Math.sin(draw * 18) * 12;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{ opacity: 1 - interpolate(zoom, [0, 0.5], [0, 1], clamp) }}
      >
        <Pop delay={0} dy={30}>
          <At x={110} y={290}>
            <Tag size={34} rot={-6}>
              LANGKAH 1
            </Tag>
          </At>
        </Pop>
        <Pop delay={3} dy={40}>
          <SlabTitle top={380} size={84}>
            Langkah awal:
          </SlabTitle>
        </Pop>
        <Pop delay={8} dy={40} from={0.6}>
          <Sign
            size={80}
            rot={-2}
            style={{
              position: "absolute",
              top: 520,
              left: LEFT,
              width: TEXT_W,
            }}
          >
            AKTA JUAL BELI
            <br />
            (AJB)
          </Sign>
        </Pop>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: `scale(${1 + zoom * zoom * 0.5})`,
          transformOrigin: "530px 1035px",
          opacity: 1 - interpolate(zoom, [0.5, 1], [0, 1], clamp),
        }}
      >
        <Pop delay={10} dy={140}>
          <At x={330} y={800}>
            <StampCard w={400} h={420} rot={-3} panel={PANEL}>
              <Akta size={260} stampTop="46%" />
            </StampCard>
          </At>
        </Pop>
        {/* coretan tanda tangan tanpa nama */}
        <svg
          style={{ position: "absolute", left: 0, top: 0 }}
          width={1080}
          height={1920}
        >
          <path
            d="M410 1150 c20 -30 30 -30 36 0 s20 30 34 -4 s22 -28 30 2 s20 26 36 -6 s24 -20 36 4 s18 16 30 -2"
            fill="none"
            stroke={BLUE}
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={420}
            strokeDashoffset={420 * (1 - draw)}
          />
        </svg>
        <At
          x={penX}
          y={penY - 104}
          style={{ opacity: interpolate(frame, [16, 22], [0, 1], clamp) }}
        >
          <Pena size={110} c={INK} />
        </At>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// =====================================================================
// 5 — 0:09–0:11  "Dibuat di hadapan PPAT"  (teks kecil kepanjangan PPAT tidak dipakai)
// =====================================================================
const MejaScene: React.FC<{ w: number }> = ({ w }) => {
  const k = w / 640;
  return (
    <div
      style={{
        position: "relative",
        width: 640,
        height: 300,
        transform: `scale(${k})`,
        transformOrigin: "center",
      }}
    >
      <At x={40} y={60}>
        <OrangDuduk size={130} flip c={INK} />
      </At>
      <At x={170} y={60}>
        <OrangDuduk size={130} flip c={INK} />
      </At>
      <At x={470} y={60}>
        <OrangDuduk size={130} c={INK} />
      </At>
      <At x={290} y={70}>
        <Akta size={110} title={false} />
      </At>
      <At x={20} y={200}>
        <Meja size={600} c={INK} />
      </At>
    </div>
  );
};

export const S05: React.FC = () => (
  <Out n={8}>
    <Pop delay={0} dy={40}>
      <SlabTitle top={320} size={112}>
        Dibuat di
        <br />
        hadapan
      </SlabTitle>
    </Pop>
    <Pop delay={8} dy={40} from={0.5}>
      <Sign
        size={130}
        rot={-3}
        style={{ position: "absolute", top: 580, left: LEFT, width: TEXT_W }}
      >
        PPAT
      </Sign>
    </Pop>
    <Pop delay={6} dy={120}>
      <At x={150} y={870}>
        <StampCard w={700} h={330} rot={2} panel={PANEL_SKY}>
          <MejaScene w={640} />
        </StampCard>
      </At>
    </Pop>
  </Out>
);

// =====================================================================
// 6 — 0:11–0:13  "AJB jadi dasar balik nama"
// =====================================================================
export const S06: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = usePop(2);
  const into = interpolate(frame, [16, 40], [0, 1], clamp);
  const open = useExit(12);
  return (
    <AbsoluteFill>
      <SlabTitle
        top={300}
        size={250}
        style={{
          transform: `scale(${0.75 + 0.25 * grow})`,
          transformOrigin: "50% 50%",
        }}
      >
        AJB
      </SlabTitle>
      <Pop delay={8} dy={20}>
        <LabelBar
          size={40}
          style={{ position: "absolute", top: 600, left: LEFT, width: TEXT_W }}
        >
          jadi dasar balik nama
        </LabelBar>
      </Pop>
      <At
        x={240 + into * 170}
        y={760 + into * 260}
        style={{
          opacity: 1 - interpolate(into, [0.75, 1], [0, 1], clamp),
          transform: `scale(${1 - into * 0.45}) rotate(${-8 + into * 8}deg)`,
        }}
      >
        <StampCard w={200} h={220} rot={0} panel={PANEL}>
          <Akta size={140} title={false} />
        </StampCard>
      </At>
      <Pop delay={6} dy={80}>
        <At x={300} y={1010}>
          <MapBerkas size={440} c={INK} bg={PAPER} open={open} />
        </At>
      </Pop>
    </AbsoluteFill>
  );
};

// =====================================================================
// Papan berkas (adegan 7–8e): judul "Siapkan berkas ini" + papan kertas berbingkai.
// Dipasang sebagai Sequence tersendiri di Video.tsx.
// =====================================================================
export const BOARD = { x: LEFT, y: 560, w: TEXT_W, h: 840 };

export const PapanBerkas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inn = interpolate(frame, [0, 10], [0, 1], clamp);
  const ease = 1 - Math.pow(1 - inn, 3);
  const out = useExit(10);
  const t = usePop(0);
  void fps;
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - out,
        transform: `translateY(${-out * out * 60}px)`,
      }}
    >
      <SlabTitle
        top={300}
        size={104}
        style={{
          transform: `scale(${0.85 + 0.15 * t})`,
          transformOrigin: "50% 50%",
        }}
      >
        Siapkan
        <br />
        berkas ini
      </SlabTitle>
      <div
        style={{
          position: "absolute",
          left: BOARD.x,
          top: BOARD.y + (1 - ease) * 1300,
          width: BOARD.w,
          height: BOARD.h,
          background: PAPER,
          border: `5px solid ${INK}`,
          boxShadow: "14px 18px 0 rgba(20,8,2,0.38)",
          transform: `rotate(${(1 - ease) * 6}deg)`,
        }}
      >
        <div
          style={{
            height: 58,
            background: BLUE,
            borderBottom: `5px solid ${INK}`,
            display: "flex",
            alignItems: "center",
            gap: 16,
            paddingLeft: 26,
          }}
        >
          <svg width={34} height={34} viewBox="0 0 34 34">
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x={15}
                y={1}
                width={4}
                height={14}
                rx={2}
                fill={YELLOW}
                transform={`rotate(${i * 45} 17 17)`}
              />
            ))}
          </svg>
          <div
            style={{
              flex: 1,
              height: 0,
              borderTop: `3px dotted ${YELLOW}`,
              marginRight: 30,
              opacity: 0.8,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// =====================================================================
// 7 — 0:13–0:14.5  "Siapkan berkas ini" (judul di PapanBerkas) — map terbuka + checklist
// =====================================================================
export const S07: React.FC = () => {
  const flip = useExit(8);
  return (
    <AbsoluteFill
      style={{
        transform: `perspective(1600px) rotateY(${flip * 80}deg)`,
        transformOrigin: "495px 980px",
        opacity: 1 - flip * 0.6,
      }}
    >
      <Pop delay={6} dy={200}>
        <At x={150} y={820}>
          <MapBerkas size={400} c={INK} bg={PAPER} open={1} />
        </At>
        <At x={610} y={760}>
          <Checklist size={220} c={BLUE} bg={CREAM} />
        </At>
      </Pop>
    </AbsoluteFill>
  );
};

// Catatan sumber: tampil dari adegan 7 sampai 8f (bar biru kecil, di atas batas 1570)
export const CatatanSumber: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const op = interpolate(
    frame,
    [0, 8, durationInFrames - 10, durationInFrames],
    [0, 1, 1, 0],
    clamp,
  );
  return (
    <div
      style={{
        position: "absolute",
        top: 1438,
        left: LEFT,
        width: TEXT_W,
        display: "flex",
        justifyContent: "center",
        opacity: op,
      }}
    >
      <div
        style={{
          background: BLUE,
          color: "#FFFFFF",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 33,
          lineHeight: 1.2,
          padding: "10px 22px 12px",
          textAlign: "center",
          boxShadow: "0 5px 0 rgba(20,8,2,0.35)",
        }}
      >
        Sumber: Buku Pintar Pelayanan Kantah Kubu Raya
      </div>
    </div>
  );
};

// =====================================================================
// 8a–8e — isi papan berkas (tanpa label hitungan; penanda = kartu mini yang bertambah, tanpa angka)
// =====================================================================
type Line = { text: string; sub?: string; delay: number };
type Doc = { el: React.ReactNode; delay: number };

const MINI: React.ReactNode[] = [
  <Sertipikat key="a" size={58} />,
  <KartuId key="b" size={74} />,
  <IzinDoc key="c" size={58} />,
  <LembarPajak key="d" size={58} />,
];

const BerkasContent: React.FC<{
  prev: number;
  docs: Doc[];
  lines: Line[];
  cardW?: number;
}> = ({ prev, docs, lines, cardW = 290 }) => {
  const frame = useCurrentFrame();
  const out = useExit(8);
  const bx = BOARD.x;
  const by = BOARD.y;
  return (
    <AbsoluteFill>
      {/* penanda kemajuan: kartu mini berkas sebelumnya (tanpa angka, tanpa total) */}
      <div
        style={{
          position: "absolute",
          left: bx + 34,
          top: by + 78,
          display: "flex",
          gap: 14,
        }}
      >
        {MINI.slice(0, prev).map((m, i) => (
          <div
            key={i}
            style={{
              width: 92,
              height: 92,
              background: PANEL,
              border: `3px solid ${INK}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `rotate(${i % 2 ? 4 : -4}deg)`,
              boxShadow: "4px 5px 0 rgba(20,8,2,0.3)",
            }}
          >
            <div style={{ transform: "scale(0.8)" }}>{m}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - out,
          transform: `translateY(${-out * 80}px)`,
        }}
      >
        {/* kartu dokumen */}
        <div
          style={{
            position: "absolute",
            left: bx,
            top: by + 190,
            width: BOARD.w,
            display: "flex",
            justifyContent: "center",
            gap: 36,
          }}
        >
          {docs.map((d, i) => {
            const s = spr(frame - d.delay);
            return (
              <div
                key={i}
                style={{
                  opacity: frame >= d.delay ? 1 : 0,
                  transform: `translateY(${(1 - s) * 120}px)`,
                }}
              >
                <StampCard w={cardW} h={280} rot={i % 2 ? 4 : -4} panel={PANEL}>
                  {d.el}
                </StampCard>
              </div>
            );
          })}
        </div>
        {/* teks berkas */}
        <div
          style={{
            position: "absolute",
            left: bx + 40,
            top: by + 555,
            width: BOARD.w - 80,
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {lines.map((l, i) => {
            const op = interpolate(frame - l.delay, [0, 4], [0, 1], clamp);
            const tick = interpolate(
              frame - l.delay - 6,
              [0, 7],
              [0, 1],
              clamp,
            );
            const s = spr(frame - l.delay);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 22,
                  alignItems: "flex-start",
                  opacity: op,
                  transform: `translateY(${(1 - s) * 30}px)`,
                }}
              >
                <Centang
                  size={62}
                  p={tick}
                  c={GREEN}
                  bg={PAPER}
                  style={{ flexShrink: 0, marginTop: 4 }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: SLAB,
                      fontSize: 64,
                      color: INK,
                      lineHeight: 1.08,
                    }}
                  >
                    {l.text}
                  </div>
                  {l.sub ? (
                    <div
                      style={{
                        fontFamily: FONT,
                        fontSize: 50,
                        fontWeight: 700,
                        fontStyle: "italic",
                        color: INK,
                        lineHeight: 1.15,
                        marginTop: 4,
                      }}
                    >
                      {l.sub}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const S08a: React.FC = () => (
  <BerkasContent
    prev={0}
    cardW={270}
    docs={[
      { el: <Sertipikat size={160} />, delay: 4 },
      { el: <Akta size={160} title={false} />, delay: 20 },
    ]}
    lines={[
      { text: "Sertipikat asli", delay: 4 },
      { text: "AJB dari PPAT", delay: 20 },
    ]}
  />
);

export const S08b: React.FC = () => (
  <BerkasContent
    prev={1}
    cardW={420}
    docs={[
      {
        el: (
          <div style={{ position: "relative", width: 340, height: 220 }}>
            <KartuId
              size={250}
              style={{ position: "absolute", left: 0, top: 0, opacity: 0.7 }}
            />
            <KartuId
              size={250}
              style={{ position: "absolute", left: 80, top: 62 }}
            />
          </div>
        ),
        delay: 4,
      },
    ]}
    lines={[{ text: "Fotokopi KTP penjual & pembeli", delay: 4 }]}
  />
);

export const S08c: React.FC = () => (
  <BerkasContent
    prev={2}
    docs={[{ el: <IzinDoc size={170} />, delay: 4 }]}
    lines={[
      {
        text: "Izin pemindahan hak",
        sub: "(bila tercantum di sertipikat)",
        delay: 4,
      },
    ]}
  />
);

export const S08d: React.FC = () => (
  <BerkasContent
    prev={3}
    docs={[{ el: <LembarPajak size={170} />, delay: 4 }]}
    lines={[{ text: "Fotokopi SPPT PBB tahun berjalan", delay: 4 }]}
  />
);

export const S08e: React.FC = () => (
  <BerkasContent
    prev={4}
    cardW={270}
    docs={[
      { el: <Kuitansi size={160} />, delay: 4 },
      { el: <Kuitansi size={160} />, delay: 49 },
    ]}
    lines={[
      { text: "Bukti bayar BPHTB", delay: 4 },
      { text: "Bukti bayar PPh", sub: "(sesuai ketentuan)", delay: 49 },
    ]}
  />
);

// =====================================================================
// 8f — 0:26.5–0:28.5  "Persyaratan umum lain? Tanyakan di loket"
// Bukan kartu berkas: tanpa papan, tanpa penanda, tanpa centang, tanpa kata "lengkap".
// =====================================================================
export const S08f: React.FC = () => {
  const frame = useCurrentFrame();
  const out = useExit(10);
  return (
    <AbsoluteFill>
      <Out n={8}>
        <Pop delay={0} dy={40}>
          <SlabTitle top={310} size={100}>
            Persyaratan
            <br />
            umum lain?
          </SlabTitle>
        </Pop>
        <Pop delay={8} dy={40} from={0.6}>
          <Sign
            size={62}
            rot={-3}
            style={{
              position: "absolute",
              top: 570,
              left: LEFT,
              width: TEXT_W,
            }}
          >
            TANYAKAN DI LOKET
          </Sign>
        </Pop>
      </Out>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${out * out * 1080}px)`,
        }}
      >
        <Pop delay={6} dy={120}>
          <At x={110} y={900}>
            <MapBerkas size={320} c={INK} bg={PAPER} open={1} />
          </At>
          <At x={470} y={820}>
            <StampCard w={340} h={300} rot={3} panel={PANEL}>
              <Loket size={270} />
            </StampCard>
          </At>
        </Pop>
        <Pop delay={14} dy={60}>
          <At
            x={730}
            y={720}
            style={{ transform: `rotate(${Math.sin(frame / 4) * 8}deg)` }}
          >
            <Gelembung size={150} c={YELLOW} bg={INK} />
          </At>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// =====================================================================
// 9 — 0:28.5–0:31  "Waris atau hibah? Syaratnya beda. Tanyakan di loket."
// =====================================================================
const KartuJenis: React.FC<{
  label: string;
  active?: boolean;
  rot: number;
}> = ({ label, active, rot }) => (
  <StampCard
    w={250}
    h={190}
    rot={rot}
    panel={active ? YELLOW : "#D9CDB5"}
    caption={label}
    captionSize={30}
  >
    {active ? (
      <Akta size={110} title={false} />
    ) : (
      <Gelembung size={130} c={"#8C7B66"} bg={PAPER} />
    )}
  </StampCard>
);

export const S09: React.FC = () => {
  const grow = useExit(10);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - grow }}>
        <Pop delay={0} dy={40}>
          <SlabTitle top={300} size={108}>
            Waris atau
            <br />
            hibah?
          </SlabTitle>
        </Pop>
        <Pop delay={10} dy={20}>
          <LabelBar
            size={44}
            style={{
              position: "absolute",
              top: 545,
              left: LEFT,
              width: TEXT_W,
            }}
          >
            Syaratnya beda.
          </LabelBar>
        </Pop>
        <Pop delay={6} dy={90}>
          <At x={350} y={760}>
            <KartuJenis label="Waris" rot={3} />
          </At>
          <At x={630} y={740}>
            <KartuJenis label="Hibah" rot={-4} />
          </At>
        </Pop>
        <Pop delay={20} dy={30}>
          <Pill>
            Tanyakan <Hi>di loket.</Hi>
          </Pill>
        </Pop>
      </div>
      <Pop delay={2} dy={90}>
        <At
          x={70}
          y={770}
          style={{
            transform: `scale(${1 + grow * grow * 0.5})`,
            opacity: 1 - grow,
            transformOrigin: "125px 150px",
          }}
        >
          <KartuJenis label="Jual Beli" active rot={-5} />
        </At>
      </Pop>
    </AbsoluteFill>
  );
};

// =====================================================================
// 10 — 0:31–0:34.5  "1 AJB di PPAT · 2 Berkas lengkap · 3 Jalur resmi"  (senja + sinar)
// =====================================================================
const Nomor: React.FC<{
  n: string;
  text: string;
  delay: number;
  top: number;
  rot: number;
}> = ({ n, text, delay, top, rot }) => (
  <Pop delay={delay} dy={60} from={0.7}>
    <div
      style={{
        position: "absolute",
        top,
        left: LEFT,
        width: TEXT_W,
        display: "flex",
        alignItems: "center",
        gap: 22,
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 132,
          height: 132,
          borderRadius: 66,
          background: CREAM,
          border: `6px solid ${INK}`,
          color: INK,
          fontFamily: SLAB,
          fontSize: 84,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxShadow: "6px 8px 0 rgba(20,8,2,0.38)",
        }}
      >
        {n}
      </div>
      <Sign size={62} rot={rot}>
        {text}
      </Sign>
    </div>
  </Pop>
);

export const S10: React.FC = () => (
  <Out n={10}>
    <Nomor n="1" text="AJB DI PPAT" delay={0} top={360} rot={-3} />
    <Nomor n="2" text="BERKAS LENGKAP" delay={30} top={570} rot={2} />
    <Nomor n="3" text="JALUR RESMI" delay={60} top={780} rot={-2} />
    <Pop delay={4} dy={60}>
      <At x={130} y={1040}>
        <StampCard w={200} h={190} rot={-6} panel={PANEL}>
          <Akta size={120} title={false} />
        </StampCard>
      </At>
    </Pop>
    <Pop delay={34} dy={60}>
      <At x={400} y={1060}>
        <StampCard w={220} h={190} rot={3} panel={PANEL}>
          <MapBerkas size={170} c={INK} bg={PAPER} />
        </StampCard>
      </At>
    </Pop>
    <Pop delay={64} dy={60}>
      <At x={680} y={1030}>
        <StampCard w={210} h={190} rot={-4} panel={PANEL}>
          <Loket size={170} />
        </StampCard>
      </At>
    </Pop>
  </Out>
);

// =====================================================================
// 11 — 0:34.5–0:36.5  "Ragu soal berkas atau cara pengajuannya?"
// =====================================================================
export const S11: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = useExit(8);
  return (
    <Out n={6}>
      <Pop delay={0} dy={40}>
        <SlabTitle top={330} size={112}>
          Ragu soal
          <br />
          berkas
        </SlabTitle>
      </Pop>
      <Pop delay={6} dy={30}>
        <Pill>
          atau cara <Hi>pengajuannya?</Hi>
        </Pill>
      </Pop>
      <Pop delay={4} dy={100}>
        <At x={360} y={830}>
          <Orang size={200} c={INK} />
        </At>
      </Pop>
      <Pop delay={10} dy={40}>
        <At x={590} y={660}>
          <div
            style={{
              transform: `translateY(${Math.sin(frame / 5) * 8}px) scale(${1 + pop * 0.8})`,
              opacity: 1 - pop,
            }}
          >
            <Gelembung size={190} c={YELLOW} bg={INK} />
          </div>
        </At>
      </Pop>
    </Out>
  );
};

// =====================================================================
// 12 — 0:36.5–0:40.5  "Tanyakan PPAT Anda" → "atau loket Kantor Pertanahan Kabupaten Kubu Raya"
// =====================================================================
export const S12: React.FC = () => {
  const frame = useCurrentFrame();
  const p1 = interpolate(frame, [34, 42], [1, 0], clamp);
  return (
    <AbsoluteFill>
      {frame < 42 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: p1,
            transform: `translateY(${(1 - p1) * -40}px)`,
          }}
        >
          <Pop delay={0} dy={40}>
            <SlabTitle top={330} size={130}>
              Tanyakan
            </SlabTitle>
          </Pop>
          <Pop delay={6} dy={40} from={0.6}>
            <Sign
              size={104}
              rot={-3}
              style={{
                position: "absolute",
                top: 510,
                left: LEFT,
                width: TEXT_W,
              }}
            >
              PPAT ANDA
            </Sign>
          </Pop>
          <Pop delay={8} dy={120}>
            <At x={150} y={850}>
              <StampCard w={700} h={330} rot={-2} panel={PANEL_SKY}>
                <MejaScene w={640} />
              </StampCard>
            </At>
          </Pop>
        </div>
      ) : (
        <Frasa2 />
      )}
    </AbsoluteFill>
  );
};

const Frasa2: React.FC = () => {
  const frame = useCurrentFrame() - 42;
  const op = interpolate(frame, [0, 6], [0, 1], clamp);
  const s1 = spr(frame);
  const s2 = spr(frame - 6);
  const s3 = spr(frame - 10);
  const { durationInFrames } = useVideoConfig();
  const out = interpolate(
    frame + 42,
    [durationInFrames - 8, durationInFrames],
    [0, 1],
    clamp,
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: op * (1 - out) }}>
      <SlabTitle
        top={320}
        size={112}
        style={{ transform: `translateY(${(1 - s1) * 40}px)` }}
      >
        atau loket
      </SlabTitle>
      <div
        style={{
          position: "absolute",
          top: 480,
          left: LEFT,
          width: TEXT_W,
          transform: `translateY(${(1 - s2) * 50}px) scale(${0.7 + 0.3 * Math.min(1, s2)})`,
          opacity: frame > 6 ? 1 : 0,
        }}
      >
        <Sign size={52} rot={-2} bg={PAPER}>
          KANTOR PERTANAHAN
          <br />
          KABUPATEN KUBU RAYA
        </Sign>
      </div>
      <At
        x={330}
        y={800}
        style={{
          transform: `translateY(${(1 - s3) * 120}px)`,
          opacity: frame > 10 ? 1 : 0,
        }}
      >
        <StampCard w={420} h={360} rot={3} panel={PANEL}>
          <Loket size={330} />
        </StampCard>
      </At>
    </div>
  );
};

// =====================================================================
// 13 — 0:40.5–0:45  "Lewat jalur resmi, tanpa calo" → "Info lengkap: IG @kantahkabkuburaya" + tagline
// Tanpa logo kantor (permintaan Humas).
// =====================================================================
export const S13: React.FC = () => {
  const frame = useCurrentFrame();
  const aOut = interpolate(frame, [52, 60], [1, 0], clamp);
  return (
    <AbsoluteFill>
      {frame < 60 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: aOut,
            transform: `translateY(${(1 - aOut) * -40}px)`,
          }}
        >
          <Pop delay={0} dy={40}>
            <SlabTitle top={320} size={104}>
              Lewat jalur
              <br />
              resmi,
            </SlabTitle>
          </Pop>
          <Pop delay={8} dy={40} from={0.6}>
            <Sign
              size={100}
              rot={-3}
              style={{
                position: "absolute",
                top: 580,
                left: LEFT,
                width: TEXT_W,
              }}
            >
              TANPA CALO
            </Sign>
          </Pop>
          <Pop delay={12} dy={100}>
            <At x={360} y={830}>
              <StampCard w={340} h={300} rot={4} panel={PANEL}>
                <div style={{ position: "relative", width: 260, height: 260 }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 72,
                      top: 36,
                      opacity: 0.75,
                    }}
                  >
                    <Orang size={116} c={INK} />
                  </div>
                  <Dilarang size={260} c={TERRA} />
                </div>
              </StampCard>
            </At>
          </Pop>
        </div>
      ) : (
        <Penutup />
      )}
    </AbsoluteFill>
  );
};

const Penutup: React.FC = () => {
  const frame = useCurrentFrame() - 60;
  const s1 = spr(frame);
  const s2 = spr(frame - 6);
  const s3 = spr(frame - 14);
  const op = (f: number) => interpolate(f, [0, 5], [0, 1], clamp);
  return (
    <>
      <SlabTitle
        top={690}
        size={86}
        style={{
          opacity: op(frame),
          transform: `translateY(${(1 - s1) * 40}px)`,
        }}
      >
        Info lengkap:
      </SlabTitle>
      <div
        style={{
          position: "absolute",
          top: 870,
          left: LEFT,
          width: TEXT_W,
          opacity: op(frame - 6),
          transform: `translateY(${(1 - s2) * 60}px) scale(${0.8 + 0.2 * Math.min(1, s2)})`,
        }}
      >
        <Sign size={50} rot={-3}>
          IG @kantahkabkuburaya
        </Sign>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1080,
          left: LEFT,
          width: TEXT_W,
          opacity: op(frame - 14),
          transform: `translateY(${(1 - s3) * 30}px)`,
        }}
      >
        <LabelBar size={30} spacing={0.1}>
          Melayani, Profesional, Terpercaya
        </LabelBar>
      </div>
    </>
  );
};
