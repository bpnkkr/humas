import React from "react";
import {
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BLUE, WHITE } from "./brand";

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Pegas pop dengan sedikit overshoot (± 6–8 frame)
export const usePop = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.55 },
  });
};

// Progres keluar pada n frame terakhir adegan (0 → 1)
export const useExit = (n: number) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return interpolate(frame, [durationInFrames - n, durationInFrames], [0, 1], clamp);
};

type PopProps = {
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  dy?: number;
};

// Teks/elemen masuk: slide-up + pop
export const PopIn: React.FC<PopProps> = ({ delay = 0, children, style, dy = 60 }) => {
  const frame = useCurrentFrame();
  const s = usePop(delay);
  const opacity = interpolate(frame - delay, [0, 4], [0, 1], clamp);
  return (
    <div
      style={{
        ...style,
        opacity,
        transform: `translateY(${(1 - s) * dy}px) scale(${0.92 + 0.08 * s})`,
        transformOrigin: "left center",
      }}
    >
      {children}
    </div>
  );
};

// Blok sorot biru di belakang kata kunci (latar putih)
export const Mark: React.FC<{ delay?: number; children: React.ReactNode }> = ({
  delay = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 7], [0, 1], clamp);
  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 0.16em" }}>
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "0.06em",
          bottom: "0.02em",
          background: BLUE,
          borderRadius: 14,
          transform: `scaleX(${p})`,
          transformOrigin: "left center",
        }}
      />
      <span style={{ position: "relative", color: interpolateColors(p, [0, 1], [BLUE, WHITE]) }}>
        {children}
      </span>
    </span>
  );
};

// Garis bawah putih yang tergambar kiri → kanan (latar biru)
export const Underline: React.FC<{ delay?: number; children: React.ReactNode; color?: string }> = ({
  delay = 0,
  children,
  color = WHITE,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 9], [0, 1], clamp);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "-0.06em",
          height: 12,
          borderRadius: 6,
          background: color,
          transform: `scaleX(${p})`,
          transformOrigin: "left center",
        }}
      />
    </span>
  );
};
