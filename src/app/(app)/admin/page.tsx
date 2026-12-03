import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Admin" };

function daysAgo(n: number) {
  return new Date(Date.now() - n * 864e5).toISOString();
}

export default async function Page() {
  const supabase = await createClient();
  const weekAgo = daysAgo(7);
  const count = (q: PromiseLike<{ count: number | null }>) => q.then((r) => r.count ?? 0);

  const [students, newStudents, lessons, pending, completions, recentQuestions, topLessons] = await Promise.all([
    count(supabase.from("profiles").select("*", { count: "exact", head: true })),
    count(supabase.from("profiles").select("*", { count: "exact", head: true }).gte("created_at", weekAgo)),
    count(supabase.from("lessons").select("*", { count: "exact", head: true })),
    count(supabase.from("questions").select("*", { count: "exact", head: true }).eq("resolved", false)),
    count(supabase.from("progress").select("*", { count: "exact", head: true })),
    supabase
      .from("questions")
      .select("id, body, created_at, profiles(full_name), lessons(title)")
      .eq("resolved", false)
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.from("progress").select("lesson_id, lessons(title)").limit(5000),
  ]);

  const tally = new Map<string, { title: string; n: number }>();
  for (const r of (topLessons.data ?? []) as unknown as { lesson_id: string; lessons: { title: string } | null }[]) {
    const t = tally.get(r.lesson_id) ?? { title: r.lessons?.title ?? "—", n: 0 };
    t.n++;
    tally.set(r.lesson_id, t);
  }
  const top = [...tally.values()].sort((a, b) => b.n - a.n).slice(0, 5);

  const stats = [
    { label: "Alunos cadastrados", value: students, hint: `+${newStudents} nos últimos 7 dias` },
    { label: "Perguntas sem resposta", value: pending, hint: "aguardando você", href: "/admin/perguntas" },
    { label: "Aulas", value: lessons, hint: "cadastradas" },
    { label: "Aulas concluídas", value: completions, hint: "por todos os alunos" },
  ];

  return (
    <main>
      <h1 className="text-2xl font-bold">Painel</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const body = (
            <>
              <p className="text-xs uppercase tracking-wide text-muted">{s.label}</p>
              <p className="mt-2 text-3xl font-bold tabular-nums">{s.value}</p>
              <p className="mt-1 text-xs text-muted">{s.hint}</p>
            </>
          );
          return s.href ? (
            <Link key={s.label} href={s.href} className="card p-5 hover:border-brand/60">{body}</Link>
          ) : (
            <div key={s.label} className="card p-5">{body}</div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Perguntas pendentes</h2>
            <Link href="/admin/perguntas" className="text-xs text-brand">Ver todas →</Link>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {(recentQuestions.data ?? []).length === 0 && <li className="py-3 text-sm text-muted">Tudo respondido 🎉</li>}
            {((recentQuestions.data ?? []) as unknown as {
              id: string; body: string; created_at: string;
              profiles: { full_name: string } | null; lessons: { title: string } | null;
            }[]).map((q) => (
              <li key={q.id} className="py-3 text-sm">
                <p className="line-clamp-2">{q.body}</p>
                <p className="mt-1 text-xs text-muted">
                  {q.profiles?.full_name} · {q.lessons?.title} · {formatDateTime(q.created_at)}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <h2 className="font-semibold">Aulas mais concluídas</h2>
          <ul className="mt-4 divide-y divide-line">
            {top.length === 0 && <li className="py-3 text-sm text-muted">Ainda sem dados.</li>}
            {top.map((t) => (
              <li key={t.title} className="flex justify-between py-3 text-sm">
                <span>{t.title}</span>
                <span className="tabular-nums text-muted">{t.n}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
