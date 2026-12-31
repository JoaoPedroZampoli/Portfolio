import type { Locale } from "@/i18n/config";

import NextImage from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Hero } from "@/components/hero";
import { ProjectCover } from "@/components/project-cover";
import { ProjectDetails } from "@/components/project-details";
import { ProjectGallery } from "@/components/project-gallery";
import { RevealTitle } from "@/components/reveal-title";
import { projects } from "@/data/projects";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/lib/navigation";

const large = projects.filter((project) => project.featured === "large");
const medium = projects.filter((project) => project.featured === "medium");

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <div className="page home">
      <Hero dict={dict} locale={typedLocale} />

      {/* Projetos em destaque */}
      <section className="container section">
        <RevealTitle as="h2" text={dict.home.featuredTitle} />

        {large.map((project) => (
          <article key={project.slug} className="project project-large">
            <div>
              <ProjectDetails
                as="h3"
                dict={dict}
                locale={typedLocale}
                project={project}
              />
            </div>
            <ProjectGallery
              locale={typedLocale}
              screens={project.screens ?? []}
            />
          </article>
        ))}

        <div className="projects-medium">
          {medium.map((project) => (
            <article key={project.slug} className="project">
              <ProjectCover
                aspectRatio={1.5}
                cover={project.cover}
                locale={typedLocale}
              />
              <ProjectDetails
                as="h3"
                dict={dict}
                locale={typedLocale}
                project={project}
              />
            </article>
          ))}
        </div>

        <p className="all-projects">
          <Link
            className="button secondary"
            href={localePath(typedLocale, "/projects")}
          >
            {dict.home.allProjects}
          </Link>
        </p>
      </section>

      {/* Chamada para a página Sobre */}
      <section className="warm">
        <div className="container about-teaser">
          <NextImage
            alt=""
            height={400}
            sizes="200px"
            src="/MyPhoto.jpg"
            width={400}
          />
          <div>
            <RevealTitle as="h2" text={dict.home.aboutTitle} />
            <p>{dict.home.aboutText}</p>
            <Link
              className="button secondary"
              href={localePath(typedLocale, "/about")}
            >
              {dict.home.aboutCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
