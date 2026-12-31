import type { RefObject } from "react";

import { useRef } from "react";
import { flushSync } from "react-dom";

const EASING = "cubic-bezier(0.3, 0.85, 0.2, 1)";

function cancelAnimations(grid: HTMLElement) {
  for (const element of [grid, ...Array.from(grid.children)]) {
    element.getAnimations().forEach((animation) => animation.cancel());
  }
}

/**
 * Anima a troca dos cartões de uma grade: quem sai some, quem fica desliza até
 * o novo lugar e quem chega entra em sequência.
 *
 * Usa a Web Animations API em vez de View Transitions porque nem todo navegador
 * tem a segunda. Os cartões ficam sempre montados, escondidos com `hidden`: é o
 * que permite medir de onde cada um parte e para onde vai.
 */
export function useGridTransition(ref: RefObject<HTMLElement | null>) {
  const turn = useRef(0);

  /** `stays` diz quem continua na tela; `commit` aplica o estado novo no React. */
  return async (stays: (card: HTMLElement) => boolean, commit: () => void) => {
    const grid = ref.current;
    const current = ++turn.current;

    if (
      !grid ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      if (grid) cancelAnimations(grid);
      commit();

      return;
    }

    const cards = Array.from(grid.children) as HTMLElement[];
    // De onde cada cartão parte, contando a animação que estiver no meio.
    const gridTop = grid.getBoundingClientRect().top;
    const gridHeight = grid.offsetHeight;
    const before = new Map(
      cards
        .filter((card) => !card.hidden)
        .map((card) => [card, card.getBoundingClientRect()]),
    );
    const leaving = Array.from(before.keys()).filter((card) => !stays(card));

    cancelAnimations(grid);

    const exits = leaving.map((card) =>
      card.animate(
        { opacity: [1, 0] },
        { duration: 200, easing: "ease-out", fill: "forwards" },
      ),
    );

    await Promise.allSettled(exits.map((exit) => exit.finished));

    // Outro filtro foi escolhido no meio do caminho.
    if (current !== turn.current) return;

    flushSync(commit);
    exits.forEach((exit) => exit.cancel());

    const newTop = grid.getBoundingClientRect().top;
    const newHeight = grid.offsetHeight;
    let order = 0;

    if (newHeight !== gridHeight) {
      grid.animate(
        {
          height: [`${gridHeight}px`, `${newHeight}px`],
          alignContent: ["start", "start"],
        },
        { duration: 500, easing: EASING },
      );
    }

    for (const card of cards.filter((item) => !item.hidden)) {
      const after = card.getBoundingClientRect();
      const origin = before.get(card);

      if (origin) {
        const x = origin.left - after.left;
        const y = origin.top - gridTop - (after.top - newTop);

        if (x || y) {
          card.animate(
            { transform: [`translate(${x}px, ${y}px)`, "none"] },
            { duration: 550, easing: EASING },
          );
        }
      } else {
        card.animate(
          { opacity: [0, 1], transform: ["translateY(28px)", "none"] },
          {
            duration: 500,
            delay: 50 * Math.min(order++, 5),
            easing: EASING,
            fill: "backwards",
          },
        );
      }
    }
  };
}
