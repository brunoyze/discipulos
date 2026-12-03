import Link from "next/link";
import { site } from "@/lib/site";
import { getI18n } from "@/lib/i18n";
import { Multiplica } from "./brand";
import { LanguagePicker } from "./language-picker";

export async function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const { t, locale } = await getI18n();
  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={site.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logoMark} alt={site.name} className="h-10 w-auto" />
          </Link>
          <LanguagePicker current={locale} label={t.nav.watchIn} />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
          <h1 className="display text-4xl leading-tight text-brand">{title}</h1>
          {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
          <div className="mt-10">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-brand lg:block">
        <div className="absolute -end-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 -start-24 h-80 w-80 rounded-full bg-accent/40 blur-3xl" />
        <div className="relative flex h-full flex-col items-center justify-center p-16 text-white">
          <Multiplica className="w-full max-w-md text-white" strong />
          <p className="mt-10 max-w-sm text-center font-serif text-3xl italic leading-snug">
            {t.landing.manifestoTitle}
          </p>
        </div>
      </div>
    </main>
  );
}

export async function AuthLegal() {
  const { t } = await getI18n();
  return (
    <p className="mt-6 text-center text-xs leading-relaxed text-muted">
      {t.auth.agree} <Link href="/termos" className="underline">{t.auth.terms}</Link> {t.auth.and}{" "}
      <Link href="/privacidade" className="underline">{t.auth.privacy}</Link>.
    </p>
  );
}
