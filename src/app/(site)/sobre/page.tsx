import Link from "next/link";
import { site } from "@/lib/site";
import { getI18n } from "@/lib/i18n";
import { Eyebrow, Multiplica, Reflexo, Serif, Tarja } from "@/components/brand";
import { IconArrow } from "@/components/icons";

export const metadata = { title: "Sobre · Vinte anos" };

const family = ["João", "Tânia", "Johann", "Nicoly"];
const grew = ["Douglas", "Gabi", "Helena", "Maximus", "Gregório"];

function Photo({ src, alt, caption, className = "" }: { src: string; alt: string; caption?: string; className?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-[var(--radius-card)] bg-brand">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div className="grid aspect-[4/3] place-items-center p-10 text-white">
            <Multiplica className="w-48 text-white" strong />
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-3 px-2 font-serif text-sm italic text-muted">{caption}</figcaption>}
    </figure>
  );
}

export default async function Page() {
  const { t } = await getI18n();
  return (
    <main>
      {/* Abertura */}
      <section className="container-x grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>{t.nav.about}</Eyebrow>
          <h1 className="display mt-6 text-[clamp(3.5rem,9vw,7rem)] leading-[0.9] text-brand">
            <span className="block">Vinte</span>
            <Reflexo>anos</Reflexo>
          </h1>
          <p className="mt-12 max-w-md text-2xl leading-snug sm:text-3xl">
            <Serif>
              Há vinte anos, embarcávamos rumo à jornada missionária que mudaria para sempre as nossas vidas.
            </Serif>
          </p>
        </div>
        <Photo
          src={site.photos.departure}
          alt="João, Tânia, Johann e Nicoly no aeroporto, no dia do embarque"
          caption="O embarque, há vinte anos."
          className="lg:rotate-[1.5deg]"
        />
      </section>

      {/* O passo */}
      <section className="container-x pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="display text-3xl leading-snug sm:text-4xl">Não foi um salto no escuro.</p>
          <p className="mt-3 text-2xl leading-snug text-brand sm:text-3xl">
            <Serif>Foi um passo de obediência, dado à luz da vontade de Deus.</Serif>
          </p>
        </div>
      </section>

      {/* O preço */}
      <section className="container-x pb-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-8 sm:p-10">
            <Tarja className="text-xs">deixamos</Tarja>
            <p className="mt-6 text-xl font-extrabold leading-snug">Deixamos tudo por uma missão, e o preço foi alto.</p>
            <p className="mt-4 leading-relaxed text-muted">
              Ficaram para trás a família, a igreja e os amigos, a nossa língua, os sabores da nossa mesa, os sonhos de
              crescimento e a segurança da nossa terra.
            </p>
          </div>
          <div className="card p-8 sm:p-10">
            <Tarja className="text-xs">partimos</Tarja>
            <p className="mt-6 text-xl font-extrabold leading-snug">Partimos de mãos vazias:</p>
            <ul className="mt-4 space-y-2 text-muted">
              {[
                "sem reservas no banco,",
                "sem outro idioma nos lábios,",
                "sem experiência além das nossas fronteiras,",
                "sem um rosto conhecido à nossa espera.",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* A certeza */}
      <section className="container-x pb-20">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-brand px-6 py-16 text-white sm:px-14 sm:py-20">
          <Multiplica className="pointer-events-none absolute -end-12 top-6 w-[24rem] text-white opacity-25" />
          <p className="relative text-sm font-extrabold uppercase tracking-[0.3em] text-white/70">Mas levávamos uma certeza</p>
          <p className="relative mt-6 max-w-3xl font-serif text-3xl italic leading-snug sm:text-4xl">
            a presença de Deus ia conosco, e Ele já estava lá, à nossa frente, esperando para nos usar para a Sua glória.
          </p>
        </div>
      </section>

      {/* Hoje */}
      <section className="container-x grid items-center gap-12 pb-20 lg:grid-cols-[1.1fr_1fr]">
        <Photo src={site.author.photo} alt="João e Tânia Petreceli" caption="João e Tânia, hoje." className="lg:-rotate-[1.5deg]" />
        <div>
          <p className="text-2xl font-extrabold leading-snug">Pagamos um preço, e ainda o pagamos.</p>
          <p className="mt-2 text-2xl leading-snug">
            <Serif>E, mesmo assim, faríamos tudo de novo.</Serif>
          </p>
          <p className="display mt-6 text-4xl text-brand">Tudo por Ele. Tudo para Ele.</p>
          <p className="mt-8 leading-relaxed text-muted">
            Somos gratos a Deus e também a muitos irmãos e igrejas que caminham conosco até hoje.
          </p>
        </div>
      </section>

      {/* Ebenézer */}
      <section className="container-x pb-20">
        <div className="rounded-[2.25rem] bg-fg px-6 py-16 text-center text-white sm:py-20">
          <p className="mx-auto max-w-2xl font-serif text-3xl italic leading-snug sm:text-4xl">
            “Até aqui nos ajudou o Senhor.” Em tudo Ele nos sustentou.
          </p>
          <p className="mt-4 text-sm font-bold uppercase tracking-[0.25em] text-white/60">1 Samuel 7:12</p>
          <div className="mt-10">
            <Tarja className="text-sm">Soli Deo Gloria</Tarja>
          </div>
        </div>
      </section>

      {/* A família */}
      <section className="container-x pb-24">
        <div className="card p-8 text-center sm:p-12">
          <Eyebrow className="justify-center">Família Petreceli</Eyebrow>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {family.map((n) => (
              <span key={n} className="rounded-full bg-brand px-5 py-2.5 text-lg font-extrabold text-white">{n}</span>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-xl text-lg">
            <Serif>Hoje não somos mais somente quatro: a família cresceu.</Serif>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {grew.map((n) => (
              <span key={n} className="rounded-full bg-accent-soft px-5 py-2.5 text-lg font-extrabold text-accent">{n}</span>
            ))}
          </div>
          <Multiplica className="mx-auto mt-10 w-56 text-brand" />
          <Link href="/#cursos" className="btn-primary btn-lg mt-8">
            {t.landing.ctaCourses} <IconArrow className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </main>
  );
}
