import { ChalkStrokes } from "@/components/chalk-strokes";
import strokes from "@/data/strokes.json";

/** As mesmas imagens e medidas do fundo em styles/about.css. */
const backdrops = {
  portrait: { src: "/lousa/lousa.webp", height: 1060 },
  timeline: { src: "/lousa/traj-fundo.webp", height: 1240 },
};

/**
 * A trilha e os rabiscos soltos do fundo, enquanto são riscados: todos ao mesmo
 * tempo, cada um pelo próprio traço. Só em telas largas.
 */
export function ChalkBackdrop({ name }: { name: keyof typeof backdrops }) {
  const { src, height } = backdrops[name];

  return (
    <svg
      aria-hidden="true"
      className="ink backdrop"
      height={height}
      viewBox={`0 0 1920 ${height}`}
      width="1920"
    >
      <mask
        height={height}
        id={`backdrop-${name}`}
        maskUnits="userSpaceOnUse"
        width="1920"
        x="0"
        y="0"
      >
        <ChalkStrokes together strokes={strokes.backdrops[name]} />
      </mask>
      <image
        data-src={src}
        height={height}
        mask={`url(#backdrop-${name})`}
        preserveAspectRatio="none"
        width="1920"
      />
    </svg>
  );
}
