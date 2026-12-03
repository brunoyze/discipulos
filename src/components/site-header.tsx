import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { site } from "@/lib/site";
import { LanguagePicker } from "./language-picker";

export async function SiteHeader() {
  const [profile, { t, locale }] = await Promise.all([getCurrentProfile(), getI18n()]);
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-lg">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logoMark} alt={site.name} className="h-11 w-auto" />
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/sobre" className="hidden px-3 text-sm font-bold text-muted hover:text-brand md:inline">{t.nav.about}</Link>
          <LanguagePicker current={locale} label={t.nav.watchIn} />
          {profile ? (
            <Link href="/aulas" className="btn-primary btn-sm sm:px-5 sm:py-2.5 sm:text-sm">{t.nav.goToPlatform}</Link>
          ) : (
            <>
              <Link href="/entrar" className="btn-ghost btn-sm hidden sm:inline-flex">{t.nav.signIn}</Link>
              <Link href="/cadastro" className="btn-primary btn-sm sm:px-5 sm:py-2.5 sm:text-sm">{t.nav.signUp}</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export async function SiteFooter() {
  const { t } = await getI18n();
  return (
    <footer className="mt-auto border-t border-line">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-10 text-sm text-muted sm:flex-row">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logoMark} alt="" className="h-8 w-auto" />
          <span>{t.footer.madeWith}</span>
        </div>
        <div className="flex gap-5">
          <Link href="/sobre" className="hover:text-fg">{t.nav.about}</Link>
          <Link href="/privacidade" className="hover:text-fg">{t.footer.privacy}</Link>
          <Link href="/termos" className="hover:text-fg">{t.footer.terms}</Link>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
