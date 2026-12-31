"use client";

import type { Locale } from "@/i18n/config";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { switchLocalePath } from "@/lib/navigation";

interface LocaleSwitchProps {
  locale: Locale;
  /** Escrito no idioma de destino: é para quem não lê o da página. */
  label: string;
}

/** Leva a esta mesma página no outro idioma. */
export function LocaleSwitch({ locale, label }: LocaleSwitchProps) {
  const pathname = usePathname();
  const next: Locale = locale === "pt" ? "en" : "pt";
  const lang = next === "pt" ? "pt-BR" : "en";

  return (
    <Link
      aria-label={`${next.toUpperCase()}: ${label}`}
      className="control"
      href={switchLocalePath(pathname, next)}
      hrefLang={lang}
      lang={lang}
      title={label}
      onClick={() => {
        // Persiste a escolha para que o proxy respeite na próxima visita.
        document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {next.toUpperCase()}
    </Link>
  );
}

export default LocaleSwitch;
