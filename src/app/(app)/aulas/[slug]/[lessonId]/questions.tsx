import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/auth";
import { initials } from "@/lib/format";
import { getI18n } from "@/lib/i18n";
import { answerQuestion, askQuestion, deleteAnswer, deleteQuestion } from "@/app/actions/student";
import { SubmitButton } from "@/components/submit-button";
import { ConfirmButton } from "@/components/confirm-button";

type Author = { full_name: string | null; role: string } | null;
type Answer = { id: string; body: string; created_at: string; user_id: string; is_official: boolean; profiles: Author };
type Question = {
  id: string;
  body: string;
  created_at: string;
  user_id: string;
  resolved: boolean;
  profiles: Author;
  answers: Answer[];
};

function Avatar({ author }: { author: Author }) {
  const admin = author?.role === "admin";
  return (
    <span
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${
        admin ? "bg-brand text-brand-fg" : "bg-surface-2"
      }`}
    >
      {initials(author?.full_name)}
    </span>
  );
}

export async function Questions({ lessonId, path, profile }: { lessonId: string; path: string; profile: Profile }) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("questions")
    .select(
      "id, body, created_at, user_id, resolved, profiles(full_name, role), answers(id, body, created_at, user_id, is_official, profiles(full_name, role))",
    )
    .eq("lesson_id", lessonId)
    .order("created_at", { ascending: false });
  const questions = (data as unknown as Question[]) ?? [];
  const isAdmin = profile.role === "admin";
  const { t, dateTime } = await getI18n();
  const T = t.lesson;

  return (
    <section className="mt-12">
      <h2 className="display text-2xl">{T.questionsTitle}</h2>

      <form action={askQuestion.bind(null, lessonId, path)} className="mt-4 space-y-3">
        <textarea
          name="body"
          required
          minLength={2}
          maxLength={4000}
          rows={3}
          placeholder={T.askPlaceholder}
          className="input resize-y"
        />
        <div className="flex justify-end">
          <SubmitButton className="btn-primary btn-sm" pendingText={T.sending}>{T.send}</SubmitButton>
        </div>
      </form>

      <div className="mt-8 space-y-4">
        {questions.length === 0 && <p className="text-sm text-muted">{T.noQuestions}</p>}
        {questions.map((q) => (
          <article key={q.id} className="card p-6">
            <div className="flex gap-3">
              <Avatar author={q.profiles} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold">{q.profiles?.full_name || T.student}</span>
                  <span className="text-xs text-muted">{dateTime(q.created_at)}</span>
                  {q.resolved && (
                    <span className="rounded bg-success/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-success">
                      {T.answered}
                    </span>
                  )}
                </div>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">{q.body}</p>

                {q.answers
                  .slice()
                  .sort((a, b) => a.created_at.localeCompare(b.created_at))
                  .map((a) => (
                    <div
                      key={a.id}
                      className={`mt-4 flex gap-3 rounded-2xl p-4 ${a.is_official ? "border border-brand/20 bg-brand-soft" : "bg-bg"}`}
                    >
                      <Avatar author={a.profiles} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-semibold">{a.profiles?.full_name || T.student}</span>
                          {a.is_official && (
                            <span className="rounded bg-brand px-2 py-0.5 text-[10px] font-bold uppercase text-brand-fg">
                              {T.official}
                            </span>
                          )}
                          <span className="text-xs text-muted">{dateTime(a.created_at)}</span>
                        </div>
                        <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">{a.body}</p>
                        {(isAdmin || a.user_id === profile.id) && (
                          <form action={deleteAnswer.bind(null, a.id, path)} className="mt-2">
                            <ConfirmButton message={T.confirmDeleteAnswer} className="text-xs text-muted hover:text-danger">
                              {T.delete}
                            </ConfirmButton>
                          </form>
                        )}
                      </div>
                    </div>
                  ))}

                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-semibold text-brand">{T.reply}</summary>
                  <form action={answerQuestion.bind(null, q.id, path)} className="mt-2 space-y-2">
                    <textarea name="body" required rows={2} maxLength={4000} className="input resize-y" />
                    <SubmitButton className="btn-primary btn-sm" pendingText={T.sending}>{T.sendReply}</SubmitButton>
                  </form>
                </details>

                {(isAdmin || q.user_id === profile.id) && (
                  <form action={deleteQuestion.bind(null, q.id, path)} className="mt-2">
                    <ConfirmButton message={T.confirmDeleteQuestion} className="text-xs text-muted hover:text-danger">
                      {T.deleteQuestion}
                    </ConfirmButton>
                  </form>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
