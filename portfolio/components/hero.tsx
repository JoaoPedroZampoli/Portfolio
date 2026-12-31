import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

import NextImage from "next/image";
import Link from "next/link";

import { RevealTitle } from "@/components/reveal-title";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { localePath } from "@/lib/navigation";

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function Hero({ locale, dict }: HeroProps) {
  const coverAlt = (slug: string) =>
    projects.find((project) => project.slug === slug)?.cover.alt[locale] ?? "";

  return (
    <section className="map">
      <div className="container hero">
        <div>
          <RevealTitle
            as="h1"
            greeting={dict.home.greeting}
            text={siteConfig.shortName}
          />
          <p>{dict.home.intro}</p>
          <div className="actions">
            <Link className="button" href={localePath(locale, "/projects")}>
              {dict.home.ctaProjects}
            </Link>
            <Link
              className="button secondary"
              href={localePath(locale, "/contact")}
            >
              {dict.home.ctaContact}
            </Link>
            {siteConfig.showResume && (
              <a className="button secondary" href={siteConfig.resume[locale]}>
                {dict.home.ctaResume}
              </a>
            )}
          </div>
        </div>

        <div className="collage">
          <div className="photo">
            <NextImage
              fill
              priority
              alt={dict.home.photoAlt}
              sizes="(min-width: 1240px) 420px, (min-width: 861px) 34vw, min(74vw, 385px)"
              src="/about-me.jpg"
            />
          </div>
          <Link className="left" href={localePath(locale, "/projects#kerana")}>
            <NextImage
              fill
              priority
              alt={coverAlt("kerana")}
              sizes="(min-width: 861px) 210px, 36vw"
              src="/projectimages/Kerana1.webp"
            />
          </Link>
          <Link className="right" href={localePath(locale, "/projects#vapt")}>
            <NextImage
              fill
              priority
              alt={coverAlt("vapt")}
              sizes="(min-width: 861px) 270px, 46vw"
              src="/projectimages/VAptInicio.webp"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
