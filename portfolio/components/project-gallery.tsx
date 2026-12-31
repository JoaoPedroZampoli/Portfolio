"use client";

import type { Locale } from "@/i18n/config";
import type { Project } from "@/types";

import clsx from "clsx";
import NextImage from "next/image";
import { useState } from "react";

interface ProjectGalleryProps {
  screens: NonNullable<Project["screens"]>;
  locale: Locale;
}

/** Telas de um projeto, uma por aba. */
export function ProjectGallery({ screens, locale }: ProjectGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="gallery">
      <div className="screens">
        {screens.map((screen, index) => (
          <NextImage
            key={screen.src}
            fill
            alt={screen.alt[locale]}
            aria-hidden={index === active ? undefined : true}
            className={clsx(index === active && "visible")}
            sizes="(min-width: 1240px) 680px, (min-width: 861px) 56vw, 92vw"
            src={screen.src}
            style={{ objectPosition: screen.position }}
          />
        ))}
      </div>
      <div className="tabs">
        {screens.map((screen, index) => (
          <button
            key={screen.src}
            aria-pressed={index === active}
            type="button"
            onClick={() => setActive(index)}
          >
            {screen.label[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProjectGallery;
