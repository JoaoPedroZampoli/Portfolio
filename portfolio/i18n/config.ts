export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Campo de texto disponível nos dois idiomas. Os arquivos em `data/` guardam o
 * conteúdo neste formato para que uma única fonte sirva as duas rotas.
 */
export type Localized<T = string> = Record<Locale, T>;

/** Aceita também o valor solto, para o que é igual nos dois idiomas. */
export function pick(value: string | Localized, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}
