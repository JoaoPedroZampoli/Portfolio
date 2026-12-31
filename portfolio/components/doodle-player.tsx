"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import type { ReactNode } from "react";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "doodles";

interface DoodlePlayerProps {
  labels: Dictionary["about"]["doodles"];
  children: ReactNode;
}

/**
 * Página Sobre, com o botão que para os desenhos (WCAG 2.2.2). Eles só andam
 * enquanto estão na tela, e quem pediu menos movimento começa com tudo parado.
 */
export function DoodlePlayer({ labels, children }: DoodlePlayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let choice: string | null = null;

    try {
      choice = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Sem armazenamento: segue a preferência do sistema.
    }

    setPlaying(
      choice
        ? choice === "playing"
        : !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

    const doodles = ref.current?.querySelectorAll<HTMLElement>(".doodle") ?? [];
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          (target as HTMLElement).dataset.onScreen = String(isIntersecting);
          if (isIntersecting) onScreen.add(target);
          else onScreen.delete(target);
        }
        setVisible(onScreen.size > 0);
      },
      { threshold: 0.15 },
    );

    doodles.forEach((doodle) => observer.observe(doodle));

    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next = !playing;

    setPlaying(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "playing" : "paused");
    } catch {
      // A escolha vale só nesta página.
    }
  };

  return (
    <div ref={ref} className={clsx("page about", playing && "playing")}>
      <button
        aria-label={playing ? labels.pauseLabel : labels.playLabel}
        className={clsx("doodle-toggle", visible && "shown")}
        type="button"
        onClick={toggle}
      >
        <svg aria-hidden="true" viewBox="0 0 20 20">
          <path
            d={
              playing ? "M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" : "M5 2.5v15L17 10z"
            }
          />
        </svg>
        <span>{playing ? labels.pause : labels.play}</span>
      </button>
      {children}
    </div>
  );
}
