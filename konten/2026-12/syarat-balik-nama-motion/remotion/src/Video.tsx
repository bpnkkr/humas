import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { FONT, H, LEFT, RIGHT, SAFE_BOTTOM, SAFE_TOP, SCENES, SceneId, sec, W } from "./brand";
import { Landscape, Texture } from "./style";
import {
  CatatanSumber,
  PapanBerkas,
  S01,
  S02,
  S03,
  S04,
  S05,
  S06,
  S07,
  S08a,
  S08b,
  S08c,
  S08d,
  S08e,
  S08f,
  S09,
  S10,
  S11,
  S12,
  S13,
} from "./Scenes";

const MAP: Record<SceneId, React.FC> = {
  s01: S01,
  s02: S02,
  s03: S03,
  s04: S04,
  s05: S05,
  s06: S06,
  s07: S07,
  s08a: S08a,
  s08b: S08b,
  s08c: S08c,
  s08d: S08d,
  s08e: S08e,
  s08f: S08f,
  s09: S09,
  s10: S10,
  s11: S11,
  s12: S12,
  s13: S13,
};

export type VideoProps = { showSafeZone: boolean };

// Lapisan panduan zona aman (hanya untuk pemeriksaan, default mati)
const SafeZone: React.FC = () => {
  const red = "rgba(255,0,0,0.28)";
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: SAFE_TOP, background: red }} />
      <div style={{ position: "absolute", left: 0, top: SAFE_BOTTOM, width: W, height: H - SAFE_BOTTOM, background: red }} />
      <div style={{ position: "absolute", left: 0, top: SAFE_TOP, width: LEFT, height: SAFE_BOTTOM - SAFE_TOP, background: "rgba(255,160,0,0.3)" }} />
      <div style={{ position: "absolute", left: RIGHT, top: SAFE_TOP, width: W - RIGHT, height: SAFE_BOTTOM - SAFE_TOP, background: "rgba(255,160,0,0.3)" }} />
    </AbsoluteFill>
  );
};

export const SyaratBalikNama: React.FC<VideoProps> = ({ showSafeZone }) => {
  const s7 = SCENES.find((s) => s.id === "s07")!;
  const s8e = SCENES.find((s) => s.id === "s08e")!;
  const s8f = SCENES.find((s) => s.id === "s08f")!;
  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: "#6E4A5A" }}>
      {/* Lanskap global (suasana senja ↔ siang, parallax pelan) */}
      <Landscape />
      {/* Papan berkas: judul "Siapkan berkas ini" + papan kertas, adegan 7–8e */}
      <Sequence name="papan-berkas" from={sec(s7.start)} durationInFrames={sec(s8e.end) - sec(s7.start)}>
        <PapanBerkas />
      </Sequence>
      {SCENES.map((s) => {
        const C = MAP[s.id];
        return (
          <Sequence key={s.id} name={s.id} from={sec(s.start)} durationInFrames={sec(s.end) - sec(s.start)} premountFor={0}>
            <C />
          </Sequence>
        );
      })}
      <Sequence name="catatan-sumber" from={sec(s7.start)} durationInFrames={sec(s8f.end) - sec(s7.start)}>
        <CatatanSumber />
      </Sequence>
      {/* Tekstur linen + vignette di atas semua lapisan */}
      <Texture />
      {showSafeZone ? <SafeZone /> : null}
    </AbsoluteFill>
  );
};
