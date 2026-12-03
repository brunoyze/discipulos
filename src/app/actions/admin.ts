"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { extractYoutubeId } from "@/lib/youtube";
import { slugify } from "@/lib/format";
import { isLocale } from "@/lib/i18n/config";

async function adminClient() {
  await requireAdmin();
  return createClient();
}

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

function refresh() {
  revalidatePath("/", "layout");
}

// ---------- Cursos ----------
export async function createCourse(formData: FormData) {
  const supabase = await adminClient();
  const title = str(formData, "title");
  if (!title) return;
  const { count } = await supabase.from("courses").select("*", { count: "exact", head: true });
  let slug = slugify(title) || "curso";
  const { data: clash } = await supabase.from("courses").select("id").eq("slug", slug).maybeSingle();
  if (clash) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
  const { data, error } = await supabase
    .from("courses")
    .insert({ title, slug, description: str(formData, "description"), position: count ?? 0 })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  refresh();
  redirect(`/admin/cursos/${data.id}`);
}

export async function updateCourse(id: string, formData: FormData) {
  const supabase = await adminClient();
  const slug = slugify(str(formData, "slug")) || undefined;
  const { error } = await supabase
    .from("courses")
    .update({
      title: str(formData, "title"),
      description: str(formData, "description"),
      cover_url: str(formData, "cover_url") || null,
      language: isLocale(str(formData, "language")) ? str(formData, "language") : "pt",
      published: formData.get("published") === "on",
      ...(slug ? { slug } : {}),
    })
    .eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteCourse(id: string) {
  const supabase = await adminClient();
  await supabase.from("courses").delete().eq("id", id);
  refresh();
  redirect("/admin/cursos");
}

// ---------- Módulos ----------
export async function createModule(courseId: string, formData: FormData) {
  const supabase = await adminClient();
  const title = str(formData, "title");
  if (!title) return;
  const { count } = await supabase
    .from("modules")
    .select("*", { count: "exact", head: true })
    .eq("course_id", courseId);
  await supabase.from("modules").insert({ course_id: courseId, title, position: count ?? 0 });
  refresh();
}

export async function renameModule(id: string, formData: FormData) {
  const supabase = await adminClient();
  const title = str(formData, "title");
  if (title) await supabase.from("modules").update({ title }).eq("id", id);
  refresh();
}

export async function deleteModule(id: string) {
  const supabase = await adminClient();
  await supabase.from("modules").delete().eq("id", id);
  refresh();
}

// ---------- Aulas ----------
export async function createLesson(moduleId: string, formData: FormData) {
  const supabase = await adminClient();
  const youtubeId = extractYoutubeId(str(formData, "youtube"));
  const title = str(formData, "title");
  if (!youtubeId || !title) return;
  const { count } = await supabase
    .from("lessons")
    .select("*", { count: "exact", head: true })
    .eq("module_id", moduleId);
  await supabase.from("lessons").insert({
    module_id: moduleId,
    title,
    youtube_id: youtubeId,
    description: str(formData, "description"),
    duration: str(formData, "duration") || null,
    position: count ?? 0,
  });
  refresh();
}

export async function updateLesson(id: string, formData: FormData) {
  const supabase = await adminClient();
  const youtubeId = extractYoutubeId(str(formData, "youtube"));
  await supabase
    .from("lessons")
    .update({
      title: str(formData, "title"),
      description: str(formData, "description"),
      duration: str(formData, "duration") || null,
      published: formData.get("published") === "on",
      ...(youtubeId ? { youtube_id: youtubeId } : {}),
    })
    .eq("id", id);
  refresh();
}

export async function deleteLesson(id: string) {
  const supabase = await adminClient();
  await supabase.from("lessons").delete().eq("id", id);
  refresh();
}

// ---------- Ordenação ----------
type Table = "courses" | "modules" | "lessons";
const PARENT: Record<Table, string | null> = { courses: null, modules: "course_id", lessons: "module_id" };

export async function move(table: Table, id: string, dir: -1 | 1) {
  const supabase = await adminClient();
  const parentCol = PARENT[table];
  const { data: row } = await supabase.from(table).select("*").eq("id", id).single();
  if (!row) return;
  let q = supabase.from(table).select("id, position").order("position").order("id");
  if (parentCol) q = q.eq(parentCol, (row as Record<string, string>)[parentCol]);
  const { data: siblings } = await q;
  if (!siblings) return;
  const list = [...siblings];
  const i = list.findIndex((s) => s.id === id);
  const j = i + dir;
  if (j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  await Promise.all(
    list.map((s, idx) => supabase.from(table).update({ position: idx }).eq("id", s.id)),
  );
  refresh();
}

// ---------- Perguntas / alunos ----------
export async function setResolved(questionId: string, resolved: boolean) {
  const supabase = await adminClient();
  await supabase.from("questions").update({ resolved }).eq("id", questionId);
  refresh();
}

export async function setRole(userId: string, role: "aluno" | "admin") {
  const me = await requireAdmin();
  if (me.id === userId) return; // não remove o próprio acesso
  const supabase = await createClient();
  await supabase.from("profiles").update({ role }).eq("id", userId);
  refresh();
}
