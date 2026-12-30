import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { ProjectsExplorer } from "@/components/projects-explorer";
import { RevealTitle } from "@/components/reveal-title";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return { title: dict.projects.title, description: dict.projects.subtitle };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <div className="page">
      <div className="map page-title">
        <div className="container">
          <RevealTitle as="h1" text={dict.projects.title} />
          <p>{dict.projects.subtitle}</p>
        </div>
      </div>
      <ProjectsExplorer dict={dict} locale={typedLocale} />
    </div>
  );
}
