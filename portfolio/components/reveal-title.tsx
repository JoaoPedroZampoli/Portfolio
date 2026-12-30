"use client";

import type { CSSProperties } from "react";

import clsx from "clsx";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";

interface RevealTitleProps {
  as: "h1" | "h2" | "h3";
  text: string;
  /** Idioma do texto, quando não é o da página. */
  lang?: string;
  /** Linha antes do texto, só no herói. */
  greeting?: string;
  /** Ano ou intervalo, ao lado do nome de um projeto. */
  year?: string;
  /** Torna o título um link, na lista de posts. */
  href?: string;
}

/**
 * Título que sobe palavra por palavra quando entra na tela. O texto que vem
 * depois, no mesmo elemento pai, surge em seguida (styles/motion.css).
 */
export function RevealTitle({
  as: Heading,
  text,
  lang,
  greeting,
  year,
  href,
}: RevealTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setSeen(true);
        observer.disconnect();
      },
      // A área vai muito além do topo: um título que ficou para trás num salto
      // (tecla End, posição restaurada) conta como visto, senão o texto que
      // depende dele seguiria escondido na tela.
      { rootMargin: "100000px 0px -7% 0px" },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const words = text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      <span
        className="word"
        style={{ "--n": Math.min(index, 9) } as CSSProperties}
      >
        <span>{word}</span>
      </span>
    </Fragment>
  ));

  return (
    <Heading ref={ref} className={clsx("reveal-title", seen && "seen")}>
      {greeting ? <span className="greeting">{greeting} </span> : null}
      {href ? (
        <Link href={href}>
          <span className="underlined">{words}</span>
        </Link>
      ) : (
        <span lang={lang}>{words}</span>
      )}
      {year ? (
        <>
          {" "}
          <span className="year">{year}</span>
        </>
      ) : null}
    </Heading>
  );
}
