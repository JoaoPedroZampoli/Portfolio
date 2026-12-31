"use client";

import clsx from "clsx";
import { useTheme } from "next-themes";
import { useState } from "react";
import { flushSync } from "react-dom";

interface ThemeSwitchProps {
  label: string;
}

export function ThemeSwitch({ label }: ThemeSwitchProps) {
  // `resolvedTheme`, não `theme`: com o padrão em "system" o `theme` vale a
  // string "system", e o primeiro clique não saberia de qual tema está saindo.
  const { resolvedTheme, setTheme } = useTheme();
  // O ícone só gira depois de um clique: trocar de idioma remonta o <html>, a
  // classe do tema sai e volta, e sem isto ele giraria sozinho.
  const [animated, setAnimated] = useState(false);

  /**
   * Troca o tema com um crossfade da página inteira, pela View Transitions
   * API: o navegador fotografa a página antes, aplica o tema novo e funde uma
   * foto na outra (duração e curva no globals.css).
   *
   * O `flushSync` é o que faz isso funcionar. O next-themes só aplica a classe
   * no <html> num `useEffect`; renderizando de forma síncrona, o React roda
   * esse efeito antes do callback retornar, e a foto "depois" já sai com o
   * tema novo.
   *
   * Sem suporte à API ou com movimento reduzido, a troca é instantânea — o
   * bloco `prefers-reduced-motion` do CSS não alcança os pseudo-elementos da
   * transição, então a checagem precisa ser feita aqui.
   */
  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    flushSync(() => setAnimated(true));

    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);

      return;
    }

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    // Com a aba escondida ou outro clique no meio, o navegador cancela só a
    // animação e rejeita `ready`; o tema troca do mesmo jeito. Um erro dentro
    // do callback continua aparecendo, por `updateCallbackDone`.
    transition.ready.catch(() => {});
  };

  return (
    <button
      aria-label={label}
      className={clsx("control theme-switch", animated && "animated")}
      title={label}
      type="button"
      onClick={toggleTheme}
    >
      {/*
          Os dois ícones vão no HTML e o CSS mostra o do tema de destino: lua no
          claro, sol no escuro. O servidor não sabe o tema, e escolher aqui
          faria o ícone errado piscar antes da hidratação.
        */}
      <svg
        aria-hidden="true"
        className="moon"
        fill="none"
        height="22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="22"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg
        aria-hidden="true"
        className="sun"
        fill="none"
        height="22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="22"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

export default ThemeSwitch;
