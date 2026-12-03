import { Eyebrow, Monograma, Multiplica, Reflexo, Serif, Tarja } from "@/components/brand";
import { Flag } from "@/components/flag";
import { ProgressBar } from "@/components/progress-bar";
import { IconArrow, IconPlay } from "@/components/icons";
import { locales, localeMeta } from "@/lib/i18n/config";

export const metadata = { title: "Identidade visual" };

const colors = [
  ["Roxo Discípulo", "--brand", "#661FFF", "bg-brand text-white"],
  ["Roxo Profundo", "--brand-ink", "#4B12C8", "bg-brand-ink text-white"],
  ["Roxo Névoa", "--brand-soft", "#F1EBFF", "bg-brand-soft text-brand-ink"],
  ["Coral Fazendo", "--accent", "#FE5250", "bg-accent text-white"],
  ["Coral Névoa", "--accent-soft", "#FFECEB", "bg-accent-soft text-accent"],
  ["Tinta", "--fg", "#1C1430", "bg-fg text-white"],
  ["Lilás Cinza", "--muted", "#6E6488", "bg-muted text-white"],
  ["Superfície", "--surface", "#F7F5FB", "bg-surface text-fg ring-1 ring-line"],
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card-line p-6 sm:p-8">
      <Eyebrow>{title}</Eyebrow>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="space-y-6">
      <div>
        <h1 className="display text-4xl text-brand"><Reflexo>Identidade visual</Reflexo></h1>
        <p className="mt-6 max-w-2xl text-muted">
          Referência viva da marca. O guia completo está em <code className="rounded bg-surface px-1.5">docs/identidade-visual.md</code>.
          Toda tela nova deve usar só o que aparece aqui.
        </p>
      </div>

      <Block title="Conceito">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="display text-5xl leading-[0.95] text-brand">
              <Reflexo>Discípulos</Reflexo>
              <span className="mt-2 block"><Tarja className="align-middle text-[0.4em]">fazendo</Tarja></span>
              <span className="block">discípulos</span>
            </p>
            <p className="mt-6 text-2xl"><Serif>Um discípulo reflete outro.</Serif></p>
          </div>
          <Multiplica className="w-64 text-brand" />
        </div>
      </Block>

      <Block title="Cores">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map(([name, token, hex, cls]) => (
            <div key={token} className={`rounded-3xl p-5 ${cls}`}>
              <p className="font-extrabold">{name}</p>
              <p className="mt-6 font-mono text-xs opacity-80">{token}</p>
              <p className="font-mono text-sm">{hex}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">Proporção: ~70% branco/superfícies · 20% roxo · 10% coral.</p>
      </Block>

      <Block title="Tipografia">
        <p className="display text-5xl">Nunito Black: títulos</p>
        <p className="mt-3 font-serif text-3xl italic">Fraunces itálico: a frase com emoção</p>
        <p className="mt-3 text-lg">Nunito Regular: texto corrido, leitura confortável em qualquer tela.</p>
        <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.3em] text-accent">Sobretítulo · caixa alta espaçada</p>
      </Block>

      <Block title="Elementos de assinatura">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card p-6">
            <p className="display text-3xl text-brand"><Reflexo>Reflexo</Reflexo></p>
            <p className="mt-6 text-sm text-muted">Um por página, no título principal.</p>
          </div>
          <div className="card p-6">
            <Tarja className="text-sm">Tarja</Tarja>
            <p className="mt-6 text-sm text-muted">Palavra-ação, 1 a 3 palavras.</p>
          </div>
          <div className="card flex items-center gap-4 p-6">
            <Monograma className="h-16 w-16 text-3xl" />
            <p className="text-sm text-muted">Monograma e favicon.</p>
          </div>
        </div>
      </Block>

      <Block title="Botões e componentes">
        <div className="flex flex-wrap items-center gap-3">
          <span className="btn-primary">Primário <IconArrow className="h-4 w-4" /></span>
          <span className="btn-accent"><IconPlay className="h-4 w-4" /> Continuar</span>
          <span className="btn-dark">Escuro</span>
          <span className="btn-ghost">Secundário</span>
          <span className="rounded-full bg-success/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-success">respondida</span>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-accent">aguardando</span>
        </div>
        <div className="mt-6 max-w-sm"><ProgressBar value={0.62} /></div>
      </Block>

      <Block title="Idiomas (bandeirinhas)">
        <div className="flex flex-wrap gap-3">
          {locales.map((l) => (
            <span key={l} className="flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-sm font-semibold">
              <Flag locale={l} /> {localeMeta[l].name}
            </span>
          ))}
        </div>
      </Block>
    </main>
  );
}
