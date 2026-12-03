import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/format";
import { setResolved } from "@/app/actions/admin";
import { answerQuestion } from "@/app/actions/student";
import { SubmitButton } from "@/components/submit-button";

export const metadata = { title: "Perguntas" };

type Row = {
  id: string;
  body: string;
  created_at: string;
  resolved: boolean;
  lesson_id: string;
  profiles: { full_name: string | null; email: string | null } | null;
  lessons: { title: string; modules: { courses: { slug: string; title: string } | null } | null } | null;
  answers: { id: string; body: string; is_official: boolean; profiles: { full_name: string | null } | null }[];
};

export default async function Page({ searchParams }: PageProps<"/admin/perguntas">) {
  const { filtro } = await searchParams;
  const showAll = filtro === "todas";
  const supabase = await createClient();
  let q = supabase
    .from("questions")
    .select(
      "id, body, created_at, resolved, lesson_id, profiles(full_name, email), lessons(title, modules(courses(slug, title))), answers(id, body, is_official, profiles(full_name))",
    )
    .order("created_at", { ascending: false })
    .limit(200);
  if (!showAll) q = q.eq("resolved", false);
  const { data } = await q;
  const rows = (data as unknown as Row[]) ?? [];

  return (
    <main>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Perguntas</h1>
        <div className="flex gap-1 rounded-lg bg-surface p-1 text-sm">
          <Link href="/admin/perguntas" className={`rounded-md px-3 py-1 ${!showAll ? "bg-surface-2 font-semibold" : "text-muted"}`}>Pendentes</Link>
          <Link href="/admin/perguntas?filtro=todas" className={`rounded-md px-3 py-1 ${showAll ? "bg-surface-2 font-semibold" : "text-muted"}`}>Todas</Link>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {rows.length === 0 && <p className="text-sm text-muted">Nenhuma pergunta {showAll ? "" : "pendente"} 🎉</p>}
        {rows.map((r) => {
          const course = r.lessons?.modules?.courses;
          const lessonPath = course ? `/aulas/${course.slug}/${r.lesson_id}` : "/admin/perguntas";
          return (
            <article key={r.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>
                  <strong className="text-fg">{r.profiles?.full_name || "Aluno"}</strong> ({r.profiles?.email}) ·{" "}
                  {formatDateTime(r.created_at)}
                </span>
                <Link href={lessonPath} className="text-brand hover:underline">
                  {course?.title} › {r.lessons?.title}
                </Link>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{r.body}</p>

              {r.answers.map((a) => (
                <div key={a.id} className={`mt-3 rounded-lg p-3 text-sm ${a.is_official ? "border border-brand/30 bg-brand/5" : "bg-surface-2/50"}`}>
                  <span className="text-xs font-semibold">{a.profiles?.full_name}{a.is_official && " · oficial"}</span>
                  <p className="mt-1 whitespace-pre-line">{a.body}</p>
                </div>
              ))}

              <form action={answerQuestion.bind(null, r.id, "/admin/perguntas")} className="mt-4 space-y-2">
                <textarea name="body" required rows={2} placeholder="Sua resposta (fica marcada como oficial)…" className="input" />
                <div className="flex flex-wrap gap-2">
                  <SubmitButton className="btn-primary btn-sm" pendingText="Enviando…">Responder</SubmitButton>
                </div>
              </form>
              <form action={setResolved.bind(null, r.id, !r.resolved)} className="mt-2">
                <button className="text-xs text-muted hover:text-fg">
                  {r.resolved ? "Marcar como pendente" : "Marcar como resolvida sem responder"}
                </button>
              </form>
            </article>
          );
        })}
      </div>
    </main>
  );
}
