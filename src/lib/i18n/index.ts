import "server-only";
import { cookies, headers } from "next/headers";
import { cache } from "react";
import { fmt, isLocale, LOCALE_COOKIE, localeMeta, matchLocale, type Locale } from "./config";
import type { Dict } from "./dict/pt";

const loaders: Record<Locale, () => Promise<{ default: Dict }>> = {
  pt: () => import("./dict/pt"),
  en: () => import("./dict/en"),
  es: () => import("./dict/es"),
  fr: () => import("./dict/fr"),
  de: () => import("./dict/de"),
  it: () => import("./dict/it"),
  ru: () => import("./dict/ru"),
  zh: () => import("./dict/zh"),
  hi: () => import("./dict/hi"),
  ar: () => import("./dict/ar"),
};

export const getLocale = cache(async (): Promise<Locale> => {
  const c = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(c)) return c;
  return matchLocale((await headers()).get("accept-language"));
});

/** Dicionário do idioma atual + utilitários. */
export const getI18n = cache(async () => {
  const locale = await getLocale();
  const t = (await loaders[locale]()).default;
  const meta = localeMeta[locale];
  return {
    locale,
    t,
    meta,
    fmt,
    date: (iso: string) =>
      new Date(iso).toLocaleDateString(meta.intl, { day: "2-digit", month: "short", year: "numeric", timeZone: "America/Sao_Paulo" }),
    dateTime: (iso: string) =>
      new Date(iso).toLocaleString(meta.intl, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }),
  };
});
