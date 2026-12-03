import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { allLessons, getCompletedLessonIds, getCourseBySlug } from "@/lib/queries";
import { ProgressBar } from "@/components/progress-bar";
import { CompleteButton } from "./complete-button";
import { Questions } from "./questions";

export default async function Page({ params }: PageProps<"/aulas/[slug]/[lessonId]">) {
  const profile = await requireUser();
  const { slug, lessonId } = await params;
  const [course, done] = await Promise.all([getCourseBySlug(slug), getCompletedLessonIds(profile.id)]);
  if (!course) notFound();

  const lessons = allLessons(course);
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx < 0) notFound();
  const lesson = lessons[idx];
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const path = `/aulas/${slug}/${lessonId}`;
  const completed = lessons.filter((l) => done.has(l.id)).length;

  return (
    <main className="container-x grid gap-8 py-8 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0">
        <div className="aspect-video overflow-hidden rounded-xl border border-line bg-black">
          <iframe
            key={lesson.youtube_id}
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${lesson.youtube_id}?rel=0&modestbranding=1`}
            title={lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <Link href="/aulas" className="text-xs text-muted hover:text-fg">{course.title}</Link>
            <h1 className="mt-1 text-2xl font-bold">{lesson.title}</h1>
          </div>
          <CompleteButton lessonId={lesson.id} done={done.has(lesson.id)} path={path} />
        </div>

        {lesson.description && (
          <p className="mt-4 whitespace-pre-line leading-relaxed text-muted">{lesson.description}</p>
        )}

        <div className="mt-6 flex justify-between gap-3 border-t border-line pt-6">
          {prev ? (
            <Link href={`/aulas/${slug}/${prev.id}`} className="btn-ghost btn-sm">← Aula anterior</Link>
          ) : <span />}
          {next && (
            <Link href={`/aulas/${slug}/${next.id}`} className="btn-primary btn-sm">Próxima aula →</Link>
          )}
        </div>

        <Questions lessonId={lesson.id} path={path} profile={profile} />
      </div>

      <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <div className="card p-4">
          <p className="font-semibold">{course.title}</p>
          <div className="mt-3"><ProgressBar value={lessons.length ? completed / lessons.length : 0} /></div>
        </div>
        <div className="mt-4 space-y-4">
          {course.modules.map((m) => (
            <div key={m.id}>
              <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted">{m.title}</p>
              <ul className="space-y-1">
                {m.lessons.map((l) => {
                  const active = l.id === lesson.id;
                  return (
                    <li key={l.id}>
                      <Link
                        href={`/aulas/${slug}/${l.id}`}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                          active ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface hover:text-fg"
                        }`}
                      >
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] ${
                            done.has(l.id) ? "border-success bg-success text-bg" : active ? "border-brand" : "border-line"
                          }`}
                        >
                          {done.has(l.id) ? "✓" : ""}
                        </span>
                        <span className="flex-1">{l.title}</span>
                        {l.duration && <span className="text-xs text-muted">{l.duration}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </aside>
    </main>
  );
}
