import type { ChalkStroke } from "@/types";

import { ChalkStrokes } from "@/components/chalk-strokes";
import strokes from "@/data/strokes.json";

const titles: Record<string, ChalkStroke[] | undefined> = strokes.titles;

interface ChalkTitleProps {
  as: "h1" | "h2";
  text: string;
}

/**
 * Título escrito letra a letra na lousa. Enquanto é escrito quem aparece é o
 * SVG, com a mesma fonte e na mesma linha de base; no fim fica só o texto. Um
 * título sem traços em data/strokes.json só aparece aos poucos.
 */
export function ChalkTitle({ as: Heading, text }: ChalkTitleProps) {
  const lines = titles[text];

  if (!lines) return <Heading>{text}</Heading>;
  const id = `title-${Heading}`;

  return (
    <Heading className="traced">
      {/* 300 unidades = 1em, com o zero na linha de base. */}
      <svg aria-hidden="true" className="ink" viewBox="0 -300 300 300">
        <mask
          height="600"
          id={id}
          maskUnits="userSpaceOnUse"
          width="6000"
          x="-30"
          y="-400"
        >
          <ChalkStrokes strokes={lines} />
        </mask>
        <text fill="currentColor" fontSize="300" mask={`url(#${id})`}>
          {text}
        </text>
      </svg>
      <span>{text}</span>
    </Heading>
  );
}
