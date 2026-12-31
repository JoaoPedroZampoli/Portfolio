"use client";

import type { ReactNode } from "react";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

/** Tempo até a última parte da lousa ser riscada (ver styles/about.css). */
const DRAWING_MS = 2800;
/** Tempo de escrita de uma linha, e o máximo para o texto todo da lousa. */
const LINE_SECONDS = 0.13;
const TEXT_SECONDS = 2;
/** Quanto a lousa espera pelas imagens antes de começar mesmo sem elas. */
const IMAGES_MS = 1000;

interface ChalkBoardProps {
  className: "portrait" | "timeline";
  children: ReactNode;
}

/**
 * O CSS escreve uma linha por vez, mas só o navegador sabe quantas linhas cada
 * texto ocupa. Aqui cada um recebe esse número e quantas vêm antes dele.
 */
function measureLines(board: HTMLElement) {
  let before = 0;

  board.querySelectorAll<HTMLElement>(".handwritten").forEach((element) => {
    const height = element.getBoundingClientRect().height;
    const lines = Math.max(
      1,
      Math.round(height / parseFloat(getComputedStyle(element).lineHeight)),
    );

    element.style.setProperty("--lines", String(lines));
    element.style.setProperty("--before", String(before));
    before += lines;
  });
  board.style.setProperty(
    "--line-time",
    `${Math.min(LINE_SECONDS, TEXT_SECONDS / Math.max(1, before))}s`,
  );
}

/**
 * As imagens dos SVGs que são riscados. Com o endereço já no HTML, o navegador
 * as baixaria até no celular, onde esses desenhos não aparecem.
 *
 * Termina quando todas puderem ser pintadas, ou em IMAGES_MS.
 */
async function loadImages(board: HTMLElement) {
  if (!window.matchMedia("(min-width: 1200px)").matches) return;
  const elements = board.querySelectorAll<SVGImageElement>("image[data-src]");
  const images = Array.from(elements, (element) => {
    const image = new Image();

    image.src = element.dataset.src ?? "";
    element.setAttribute("href", image.src);

    return image.decode();
  });

  await Promise.race([
    Promise.allSettled(images),
    new Promise((resolve) => setTimeout(resolve, IMAGES_MS)),
  ]);
}

/** Lousa da página Sobre: é riscada a giz quando entra na tela. */
export function ChalkBoard({ className, children }: ChalkBoardProps) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"blank" | "drawing" | "drawn">("blank");

  useEffect(() => {
    const board = ref.current;

    if (!board) return;
    // Já adianta o download; quem espera por ele é o observer.
    void loadImages(board);

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      async (entries) => {
        // Uma chamada pode trazer várias medidas da mesma lousa.
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        // De novo, porque a janela pode ter alargado desde que a página abriu.
        await loadImages(board);
        if (cancelled) return;
        measureLines(board);
        setState("drawing");
        timer = setTimeout(() => setState("drawn"), DRAWING_MS);
      },
      { rootMargin: "0px 0px -22% 0px" },
    );

    observer.observe(board);

    return () => {
      cancelled = true;
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section
      ref={ref}
      className={clsx("board", className, state !== "blank" && state)}
    >
      {children}
    </section>
  );
}
