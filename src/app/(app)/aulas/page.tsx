import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { isLocale, localeMeta } from "@/lib/i18n/config";
import { allLessons, getCompletedLessonIds, getCourses, type Course } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";
import { youtubeThumb } from "@/lib/youtube";
import { Eyebrow, Multiplica, Reflexo, Serif, Tarja } from "@/components/brand";
import { Flag } from "@/components/flag";
import { ProgressBar } from "@/components/progress-bar";
import { IconArrow, IconBook, IconChat, IconCheck, IconPlay } from "@/components/icons";

export default async function Page() {
  const profile = await requireUser();
  const supabase = await createClient();
  const [courses, done, { t, fmt, locale, dateTime }, { data: myQuestions }] = await Promise.all([
    getCourses(),
    getCompletedLessonIds(profile.id),
    getI18n(),
    supabase
      .from("questions")
      .select("id, body, created_at, resolved, lesson_id, lessons(title, modules(courses(slug)))")
      .eq("user_id", profile.id)
      .order("created_at", { ascending: false })
      .limit(3),
  ]);
  const D = t.dash;

  const visible = courses.filter((c) => c.published || profile.role === "admin");
  const langOf = (c: Course) => (isLocale(c.language) ? c.language : "pt");
  const mine = visible.filter((c) => langOf(c) === locale);
  const others = visible.filter((c) => langOf(c) !== locale);

  const stats = (c: Course) => {
    const lessons = allLessons(c);
    const completed = lessons.filter((l) => done.has(l.id)).length;
    const nextIdx = lessons.findIndex((l) => !done.has(l.id));
    return { lessons, completed, nextIdx, next: lessons[nextIdx] ?? lessons[0] };
  };

  // "Continuar": curso iniciado e não terminado; senão o primeiro do idioma
  const started = visible.find((c) => {
    const s = stats(c);
    return s.completed > 0 && s.completed < s.lessons.length;
  });
  const hero = started ?? mine.find((c) => allLessons(c).length) ?? visible.find((c) => allLessons(c).length);
  const heroStats = hero ? stats(hero) : null;

  const totalDone = done.size;
  const coursesStarted = visible.filter((c) => stats(c).completed > 0).length;
  const name = profile.full_name?.split(" ")[0] || D.greetingFallback;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-12">
      {/* Saudação */}
      <h1 className="display text-4xl text-brand sm:text-5xl">
        <Reflexo>{fmt(D.greeting, { name })}</Reflexo>
      </h1>
      <p className="mt-6 text-xl text-muted"><Serif>{D.subtitle}</Serif></p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* Continuar assistindo */}
        {hero && heroStats?.next ? (
          <Link
            href={`/aulas/${hero.slug}/${heroStats.next.id}`}
            className="group relative overflow-hidden rounded-[var(--radius-card)] bg-fg text-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hero.cover_url ?? youtubeThumb(heroStats.next.youtube_id)}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-45 transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-fg via-fg/70 to-transparent" />
            <div className="relative flex min-h-[20rem] flex-col justify-end p-7 sm:p-9">
              <Tarja className="self-start text-[0.7rem]">{started ? D.continueTitle : D.startTitle}</Tarja>
              <p className="mt-4 text-sm font-semibold text-white/70">{hero.title}</p>
              <h2 className="display mt-1 text-3xl leading-tight sm:text-4xl">{heroStats.next.title}</h2>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <span className="btn-accent btn-lg">
                  <IconPlay className="h-5 w-5" /> {started ? D.continueBtn : D.startBtn}
                </span>
                <span className="text-sm text-white/70">
                  {fmt(D.lessonOf, { n: Math.max(heroStats.nextIdx, 0) + 1, total: heroStats.lessons.length })}
                </span>
              </div>
            </div>
          </Link>
        ) : (
          <div className="card flex min-h-[20rem] flex-col items-center justify-center gap-4 p-8 text-center text-muted">
            <Multiplica className="w-48 text-brand" />
            {D.noCourses}
          </div>
        )}

        {/* Sua jornada */}
        <div className="card flex flex-col gap-3 p-6">
          {[
            { n: totalDone, label: D.statsLessons, icon: <IconCheck className="h-5 w-5" />, tone: "bg-success/15 text-success" },
            { n: coursesStarted, label: D.statsCourses, icon: <IconBook className="h-5 w-5" />, tone: "bg-brand-soft text-brand" },
            { n: myQuestions?.length ?? 0, label: D.statsQuestions, icon: <IconChat className="h-5 w-5" />, tone: "bg-accent-soft text-accent" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-4 rounded-2xl bg-bg p-4">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl ${s.tone}`}>{s.icon}</span>
              <div>
                <p className="display text-2xl leading-none">{s.n}</p>
                <p className="mt-1 text-sm text-muted">{s.label}</p>
              </div>
            </div>
          ))}
          <div className="mt-auto rounded-2xl bg-brand p-5 text-white">
            <Multiplica className="h-16 w-20 text-white" strong />
            <p className="mt-2 font-serif text-lg italic leading-snug">{t.landing.manifestoTitle}</p>
          </div>
        </div>
      </div>

      {/* Cursos no meu idioma */}
      <section className="mt-14">
        <div className="flex items-center gap-3">
          <Flag locale={locale} className="h-5 w-7" />
          <h2 className="display text-2xl">{D.yourCourses}</h2>
        </div>
        {mine.length === 0 ? (
          <p className="card mt-5 p-6 text-sm text-muted">
            {visible.length ? fmt(D.noCoursesInLang, { lang: localeMeta[locale].name }) : D.noCourses}
          </p>
        ) : (
          <CourseGrid courses={mine} stats={stats} t={t} fmt={fmt} lang={langOf} />
        )}
      </section>

      {others.length > 0 && (
        <section className="mt-14">
          <Eyebrow>{D.otherLanguages}</Eyebrow>
          <CourseGrid courses={others} stats={stats} t={t} fmt={fmt} lang={langOf} />
        </section>
      )}

      {/* Últimas dúvidas */}
      {(myQuestions?.length ?? 0) > 0 && (
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="display text-2xl">{D.recentQuestions}</h2>
            <Link href="/aulas/duvidas" className="flex items-center gap-1 text-sm font-bold text-brand">
              {D.seeAll} <IconArrow className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {(myQuestions as unknown as QuestionRow[]).map((q) => (
              <Link
                key={q.id}
                href={q.lessons?.modules?.courses ? `/aulas/${q.lessons.modules.courses.slug}/${q.lesson_id}` : "/aulas/duvidas"}
                className="card p-5 transition hover:bg-surface-2"
              >
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                    q.resolved ? "bg-success/15 text-success" : "bg-accent-soft text-accent"
                  }`}
                >
                  {q.resolved ? t.questions.answered : t.questions.pending}
                </span>
                <p className="mt-3 line-clamp-2 text-sm font-semibold">{q.body}</p>
                <p className="mt-2 text-xs text-muted">{q.lessons?.title} · {dateTime(q.created_at)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

type QuestionRow = {
  id: string;
  body: string;
  created_at: string;
  resolved: boolean;
  lesson_id: string;
  lessons: { title: string; modules: { courses: { slug: string } | null } | null } | null;
};

type Stats = (c: Course) => { lessons: unknown[]; completed: number; next?: { id: string; youtube_id: string } };

function CourseGrid({
  courses,
  stats,
  t,
  fmt,
  lang,
}: {
  courses: Course[];
  stats: Stats;
  t: Awaited<ReturnType<typeof getI18n>>["t"];
  fmt: (s: string, v: Record<string, string | number>) => string;
  lang: (c: Course) => Parameters<typeof Flag>[0]["locale"];
}) {
  const D = t.dash;
  return (
    <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c) => {
        const s = stats(c);
        const total = s.lessons.length;
        const cover = c.cover_url ?? (s.next ? youtubeThumb(s.next.youtube_id) : null);
        return (
          <Link key={c.id} href={s.next ? `/aulas/${c.slug}/${s.next.id}` : `/aulas/${c.slug}`} className="group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-brand">
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className="flex h-full items-end p-5"><Multiplica className="h-16 w-20 text-white" /></div>
              )}
              <span className="absolute end-3 top-3 rounded-full bg-bg/90 p-1.5 shadow"><Flag locale={lang(c)} /></span>
              {!c.published && (
                <span className="absolute start-3 top-3 rounded-full bg-fg/80 px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                  {D.draft}
                </span>
              )}
              <span className="absolute bottom-3 end-3 rounded-full bg-fg/80 px-2.5 py-1 text-xs font-bold text-white">
                {fmt(D.lessonsDone, { done: s.completed, total })}
              </span>
            </div>
            <h3 className="mt-4 font-extrabold group-hover:text-brand">{c.title}</h3>
            <div className="mt-3">
              <ProgressBar value={total ? s.completed / total : 0} />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
