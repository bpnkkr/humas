import { loadFont } from "@remotion/fonts";
import { Composition, staticFile } from "remotion";
import { FONT, FPS, H, TOTAL_FRAMES, W } from "./brand";
import { SyaratBalikNama } from "./Video";

// Inter (SIL OFL 1.1, lihat public/fonts/LICENSE-Inter.txt) — pengganti sementara huruf brand kit.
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
