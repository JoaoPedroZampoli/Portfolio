import type { ChalkStroke } from "@/types";
import type { CSSProperties } from "react";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

interface ChalkStrokesProps {
  strokes: ChalkStroke[];
  /** Risca todos ao mesmo tempo, em vez de um depois do outro. */
  together?: boolean;
}

/**
 * O caminho da mão, usado como máscara. Num desenho ou título é um traço por
 * vez, cada um com uma fatia do tempo proporcional ao comprimento. A animação
 * está em styles/about.css; o atraso inicial vem de `--delay`, do elemento em
 * volta.
 */
export function ChalkStrokes({ strokes, together }: ChalkStrokesProps) {
  const total = strokes.reduce((sum, { length }) => sum + length, 0);
  // Limites para nada ser brusco nem lento demais.
  const seconds = clamp(total / 1500, 0.7, 1.5);
  let drawn = 0;

  return (
    <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
      {strokes.map(({ d, width, length }, index) => {
        const time = together
          ? clamp(length / 400, 0.4, 1.6)
          : (length / total) * seconds;
        // Juntos, mas não em uníssono: até meio segundo de diferença.
        const start = together
          ? ((index * 7) % 11) * 0.05
          : (drawn / total) * seconds;

        drawn += length;

        return (
          <path
            key={d}
            className="stroke"
            d={d}
            pathLength={1}
            strokeWidth={width}
            style={
              {
                "--start": `${start.toFixed(2)}s`,
                "--time": `${time.toFixed(2)}s`,
              } as CSSProperties
            }
          />
        );
      })}
    </g>
  );
}
