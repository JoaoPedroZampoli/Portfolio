"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";

interface BackToTopProps {
  label: string;
}

/** Botão no canto inferior direito, visível depois de rolar meia tela. */
export function BackToTop({ label }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight / 2);

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  const goToTop = () => {
    // Suave ou instantâneo conforme o `scroll-behavior` do globals.css.
    window.scrollTo({ top: 0 });
    // O botão some ao chegar no topo; sem isto o foco do teclado se perderia.
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <button
      aria-label={label}
      className={clsx("back-to-top", visible && "visible")}
      title={label}
      type="button"
      onClick={goToTop}
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="22"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

export default BackToTop;
