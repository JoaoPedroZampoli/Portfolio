import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

import NextImage from "next/image";
import { notFound } from "next/navigation";

import { ChalkBackdrop } from "@/components/chalk-backdrop";
import { ChalkBoard } from "@/components/chalk-board";
import { ChalkTitle } from "@/components/chalk-title";
import { DoodlePlayer } from "@/components/doodle-player";
import { Doodles } from "@/components/doodles";
import { RevealTitle } from "@/components/reveal-title";
import { Timeline } from "@/components/timeline";
import { boardDoodles } from "@/data/doodles";
import { events, skills, timeline } from "@/data/experience";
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

  return { title: dict.nav.about, description: dict.about.description };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  return (
    <DoodlePlayer labels={dict.about.doodles}>
      {/* Apresentação */}
      <ChalkBoard className="portrait">
        <ChalkBackdrop name="portrait" />
        <Doodles items={boardDoodles} origin="center" />
        <div className="container section">
          <div className="frame">
            <NextImage
              priority
              alt={dict.about.portraitAlt}
              className="photo"
              height={760}
              sizes="310px"
              src="/MyPhoto.jpg"
              width={760}
            />
            <NextImage
              alt=""
              className="frame-border"
              height={880}
              sizes="400px"
              src="/lousa/moldura.webp"
              width={880}
            />
          </div>
          <div className="panel">
            <ChalkTitle as="h1" text={dict.about.title} />
            {dict.about.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="handwritten">
                {paragraph}
              </p>
            ))}
            <dl>
              {dict.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </ChalkBoard>

      {/* Trajetória */}
      <ChalkBoard className="timeline">
        <ChalkBackdrop name="timeline" />
        <Timeline
          entries={timeline}
          locale={typedLocale}
          title={dict.about.timelineTitle}
        />
      </ChalkBoard>

      {/* Voluntariado e eventos */}
      <section className="warm">
        <div className="container events">
          <RevealTitle as="h2" text={dict.about.eventsTitle} />
          <div className="text-columns">
            {events.map((event) => (
              <div key={event.title.pt}>
                <h3>{event.title[typedLocale]}</h3>
                <p>{event.text[typedLocale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Com o que trabalho */}
      <section className="container section skills">
        <RevealTitle as="h2" text={dict.about.skillsTitle} />
        <div className="text-columns">
          {skills.map((group) => (
            <div key={group.title.pt}>
              <h3>{group.title[typedLocale]}</h3>
              <p>{group.text[typedLocale]}</p>
            </div>
          ))}
        </div>
      </section>
    </DoodlePlayer>
  );
}
