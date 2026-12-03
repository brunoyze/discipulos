import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import { setRole } from "@/app/actions/admin";
import { getCurrentProfile, type Profile } from "@/lib/auth";
import { ConfirmButton } from "@/components/confirm-button";

export const metadata = { title: "Alunos" };

export default async function Page({ searchParams }: PageProps<"/admin/alunos">) {
  const { q } = await searchParams;
  const term = typeof q === "string" ? q.trim() : "";
  const supabase = await createClient();
  const me = await getCurrentProfile();

  let query = supabase.from("profiles").select("*").order("created_at", { ascending: false }).limit(500);
  if (term) {
    const safe = term.replace(/[%,()]/g, "");
    query = query.or(`full_name.ilike.%${safe}%,email.ilike.%${safe}%`);
  }
  const [{ data: profiles }, { data: progress }, { data: questions }] = await Promise.all([
    query,
    supabase.from("progress").select("user_id").limit(20000),
    supabase.from("questions").select("user_id").limit(20000),
  ]);
  const countBy = (rows: { user_id: string }[] | null) => {
    const m = new Map<string, number>();
    for (const r of rows ?? []) m.set(r.user_id, (m.get(r.user_id) ?? 0) + 1);
    return m;
  };
  const done = countBy(progress);
  const asked = countBy(questions);
  const list = (profiles as Profile[]) ?? [];

  return (
    <main>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Alunos <span className="text-muted">({list.length})</span></h1>
        <a href="/admin/alunos/csv" className="btn-ghost btn-sm">Exportar CSV</a>
      </div>

      <form className="mt-6">
        <input name="q" defaultValue={term} placeholder="Buscar por nome ou e-mail…" className="input max-w-sm" />
      </form>

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="p-3">Nome</th>
              <th className="p-3">E-mail</th>
              <th className="p-3">Cadastro</th>
              <th className="p-3 text-right">Aulas concluídas</th>
              <th className="p-3 text-right">Perguntas</th>
              <th className="p-3">Papel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.map((p) => (
              <tr key={p.id}>
                <td className="p-3 font-medium">{p.full_name || "—"}</td>
                <td className="p-3 text-muted">{p.email}</td>
                <td className="p-3 text-muted">{formatDate(p.created_at)}</td>
                <td className="p-3 text-right tabular-nums">{done.get(p.id) ?? 0}</td>
                <td className="p-3 text-right tabular-nums">{asked.get(p.id) ?? 0}</td>
                <td className="p-3">
                  {p.id === me?.id ? (
                    <span className="text-xs font-semibold text-brand">admin (você)</span>
                  ) : (
                    <form action={setRole.bind(null, p.id, p.role === "admin" ? "aluno" : "admin")}>
                      <span className={`mr-2 text-xs ${p.role === "admin" ? "font-semibold text-brand" : "text-muted"}`}>{p.role}</span>
                      <ConfirmButton
                        message={p.role === "admin" ? "Remover acesso de admin?" : "Dar acesso de admin a esta pessoa?"}
                        className="text-xs text-muted underline hover:text-fg"
                      >
                        {p.role === "admin" ? "tornar aluno" : "tornar admin"}
                      </ConfirmButton>
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
