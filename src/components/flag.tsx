import { BR, CN, DE, ES, FR, IN, IT, RU, SA, US } from "country-flag-icons/react/3x2";
import type { Locale } from "@/lib/i18n/config";

const FLAGS: Record<Locale, typeof BR> = { pt: BR, en: US, es: ES, fr: FR, de: DE, it: IT, ru: RU, zh: CN, hi: IN, ar: SA };

/** Bandeirinha arredondada do idioma. */
export function Flag({ locale, className = "h-4 w-6" }: { locale: Locale; className?: string }) {
  const F = FLAGS[locale] ?? BR;
  return <F className={`inline-block shrink-0 overflow-hidden rounded-[4px] ring-1 ring-black/10 ${className}`} aria-hidden />;
}
