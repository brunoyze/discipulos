import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { allLessons, getCourseBySlug } from "@/lib/queries";

export default async function Page({ params }: PageProps<"/aulas/[slug]">) {
  await requireUser();
  const { slug } = await params;
  const [course, { t }] = await Promise.all([getCourseBySlug(slug), getI18n()]);
  if (!course) notFound();
  const first = allLessons(course)[0];
  if (first) redirect(`/aulas/${slug}/${first.id}`);
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8">
      <h1 className="display text-3xl">{course.title}</h1>
      <p className="mt-4 text-muted">{t.lesson.noLessons}</p>
    </main>
  );
}
