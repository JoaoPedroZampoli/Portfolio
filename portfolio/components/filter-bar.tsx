"use client";

import clsx from "clsx";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

interface FilterBarProps {
  options: { id: string; label: string }[];
  active: string;
  label: string;
  onChange: (id: string) => void;
}

/** Botões de filtro, com um fundo que desliza até o escolhido. */
export function FilterBar({
  options,
  active,
  label,
  onChange,
}: FilterBarProps) {
  const bar = useRef<HTMLDivElement>(null);
  // Vazio até medir: no HTML do servidor quem pinta o ativo é o próprio botão.
  const [clipPath, setClipPath] = useState("");
  const [slides, setSlides] = useState(false);

  const measure = () => {
    const button = bar.current?.querySelector<HTMLElement>(
      ":scope > [aria-pressed='true']",
    );

    if (!bar.current || !button) return;

    const { offsetLeft: x, offsetTop: y, offsetWidth, offsetHeight } = button;
    const right = bar.current.clientWidth - x - offsetWidth;
    const bottom = bar.current.clientHeight - y - offsetHeight;

    setClipPath(`inset(${y}px ${right}px ${bottom}px ${x}px round 12px)`);
  };

  useLayoutEffect(measure, [active]);

  // As medidas mudam com a janela e quando a fonte termina de carregar.
  useEffect(() => {
    const fix = () => {
      setSlides(false);
      measure();
    };

    window.addEventListener("resize", fix);
    void document.fonts.ready.then(fix);

    return () => window.removeEventListener("resize", fix);
  }, []);

  return (
    <div
      ref={bar}
      aria-label={label}
      className={clsx("filters", clipPath && "enhanced")}
      role="group"
    >
      {options.map((option) => (
        <button
          key={option.id}
          aria-pressed={option.id === active}
          type="button"
          onClick={() => {
            setSlides(true);
            onChange(option.id);
          }}
        >
          {option.label}
        </button>
      ))}
      {clipPath ? (
        <div
          inert
          aria-hidden="true"
          className={clsx("highlight", slides && "slides")}
          style={{ clipPath }}
        >
          {options.map((option) => (
            <button key={option.id} type="button">
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
