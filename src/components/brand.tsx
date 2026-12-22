/**
 * Elementos de assinatura da marca "Discípulos Fazendo Discípulos".
 * Use sempre estes componentes — veja docs/identidade-visual.md.
 */

/** Palavra de ação em bordô entre os traços da marca. */
export function Tarja({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.6em] text-[0.8em] font-bold uppercase leading-none tracking-[0.3em] text-accent before:h-px before:w-[1.4em] before:bg-current after:h-px after:w-[1.4em] after:bg-current ${className}`}
    >
      {children}
    </span>
  );
}

/** O reflexo: a palavra e seu espelho — um discípulo reflete outro. Só para textos curtos (uma linha). */
export function Reflexo({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      <span className="relative z-10">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[0.82em] block select-none"
        style={{
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,.35), transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,.35), transparent 70%)",
        }}
      >
        <span className="block -scale-y-100">{children}</span>
      </span>
    </span>
  );
}

/** Sobretítulo de seção com o traço da marca. */
export function Eyebrow({ children, className = "", onDark = false }: {
  children: React.ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <p className={`flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.3em] ${onDark ? "text-accent-soft" : "text-accent"} ${className}`}>
      <span className="inline-block h-[3px] w-6 rounded-full bg-current" />
      {children}
    </p>
  );
}

/** Acento editorial: serifa itálica para a palavra que carrega emoção. */
export function Serif({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`font-serif font-normal italic ${className}`}>{children}</span>;
}

/**
 * A árvore da multiplicação: 1 → 2 → 4 → 8.
 * Símbolo gráfico da marca para fundos e ilustrações.
 */
export function Multiplica({
  className = "",
  strong = false,
  animated = false,
}: { className?: string; strong?: boolean; animated?: boolean }) {
  const levels = [1, 2, 4, 8];
  const w = 320;
  const h = 260;
  const pts = levels.map((n, li) =>
    Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5) * w) / n, y: 30 + li * 66, li })),
  );
  const lines: { x1: number; y1: number; x2: number; y2: number; level: number }[] = [];
  pts.forEach((row, li) => {
    if (li === 0) return;
    row.forEach((p, i) => {
      const parent = pts[li - 1][Math.floor(i / 2)];
      lines.push({ x1: parent.x, y1: parent.y, x2: p.x, y2: p.y, level: li });
    });
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden fill="none">
      {lines.map((l, i) => (
        <path
          key={i}
          d={`M${l.x1} ${l.y1} C ${l.x1} ${(l.y1 + l.y2) / 2}, ${l.x2} ${(l.y1 + l.y2) / 2}, ${l.x2} ${l.y2}`}
          stroke="currentColor"
          strokeOpacity={strong ? 0.5 : 0.25}
          strokeWidth={2.5}
          strokeLinecap="round"
          pathLength={animated ? 1 : undefined}
          className={animated ? "multiplication-branch" : undefined}
          style={animated ? { animationDelay: `${l.level * 240}ms` } : undefined}
        />
      ))}
      {pts.flat().map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.li === 0 ? 14 : 11 - p.li * 1.5}
          fill={p.li === 0 ? (animated ? "var(--accent-soft)" : "var(--accent)") : "currentColor"}
          fillOpacity={p.li === 0 ? 1 : strong ? 0.9 : 0.55}
          className={animated ? "multiplication-node" : undefined}
          style={animated ? { animationDelay: `${p.li * 240 + 180}ms` } : undefined}
        />
      ))}
    </svg>
  );
}

/** Marca compacta (monograma) para avatares, ícones e espaços pequenos. */
export function Monograma({ className = "" }: { className?: string }) {
  return (
    <span className={`relative grid aspect-square place-items-center overflow-hidden rounded-2xl bg-brand text-white ${className}`}>
      <span className="display leading-none">D</span>
      <span className="absolute bottom-[18%] h-[8%] w-[46%] rounded-full bg-accent" />
    </span>
  );
}
