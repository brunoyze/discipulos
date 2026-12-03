import Link from "next/link";
import { getCourses, allLessons } from "@/lib/queries";
import { createCourse, move } from "@/app/actions/admin";
import { SubmitButton } from "@/components/submit-button";
import { Flag } from "@/components/flag";
import { isLocale } from "@/lib/i18n/config";

export const metadata = { title: "Cursos" };

export default async function Page() {
  const courses = await getCourses();
  return (
    <main>
      <h1 className="text-2xl font-bold">Cursos e aulas</h1>

      <form action={createCourse} className="card mt-6 grid gap-3 p-5 sm:grid-cols-[1fr_auto]">
        <input name="title" required placeholder="Nome do novo curso" className="input" />
        <SubmitButton pendingText="Criando…">+ Criar curso</SubmitButton>
      </form>

      <ul className="mt-6 space-y-3">
        {courses.length === 0 && <li className="text-sm text-muted">Nenhum curso ainda.</li>}
        {courses.map((c, i) => (
          <li key={c.id} className="card flex items-center gap-4 p-4">
            <div className="flex flex-col">
              <form action={move.bind(null, "courses", c.id, -1)}>
                <button disabled={i === 0} className="px-1 text-muted hover:text-fg disabled:opacity-20" title="Subir">▲</button>
              </form>
              <form action={move.bind(null, "courses", c.id, 1)}>
                <button disabled={i === courses.length - 1} className="px-1 text-muted hover:text-fg disabled:opacity-20" title="Descer">▼</button>
              </form>
            </div>
            <Flag locale={isLocale(c.language) ? c.language : "pt"} className="h-5 w-7" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{c.title}</p>
              <p className="text-xs text-muted">
                {c.modules.length} módulos · {allLessons(c).length} aulas
              </p>
            </div>
            <span
              className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                c.published ? "bg-success/10 text-success" : "bg-surface-2 text-muted"
              }`}
            >
              {c.published ? "publicado" : "rascunho"}
            </span>
            <Link href={`/admin/cursos/${c.id}`} className="btn-ghost btn-sm">Editar</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
