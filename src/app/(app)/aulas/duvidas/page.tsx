import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";
import { Multiplica, Reflexo } from "@/components/brand";
import { IconArrow } from "@/components/icons";

type Row = {
  id: string;
  body: string;
  created_at: string;
  resolved: boolean;
  lesson_id: string;
  lessons: { title: string; modules: { courses: { slug: string; title: string } | null } | null } | null;
  answers: { id: string; body: string; is_official: boolean }[];
};

export default async function Page() {
  const profile = await requireUser();
  const { t, fmt, dateTime } = await getI18n();
  const supabase = await createClient();
  const { data } = await supabase
    .from("questions")
    .select("id, body, created_at, resolved, lesson_id, lessons(title, modules(courses(slug, title))), answers(id, body, is_official)")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false });
  const rows = (data as unknown as Row[]) ?? [];
  const Q = t.questions;

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 lg:py-12">
      <h1 className="display text-4xl text-brand"><Reflexo>{Q.title}</Reflexo></h1>
      <p className="mt-6 text-muted">{Q.subtitle}</p>

      {rows.length === 0 ? (
        <div className="card mt-10 flex flex-col items-center gap-4 p-10 text-center text-muted">
          <Multiplica className="w-40 text-brand" />
          {Q.empty}
        </div>
      ) : (
        <div className="mt-10 space-y-4">
          {rows.map((q) => {
            const course = q.lessons?.modules?.courses;
            const official = q.answers.find((a) => a.is_official);
            return (
              <article key={q.id} className="card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                      q.resolved ? "bg-success/15 text-success" : "bg-accent-soft text-accent"
                    }`}
                  >
                    {q.resolved ? Q.answered : Q.pending}
                  </span>
                  <span className="text-xs text-muted">{dateTime(q.created_at)}</span>
                </div>
                <p className="mt-3 whitespace-pre-line font-semibold">{q.body}</p>
                <p className="mt-1 text-xs text-muted">{course?.title} › {q.lessons?.title}</p>
                {official && (
                  <div className="mt-4 rounded-2xl border border-brand/20 bg-brand-soft p-4 text-sm">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand">{t.lesson.official}</p>
                    <p className="mt-1 whitespace-pre-line">{official.body}</p>
                  </div>
                )}
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted">{fmt(Q.answers, { n: q.answers.length })}</span>
                  {course && (
                    <Link href={`/aulas/${course.slug}/${q.lesson_id}`} className="flex items-center gap-1 font-bold text-brand">
                      {Q.openLesson} <IconArrow className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
