import type { Locale } from "@/i18n/config";
import type { Project } from "@/types";

import clsx from "clsx";
import NextImage from "next/image";

interface ProjectCoverProps {
  cover: Project["cover"];
  locale: Locale;
  aspectRatio: number;
}

/** Imagem de um projeto num quadro de cantos arredondados. */
export function ProjectCover({
  cover,
  locale,
  aspectRatio,
}: ProjectCoverProps) {
  const image = {
    alt: cover.alt[locale],
    sizes: "(min-width: 1240px) 540px, (min-width: 861px) 45vw, 92vw",
    src: cover.src,
    style: { objectPosition: cover.position },
  };

  return (
    <div
      className={clsx("cover", cover.slide && "slide")}
      style={{ aspectRatio }}
    >
      {cover.slide ? (
        <NextImage {...image} alt={image.alt} height={810} width={1440} />
      ) : (
        <NextImage {...image} fill alt={image.alt} />
      )}
    </div>
  );
}
