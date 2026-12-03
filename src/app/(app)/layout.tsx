import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { site } from "@/lib/site";
import { initials } from "@/lib/format";
import { signOut } from "@/app/actions/auth";
import { LanguagePicker } from "@/components/language-picker";
import { IconLogout } from "@/components/icons";
import { AppNav, MobileNav } from "./nav";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const profile = await requireUser();
  const { t, locale } = await getI18n();
  const items = [
    { href: "/aulas", label: t.nav.home, icon: "home" as const, exact: true },
    { href: "/aulas/duvidas", label: t.nav.myQuestions, icon: "chat" as const },
    { href: "/perfil", label: t.nav.profile, icon: "user" as const },
    ...(profile.role === "admin" ? [{ href: "/admin", label: t.nav.admin, icon: "shield" as const }] : []),
  ];

  return (
    <div className="flex min-h-screen bg-bg">
      {/* Barra lateral (desktop) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-e border-line/70 bg-bg px-4 py-6 lg:flex">
        <Link href="/" className="px-2" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logoMark} alt={site.name} className="h-10 w-auto" />
        </Link>
        <AppNav items={items} className="mt-10" />
        <div className="mt-auto space-y-3">
          <LanguagePicker current={locale} label={t.nav.watchIn} align="start" direction="up" full />
          <div className="flex items-center gap-3 rounded-2xl bg-surface p-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-xs font-extrabold text-white">
              {initials(profile.full_name || profile.email)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{profile.full_name || t.dash.greetingFallback}</p>
              <p className="truncate text-xs text-muted">{profile.email}</p>
            </div>
            <form action={signOut}>
              <button title={t.nav.signOut} className="rounded-full p-1.5 text-muted hover:bg-surface-2 hover:text-fg">
                <IconLogout className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topo (celular) */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line/70 bg-bg/90 px-4 backdrop-blur lg:hidden">
          <Link href="/" aria-label={site.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logoMark} alt={site.name} className="h-9 w-auto" />
          </Link>
          <div className="flex items-center gap-2">
            <LanguagePicker current={locale} label={t.nav.watchIn} />
            <form action={signOut}>
              <button title={t.nav.signOut} className="rounded-full p-2 text-muted hover:bg-surface-2">
                <IconLogout className="h-5 w-5" />
              </button>
            </form>
          </div>
        </header>
        <div className="flex-1 pb-24 lg:pb-0">{children}</div>
        <MobileNav items={items} />
      </div>
    </div>
  );
}
