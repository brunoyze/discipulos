import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { site } from "@/lib/site";
import { signOut } from "@/app/actions/auth";
import { initials } from "@/lib/format";

export async function Header() {
  const profile = await getCurrentProfile();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logoMark} alt={site.name} className="h-11 w-auto" />
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          {profile ? (
            <>
              <Link href="/aulas" className="btn-ghost btn-sm">Minhas aulas</Link>
              {profile.role === "admin" && (
                <Link href="/admin" className="btn-ghost btn-sm">Admin</Link>
              )}
              <Link
                href="/perfil"
                title={profile.full_name ?? ""}
                className="grid h-8 w-8 place-items-center rounded-full bg-surface-2 text-xs font-semibold"
              >
                {initials(profile.full_name || profile.email)}
              </Link>
              <form action={signOut}>
                <button className="text-muted hover:text-fg text-xs px-2">Sair</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/entrar" className="btn-ghost btn-sm">Entrar</Link>
              <Link href="/cadastro" className="btn-primary btn-sm">Cadastre-se grátis</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line py-8 text-center text-xs text-muted">
      <p>© {new Date().getFullYear()} {site.name}</p>
      <p className="mt-2 space-x-4">
        <Link href="/privacidade" className="hover:text-fg">Política de Privacidade</Link>
        <Link href="/termos" className="hover:text-fg">Termos de Uso</Link>
      </p>
    </footer>
  );
}
