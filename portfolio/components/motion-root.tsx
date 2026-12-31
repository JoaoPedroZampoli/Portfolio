"use client";

import { useLayoutEffect } from "react";

/**
 * Põe `motion` no <html> antes da primeira pintura, para os títulos já nascerem
 * escondidos em vez de piscar. Se a hidratação não acontecer em 4 segundos,
 * tira a classe e o texto aparece: o conteúdo nunca depende do script. Nesse caso
 * a hidratação não a põe de volta, senão esconderia o que já está sendo lido.
 */
const script = `(function(){var r=document.documentElement;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;r.classList.add("motion");setTimeout(function(){if(!r.dataset.hydrated){r.classList.remove("motion");r.dataset.motionLate="true"}},4000)})()`;

export function MotionRoot() {
  // Trocar de idioma remonta o <html>, e a classe vai embora junto.
  useLayoutEffect(() => {
    const root = document.documentElement;

    root.dataset.hydrated = "true";
    root.classList.toggle(
      "motion",
      !root.dataset.motionLate &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  // `text/plain` no cliente pelo mesmo motivo do script de tema: ver providers.tsx.
  return (
    <script
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    />
  );
}
