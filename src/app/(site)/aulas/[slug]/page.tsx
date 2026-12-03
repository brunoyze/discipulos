import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { allLessons, getCourseBySlug } from "@/lib/queries";

export default async function Page({ params }: PageProps<"/aulas/[slug]">) {
  await requireUser();
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();
  const first = allLessons(course)[0];
  if (first) redirect(`/aulas/${slug}/${first.id}`);
  return (
    <main className="container-x py-12">
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="mt-4 text-muted">Este curso ainda não tem aulas publicadas.</p>
    </main>
  );
}
