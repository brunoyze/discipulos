export const locales = ["pt", "en", "es", "fr", "de", "it", "ru", "zh", "hi", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";
export const LOCALE_COOKIE = "lang";

/** Bandeira (código do país) e nome nativo de cada idioma. */
export const localeMeta: Record<Locale, { country: string; name: string; intl: string; dir: "ltr" | "rtl" }> = {
  pt: { country: "BR", name: "Português", intl: "pt-BR", dir: "ltr" },
  en: { country: "US", name: "English", intl: "en-US", dir: "ltr" },
  es: { country: "ES", name: "Español", intl: "es-ES", dir: "ltr" },
  fr: { country: "FR", name: "Français", intl: "fr-FR", dir: "ltr" },
  de: { country: "DE", name: "Deutsch", intl: "de-DE", dir: "ltr" },
  it: { country: "IT", name: "Italiano", intl: "it-IT", dir: "ltr" },
  ru: { country: "RU", name: "Русский", intl: "ru-RU", dir: "ltr" },
  zh: { country: "CN", name: "中文", intl: "zh-CN", dir: "ltr" },
  hi: { country: "IN", name: "हिन्दी", intl: "hi-IN", dir: "ltr" },
  ar: { country: "SA", name: "العربية", intl: "ar", dir: "rtl" },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (locales as readonly string[]).includes(v);
}

/** Escolhe o melhor idioma a partir do cabeçalho Accept-Language. */
export function matchLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  for (const part of acceptLanguage.split(",")) {
    const code = part.split(";")[0].trim().toLowerCase().slice(0, 2);
    if (isLocale(code)) return code;
  }
  return defaultLocale;
}

/** Substitui {chave} pelos valores. */
export function fmt(str: string, vars: Record<string, string | number>) {
  return str.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
