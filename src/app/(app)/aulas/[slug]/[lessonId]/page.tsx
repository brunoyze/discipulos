import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import {
  allLessons,
  getCompletedLessonIds,
  getCourseBySlug,
} from "@/lib/queries";
import { ProgressBar } from "@/components/progress-bar";
import {
  IconArrow,
  IconCheck,
  IconChevron,
  IconPlay,
} from "@/components/icons";
import { CompleteButton } from "./complete-button";
import { Questions } from "./questions";

export default async function Page({
  params,
}: PageProps<"/aulas/[slug]/[lessonId]">) {
  const profile = await requireUser();
  const { slug, lessonId } = await params;
  const [course, done, { t, fmt }] = await Promise.all([
    getCourseBySlug(slug),
    getCompletedLessonIds(profile.id),
    getI18n(),
  ]);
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
    <main className="mx-auto grid w-full max-w-[90rem] gap-8 px-5 py-6 sm:px-8 xl:grid-cols-[1fr_22rem]">
      <div className="min-w-0">
        <div className="aspect-video overflow-hidden rounded-[var(--radius-card)] bg-fg shadow-2xl shadow-brand/10">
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
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-accent">
              {fmt(t.dash.lessonOf, { n: idx + 1, total: lessons.length })}
            </p>
            <h1 className="display mt-2 text-3xl leading-tight">
              {lesson.title}
            </h1>
            <Link
              href="/aulas"
              className="mt-1 inline-block text-sm text-muted hover:text-brand"
            >
              {course.title}
            </Link>
          </div>
          <CompleteButton
            lessonId={lesson.id}
            done={done.has(lesson.id)}
            path={path}
            labels={{ markDone: t.lesson.markDone, done: t.lesson.done }}
          />
        </div>

        {lesson.description && (
          <p className="mt-5 whitespace-pre-line leading-relaxed text-muted">
            {lesson.description}
          </p>
        )}

        <div className="mt-8 flex justify-between gap-3 border-t border-line pt-6">
          {prev ? (
            <Link href={`/aulas/${slug}/${prev.id}`} className="btn-ghost">
              <IconArrow className="h-4 w-4 rotate-180 rtl:rotate-0" />{" "}
              {t.lesson.prev}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/aulas/${slug}/${next.id}`} className="btn-primary">
              {t.lesson.next} <IconArrow className="h-4 w-4 rtl:rotate-180" />
            </Link>
          )}
        </div>

        <Questions lessonId={lesson.id} path={path} profile={profile} />
      </div>

      <aside className="xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto">
        <div className="card p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-muted">
            {t.lesson.courseContent}
          </p>
          <p className="mt-2 font-extrabold">{course.title}</p>
          <div className="mt-4">
            <ProgressBar
              value={lessons.length ? completed / lessons.length : 0}
            />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          {course.modules.map((m) => {
            const playable = m.lessons.filter((l) => l.youtube_id);
            const doneHere = playable.filter((l) => done.has(l.id)).length;
            const current = m.lessons.some((l) => l.id === lesson.id);
            return (
              <details key={m.id} open={current} className="group rounded-2xl">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-2xl px-3 py-2.5 transition hover:bg-surface [&::-webkit-details-marker]:hidden">
                  <span
                    className={`flex-1 text-xs font-extrabold uppercase tracking-wider ${current ? "text-brand" : "text-muted"}`}
                  >
                    {m.title}
                  </span>
                  {playable.length > 0 && (
                    <span className="text-xs font-semibold text-muted">
                      {doneHere}/{playable.length}
                    </span>
                  )}
                  <IconChevron className="h-4 w-4 text-muted transition group-open:rotate-180" />
                </summary>
                {m.lessons.length === 0 && (
                  <p className="mx-1 mb-2 rounded-2xl border border-dashed border-line px-3 py-2.5 text-sm text-muted">
                    {t.lesson.comingSoon}
                  </p>
                )}
                <ul className="space-y-1 pb-2">
                  {m.lessons.map((l) => {
                    if (!l.youtube_id)
                      return (
                        <li
                          key={l.id}
                          aria-disabled
                          className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-muted"
                        >
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-dashed border-line" />
                          <span className="flex-1 font-semibold">
                            {l.title}
                          </span>
                          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-accent">
                            {t.lesson.comingSoon}
                          </span>
                        </li>
                      );
                    const active = l.id === lesson.id;
                    const isDone = done.has(l.id);
                    return (
                      <li key={l.id}>
                        <Link
                          href={`/aulas/${slug}/${l.id}`}
                          className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition ${
                            active ? "bg-brand text-white" : "hover:bg-surface"
                          }`}
                        >
                          <span
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                              isDone
                                ? "bg-success text-white"
                                : active
                                  ? "bg-white/20"
                                  : "bg-surface-2 text-muted"
                            }`}
                          >
                            {isDone ? (
                              <IconCheck className="h-3.5 w-3.5" />
                            ) : (
                              <IconPlay className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <span className="flex-1 font-semibold">
                            {l.title}
                          </span>
                          {l.duration && (
                            <span
                              className={`text-xs ${active ? "text-white/70" : "text-muted"}`}
                            >
                              {l.duration}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </details>
            );
          })}
        </div>
      </aside>
    </main>
  );
}
