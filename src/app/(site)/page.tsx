import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { getCourses } from "@/lib/queries";
import { site } from "@/lib/site";
import { initials } from "@/lib/format";

export default async function Home() {
  const [profile, courses] = await Promise.all([getCurrentProfile(), getCourses()]);
  const cta = profile ? { href: "/aulas", label: "Ir para minhas aulas" } : { href: "/cadastro", label: "Cadastre-se grátis" };

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{ background: "radial-gradient(60% 60% at 70% 0%, var(--brand) 0%, transparent 60%)" }}
        />
        <div className="container-x relative py-24 sm:py-32">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand">100% gratuito</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{site.description}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={cta.href} className="btn-primary px-6 py-3 text-base">{cta.label}</Link>
            <a href="#cursos" className="btn-ghost px-6 py-3 text-base">Ver cursos</a>
          </div>
        </div>
      </section>

      {/* Cursos */}
      <section id="cursos" className="container-x py-20">
        <h2 className="text-2xl font-bold sm:text-3xl">Cursos</h2>
        <p className="mt-2 text-muted">{site.tagline}</p>
        {courses.length === 0 ? (
          <p className="mt-10 text-muted">Em breve novos cursos por aqui.</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => (
              <Link
                key={c.id}
                href={profile ? `/aulas/${c.slug}` : "/cadastro"}
                className="card group overflow-hidden transition hover:border-brand/60"
              >
                <div className="aspect-video bg-surface-2">
                  {c.cover_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.cover_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full place-items-center text-4xl font-black text-brand/40">
                      {initials(c.title)}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-semibold group-hover:text-brand">{c.title}</h3>
                  {c.description && <p className="mt-2 line-clamp-3 text-sm text-muted">{c.description}</p>}
                  <p className="mt-4 text-xs text-muted">
                    {c.modules.length} {c.modules.length === 1 ? "módulo" : "módulos"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Sobre */}
      <section className="border-y border-line bg-surface">
        <div className="container-x grid items-center gap-10 py-20 md:grid-cols-[220px_1fr]">
          <div className="mx-auto aspect-square w-48 overflow-hidden rounded-2xl bg-surface-2 md:w-full">
            {site.author.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.author.photo} alt={site.author.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center text-5xl font-black text-brand">
                {initials(site.author.name)}
              </div>
            )}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">Quem ensina</p>
            <h2 className="mt-2 text-3xl font-bold">{site.author.name}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{site.author.bio}</p>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="container-x py-20">
        <h2 className="text-2xl font-bold sm:text-3xl">Como funciona</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            ["1", "Crie sua conta", "Cadastro gratuito com e-mail e senha."],
            ["2", "Assista às aulas", "No seu ritmo, acompanhando o seu progresso."],
            ["3", "Tire suas dúvidas", "Pergunte em cada aula e receba respostas."],
          ].map(([n, t, d]) => (
            <div key={n} className="card p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-bold text-brand-fg">{n}</span>
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </div>
          ))}
        </div>
        {!profile && (
          <div className="mt-12 text-center">
            <Link href="/cadastro" className="btn-primary px-8 py-3 text-base">Começar agora</Link>
          </div>
        )}
      </section>
    </main>
  );
}
