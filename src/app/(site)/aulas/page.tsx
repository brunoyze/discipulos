import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { allLessons, getCompletedLessonIds, getCourses } from "@/lib/queries";
import { ProgressBar } from "@/components/progress-bar";
import { youtubeThumb } from "@/lib/youtube";

export const metadata = { title: "Minhas aulas" };

export default async function Page() {
  const profile = await requireUser();
  const [courses, done] = await Promise.all([getCourses(), getCompletedLessonIds(profile.id)]);
  const visible = courses.filter((c) => c.published || profile.role === "admin");

  return (
    <main className="container-x py-12">
      <h1 className="text-3xl font-bold">Olá, {profile.full_name?.split(" ")[0] || "aluno"} 👋</h1>
      <p className="mt-2 text-muted">Escolha um curso para continuar.</p>

      {visible.length === 0 && <p className="mt-10 text-muted">Nenhum curso disponível ainda.</p>}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => {
          const lessons = allLessons(c);
          const completed = lessons.filter((l) => done.has(l.id)).length;
          const nextLesson = lessons.find((l) => !done.has(l.id)) ?? lessons[0];
          const cover = c.cover_url ?? (lessons[0] ? youtubeThumb(lessons[0].youtube_id) : null);
          return (
            <Link
              key={c.id}
              href={nextLesson ? `/aulas/${c.slug}/${nextLesson.id}` : `/aulas/${c.slug}`}
              className="card group overflow-hidden transition hover:border-brand/60"
            >
              <div className="aspect-video bg-surface-2">
                {cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cover} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold group-hover:text-brand">{c.title}</h2>
                  {!c.published && (
                    <span className="rounded bg-surface-2 px-2 py-0.5 text-[10px] uppercase text-muted">rascunho</span>
                  )}
                </div>
                <p className="text-xs text-muted">
                  {completed} de {lessons.length} aulas concluídas
                </p>
                <ProgressBar value={lessons.length ? completed / lessons.length : 0} />
                <span className="inline-block text-sm font-semibold text-brand">
                  {completed === 0 ? "Começar →" : completed === lessons.length ? "Rever →" : "Continuar →"}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
