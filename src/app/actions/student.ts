"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function userClient() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Não autenticado");
  return { supabase, user: data.user };
}

export async function toggleComplete(lessonId: string, done: boolean, path: string) {
  const { supabase, user } = await userClient();
  if (done) {
    await supabase.from("progress").upsert({ user_id: user.id, lesson_id: lessonId });
  } else {
    await supabase.from("progress").delete().eq("user_id", user.id).eq("lesson_id", lessonId);
  }
  revalidatePath(path);
}

export async function askQuestion(lessonId: string, path: string, formData: FormData) {
  const body = String(formData.get("body") ?? "").trim();
  if (body.length < 2) return;
  const { supabase, user } = await userClient();
  await supabase.from("questions").insert({ lesson_id: lessonId, user_id: user.id, body });
  revalidatePath(path);
}

export async function answerQuestion(questionId: string, path: string, formData: FormData) {
  const body = String(formData.get("body") ?? "").trim();
  if (!body) return;
  const { supabase, user } = await userClient();
  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  const isAdmin = me?.role === "admin";
  await supabase
    .from("answers")
    .insert({ question_id: questionId, user_id: user.id, body, is_official: isAdmin });
  if (isAdmin) await supabase.from("questions").update({ resolved: true }).eq("id", questionId);
  revalidatePath(path);
}

export async function deleteQuestion(questionId: string, path: string) {
  const { supabase } = await userClient();
  await supabase.from("questions").delete().eq("id", questionId);
  revalidatePath(path);
}

export async function deleteAnswer(answerId: string, path: string) {
  const { supabase } = await userClient();
  await supabase.from("answers").delete().eq("id", answerId);
  revalidatePath(path);
}
