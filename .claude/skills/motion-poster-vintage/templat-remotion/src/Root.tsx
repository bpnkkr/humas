import { loadFont } from "@remotion/fonts";
import { Composition, staticFile } from "remotion";
import { FONT, FPS, H, SLAB, TOTAL_FRAMES, W } from "./brand";
import { SyaratBalikNama } from "./Video";

// Inter (SIL OFL 1.1, lihat public/fonts/LICENSE-Inter.txt) — label, subtitle, stempel.
const weights: Array<[string, string, string]> = [
  ["Inter-Regular.otf", "400", "normal"],
  ["Inter-SemiBold.otf", "600", "normal"],
  ["Inter-SemiBoldItalic.otf", "600", "italic"],
  ["Inter-Bold.otf", "700", "normal"],
  ["Inter-ExtraBold.otf", "800", "normal"],
  ["Inter-Black.otf", "900", "normal"],
];
weights.forEach(([file, weight, style]) => {
  loadFont({ family: FONT, url: staticFile(`fonts/${file}`), weight, style });
});

// Alfa Slab One (SIL OFL 1.1, lihat public/fonts/LICENSE-AlfaSlabOne.txt; berkas dari paket npm @fontsource/alfa-slab-one 5.3.1).
loadFont({ family: SLAB, url: staticFile("fonts/AlfaSlabOne-Regular.woff2"), weight: "400", style: "normal" });

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SyaratBalikNama"
      component={SyaratBalikNama}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={{ showSafeZone: false }}
    />
  );
};
