import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import { CopyEmail } from "@/components/copy-email";
import { JacareiMap } from "@/components/jacarei-map";
import { RevealTitle } from "@/components/reveal-title";
import { siteConfig } from "@/config/site";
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

  return { title: dict.nav.contact, description: dict.contact.description };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const typedLocale = locale as Locale;
  const dict = getDictionary(typedLocale);

  const channels = [
    {
      title: "LinkedIn",
      href: siteConfig.links.linkedin,
      text: dict.contact.linkedin,
    },
    {
      title: "GitHub",
      href: siteConfig.links.github,
      text: dict.contact.github,
    },
    {
      title: "Lattes",
      href: siteConfig.links.lattes,
      text: dict.contact.lattes,
    },
  ];

  return (
    <div className="page contact">
      <div className="container">
        <div>
          <RevealTitle as="h1" text={dict.contact.title} />
          <p className="lead">{dict.contact.subtitle}</p>
          <a className="email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
          <div className="actions">
            <a className="button" href={`mailto:${siteConfig.email}`}>
              {dict.contact.write}
            </a>
            <CopyEmail
              copiedLabel={dict.contact.copied}
              copyLabel={dict.contact.copy}
              email={siteConfig.email}
              failedLabel={dict.contact.copyFailed}
            />
          </div>
        </div>

        <div className="contact-card">
          <JacareiMap />
          <p className="place">
            <b>{dict.contact.locationTitle}</b>
            <span>{dict.contact.location}</span>
          </p>
          <ul>
            {channels.map((channel) => (
              <li key={channel.title}>
                <a href={channel.href}>
                  <span>
                    <b>{channel.title}</b>
                    <small>{channel.text}</small>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M8 7h9v9M17 7L7 17" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
