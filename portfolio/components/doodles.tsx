import type { ChalkStroke, DoodleProps } from "@/types";
import type { CSSProperties } from "react";

import clsx from "clsx";

import { ChalkStrokes } from "@/components/chalk-strokes";
import strokes from "@/data/strokes.json";

const traces: Record<string, ChalkStroke[] | undefined> = strokes.doodles;

interface DoodlesProps {
  items: DoodleProps[];
  /** `center`: o `x` é a distância até o meio da página. `left`: até a borda. */
  origin: "center" | "left";
}

/**
 * Desenhos a giz animados. Só aparecem em telas largas (styles/about.css).
 *
 * Enquanto a lousa é riscada aparece o SVG: o primeiro quadro da imagem,
 * revelado ao longo dos próprios traços. Depois ele some e o fundo, com os 8
 * quadros, assume.
 */
export function Doodles({ items, origin }: DoodlesProps) {
  return (
    <div aria-hidden="true" className="doodles">
      {items.map((doodle, index) => (
        <i
          key={doodle.name}
          className={clsx(
            "doodle",
            doodle.rests && "rests",
            traces[doodle.name] && "traced",
          )}
          style={
            {
              left:
                origin === "center"
                  ? `calc(50% + ${doodle.x}px)`
                  : `${doodle.x}px`,
              top: `${doodle.y}px`,
              width: `${doodle.size}px`,
              height: `${doodle.size}px`,
              backgroundImage: `url("/desenhos/${doodle.name}.webp")`,
              // Em volta do texto, a ordem é embaralhada: a da lista vai da
              // esquerda para a direita e pareceria uma varredura.
              "--order":
                origin === "center" ? (index * 5) % items.length : index,
              "--duration": `${doodle.duration}s`,
            } as CSSProperties
          }
        >
          <Tracing name={doodle.name} />
        </i>
      ))}
    </div>
  );
}

function Tracing({ name }: { name: string }) {
  const lines = traces[name];

  if (!lines) return null;

  return (
    <svg className="ink" viewBox="0 0 300 300">
      <mask
        height="300"
        id={`doodle-${name}`}
        maskUnits="userSpaceOnUse"
        width="300"
        x="0"
        y="0"
      >
        <ChalkStrokes strokes={lines} />
      </mask>
      <image
        height="300"
        data-src={`/desenhos/${name}.webp`}
        mask={`url(#doodle-${name})`}
        preserveAspectRatio="none"
        width="2400"
      />
    </svg>
  );
}
