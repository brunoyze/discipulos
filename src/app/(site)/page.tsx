import Image from "next/image";
import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { allLessons, getCourses } from "@/lib/queries";
import { getI18n } from "@/lib/i18n";
import { isLocale, locales } from "@/lib/i18n/config";
import { site } from "@/lib/site";
import { youtubeThumb } from "@/lib/youtube";
import { Eyebrow, Multiplica, Reflexo, Serif, Tarja } from "@/components/brand";
import { Flag } from "@/components/flag";
import { IconArrow, IconBook, IconChat, IconPlay } from "@/components/icons";

export default async function Home() {
  const [profile, courses, { t, fmt, locale }] = await Promise.all([getCurrentProfile(), getCourses(), getI18n()]);
  const L = t.landing;
  const cta = profile ? { href: "/aulas", label: t.nav.goToPlatform } : { href: "/cadastro", label: L.ctaStart };
  const sorted = [...courses].sort((a, b) => Number(b.language === locale) - Number(a.language === locale));

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {L.free}
            </span>
            {locale === "pt" ? (
              <h1 className="mt-8">
                <Image
                  src={site.logoMark}
                  alt={site.name}
                  width={928}
                  height={360}
                  className="h-auto w-full max-w-xl"
                  unoptimized
                />
              </h1>
            ) : (
              <h1 className="display mt-8 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] text-brand">
                <Reflexo>{L.heroBefore}</Reflexo>
                <span className="mt-[0.18em] block">
                  <Tarja className="text-[0.42em] align-middle">{L.heroMiddle}</Tarja>
                </span>
                <span className="mt-[0.12em] block">{L.heroAfter}</span>
              </h1>
            )}
            <p className="mt-8 max-w-xl text-2xl leading-snug text-fg sm:text-3xl">
              <Serif>{L.heroLead}</Serif>
            </p>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{L.heroText}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href={cta.href} className="btn-primary btn-lg shadow-xl shadow-brand/25">
                {cta.label} <IconArrow className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <a href="#cursos" className="btn-ghost btn-lg">{L.ctaCourses}</a>
            </div>
          </div>

          <div className="relative">
            <div className="card relative overflow-hidden bg-brand p-8 text-white sm:p-10">
              <div className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-white/10" />
              <div className="pointer-events-none absolute -bottom-20 -start-16 h-56 w-56 rounded-full bg-accent/30 blur-2xl" />
              <Multiplica className="relative mx-auto w-full max-w-sm text-white" strong />
              <div className="relative mt-6 flex items-end justify-between gap-4">
                <p className="max-w-[16rem] text-xl leading-snug">
                  <Serif>{L.manifestoTitle}</Serif>
                </p>
                <span dir="ltr" className="display text-5xl text-white/90">1→8</span>
              </div>
            </div>
            <div className="absolute -bottom-5 start-6 flex items-center gap-3 rounded-full bg-bg py-2 pe-4 ps-2 shadow-xl shadow-brand/15">
              <span className="flex gap-1">
                {locales.slice(0, 5).map((l) => (
                  <Flag key={l} locale={l} className="h-4 w-6" />
                ))}
              </span>
              <span className="text-sm font-bold">+{locales.length - 5}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MANIFESTO ---------- */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-fg px-6 py-16 text-white sm:px-14 sm:py-20">
          <Multiplica className="pointer-events-none absolute -end-10 top-8 w-[26rem] text-brand-fg/20" />
          <Eyebrow className="relative" onDark>{L.manifestoEyebrow}</Eyebrow>
          <h2 className="display relative mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">
            {L.manifestoTitle}
          </h2>
          <p className="relative mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{L.manifestoText}</p>
          <div className="relative mt-12 grid gap-4 sm:grid-cols-3">
            {[
              [L.value1Title, L.value1Text, <IconBook key="b" />],
              [L.value2Title, L.value2Text, <IconPlay key="p" />],
              [L.value3Title, L.value3Text, <IconChat key="c" />],
            ].map(([title, text, icon], i) => (
              <div key={i} className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-white">{icon}</span>
                <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TRILHAS ---------- */}
      <section id="cursos" className="container-x scroll-mt-24 py-24">
        <Eyebrow>{L.coursesEyebrow}</Eyebrow>
        <h2 className="display mt-4 text-4xl sm:text-5xl">{L.coursesTitle}</h2>
        {sorted.length === 0 ? (
          <div className="card mt-10 flex items-center gap-4 p-8 text-muted">
            <Multiplica className="h-16 w-20 text-brand" /> {L.coursesEmpty}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((c) => {
              const firstVideo = allLessons(c)[0]?.youtube_id;
              const cover = c.cover_url ?? (firstVideo ? youtubeThumb(firstVideo) : null);
              return (
                <Link key={c.id} href={profile ? `/aulas/${c.slug}` : "/cadastro"} className="group">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-brand">
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cover} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="flex h-full flex-col justify-between p-6 text-white">
                        <Multiplica className="h-20 w-24 text-white" />
                        <p className="display text-2xl leading-tight">{c.title}</p>
                      </div>
                    )}
                    <span className="absolute end-3 top-3 rounded-full bg-bg/90 p-1.5 shadow">
                      <Flag locale={isLocale(c.language) ? c.language : "pt"} />
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold group-hover:text-brand">{c.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {fmt(c.modules.length === 1 ? L.modulesOne : L.modulesMany, { n: c.modules.length })}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* ---------- QUEM ENSINA + COMO FUNCIONA ---------- */}
      <section className="container-x grid gap-6 pb-24 lg:grid-cols-2">
        <div className="card flex flex-col p-8 sm:p-10">
          <Eyebrow>{L.aboutEyebrow}</Eyebrow>
          <div className="mt-6 flex items-center gap-5">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-3xl bg-brand">
              {site.author.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.author.photo} alt={site.author.name} className="h-full w-full object-cover" />
              ) : (
                <div className="display grid h-full place-items-center text-3xl text-white">JP</div>
              )}
            </div>
            <h2 className="display text-3xl">{site.author.name}</h2>
          </div>
          <p className="mt-6 leading-relaxed text-muted">{L.aboutBio}</p>
          <Link href="/sobre" className="mt-auto inline-flex items-center gap-2 pt-8 font-bold text-brand">
            {L.aboutCta} <IconArrow className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
        <div className="card p-8 sm:p-10">
          <Eyebrow>{L.howEyebrow}</Eyebrow>
          <h2 className="display mt-4 text-3xl">{L.howTitle}</h2>
          <ol className="mt-8 space-y-5">
            {[
              [L.step1Title, L.step1Text],
              [L.step2Title, L.step2Text],
              [L.step3Title, L.step3Text],
            ].map(([title, text], i) => (
              <li key={i} className="flex gap-4">
                <span className="display grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white">{i + 1}</span>
                <div>
                  <p className="font-extrabold">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- CHAMADA FINAL ---------- */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-brand-soft px-6 py-16 text-center sm:py-20">
          <h2 className="display mx-auto max-w-2xl text-4xl leading-tight text-brand sm:text-5xl">{L.finalTitle}</h2>
          <p className="mt-4 text-lg text-muted">{L.finalText}</p>
          <Link href={cta.href} className="btn-primary btn-lg mt-10 shadow-xl shadow-brand/25">
            {cta.label} <IconArrow className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </main>
  );
}
