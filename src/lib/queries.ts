import { createClient } from "@/lib/supabase/server";

export type Lesson = {
  id: string;
  module_id: string;
  title: string;
  description: string | null;
  youtube_id: string;
  duration: string | null;
  position: number;
  published: boolean;
};
export type Module = { id: string; course_id: string; title: string; position: number; lessons: Lesson[] };
export type Course = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover_url: string | null;
  language: string | null;
  position: number;
  published: boolean;
  created_at: string;
  modules: Module[];
};

const byPos = <T extends { position: number }>(a: T, b: T) => a.position - b.position;

/** forStudents: esconde aulas ocultas (as reservadas sem vídeo aparecem como "Em breve"). */
function normalize(c: Course, forStudents = true): Course {
  return {
    ...c,
    modules: (c.modules ?? [])
      .map((m) => ({
        ...m,
        lessons: (m.lessons ?? [])
          .filter((l) => !forStudents || l.published)
          .sort(byPos),
      }))
      .sort(byPos),
  };
}

/** Cursos com módulos e aulas (visitantes recebem lessons vazias pelo RLS). */
export async function getCourses(): Promise<Course[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("courses")
    .select("*, modules(*, lessons(*))")
    .order("position");
  return ((data as Course[]) ?? []).map((c) => normalize(c));
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("courses")
    .select("*, modules(*, lessons(*))")
    .eq("slug", slug)
    .maybeSingle();
  return data ? normalize(data as Course) : null;
}

export async function getCourseById(id: string): Promise<Course | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("courses")
    .select("*, modules(*, lessons(*))")
    .eq("id", id)
    .maybeSingle();
  return data ? normalize(data as Course, false) : null;
}

export async function getCompletedLessonIds(userId: string): Promise<Set<string>> {
  const supabase = await createClient();
  const { data } = await supabase.from("progress").select("lesson_id").eq("user_id", userId);
  return new Set((data ?? []).map((r) => r.lesson_id as string));
}

/** Aulas assistíveis (com vídeo), na ordem. */
export const allLessons = (c: Course) => c.modules.flatMap((m) => m.lessons).filter((l) => l.youtube_id);
