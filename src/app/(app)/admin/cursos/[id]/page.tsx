import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseById } from "@/lib/queries";
import {
  createLesson, createModule, importPlaylist, deleteCourse, deleteLesson, deleteModule,
  move, renameModule, updateCourse, updateLesson,
} from "@/app/actions/admin";
import { SubmitButton } from "@/components/submit-button";
import { ConfirmButton } from "@/components/confirm-button";
import { youtubeThumb } from "@/lib/youtube";
import { locales, localeMeta } from "@/lib/i18n/config";

function Arrows({ table, id, first, last }: { table: "modules" | "lessons"; id: string; first: boolean; last: boolean }) {
  return (
    <div className="flex">
      <form action={move.bind(null, table, id, -1)}>
        <button disabled={first} className="px-1 text-muted hover:text-fg disabled:opacity-20" title="Subir">▲</button>
      </form>
      <form action={move.bind(null, table, id, 1)}>
        <button disabled={last} className="px-1 text-muted hover:text-fg disabled:opacity-20" title="Descer">▼</button>
      </form>
    </div>
  );
}

export default async function Page({ params }: PageProps<"/admin/cursos/[id]">) {
  const { id } = await params;
  const course = await getCourseById(id);
  if (!course) notFound();

  return (
    <main className="space-y-8">
      <div>
        <Link href="/admin/cursos" className="text-xs text-muted hover:text-fg">← Cursos</Link>
        <h1 className="mt-1 text-2xl font-bold">{course.title}</h1>
      </div>

      {/* Dados do curso */}
      <form action={updateCourse.bind(null, course.id)} className="card space-y-4 p-5">
        <h2 className="font-semibold">Dados do curso</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Título</label>
            <input name="title" defaultValue={course.title} required className="input" />
          </div>
          <div>
            <label className="label">Endereço (slug)</label>
            <input name="slug" defaultValue={course.slug} className="input" />
          </div>
        </div>
        <div>
          <label className="label">Descrição</label>
          <textarea name="description" defaultValue={course.description ?? ""} rows={3} className="input" />
        </div>
        <div>
          <label className="label">Idioma das aulas (bandeirinha que o aluno escolhe)</label>
          <select name="language" defaultValue={course.language ?? "pt"} className="input">
            {locales.map((l) => (
              <option key={l} value={l}>{localeMeta[l].name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">URL da imagem de capa (opcional)</label>
          <input name="cover_url" defaultValue={course.cover_url ?? ""} placeholder="https://…" className="input" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" defaultChecked={course.published} className="h-4 w-4 accent-[var(--brand)]" />
            Publicado (visível para os alunos)
          </label>
          <SubmitButton pendingText="Salvando…">Salvar curso</SubmitButton>
        </div>
      </form>

      {/* Módulos e aulas */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Módulos e aulas</h2>

        {course.modules.map((m, mi) => (
          <div key={m.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-3">
              <Arrows table="modules" id={m.id} first={mi === 0} last={mi === course.modules.length - 1} />
              <form action={renameModule.bind(null, m.id)} className="flex flex-1 gap-2">
                <input name="title" defaultValue={m.title} className="input font-semibold" />
                <SubmitButton className="btn-ghost btn-sm" pendingText="…">Renomear</SubmitButton>
              </form>
              <form action={deleteModule.bind(null, m.id)}>
                <ConfirmButton message={`Apagar o módulo "${m.title}" e todas as aulas dele?`}>Apagar módulo</ConfirmButton>
              </form>
            </div>

            <ul className="mt-4 space-y-2">
              {m.lessons.map((l, li) => (
                <li key={l.id} className="rounded-lg border border-line bg-surface-2/40">
                  <details>
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-3">
                      <Arrows table="lessons" id={l.id} first={li === 0} last={li === m.lessons.length - 1} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {l.youtube_id ? (
                        <img src={youtubeThumb(l.youtube_id)} alt="" className="h-10 w-16 rounded object-cover" />
                      ) : (
                        <span className="grid h-10 w-16 place-items-center rounded border border-dashed border-line text-[10px] text-muted">sem vídeo</span>
                      )}
                      <span className="flex-1 text-sm">{l.title}</span>
                      {!l.youtube_id ? (
                        <span className="text-[10px] uppercase text-accent">aguardando vídeo</span>
                      ) : (
                        !l.published && <span className="text-[10px] uppercase text-muted">oculta</span>
                      )}
                      <span className="text-xs text-brand">editar</span>
                    </summary>
                    <div className="border-t border-line p-4">
                      <form action={updateLesson.bind(null, l.id)} className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="label">Título</label>
                          <input name="title" defaultValue={l.title} required className="input" />
                        </div>
                        <div>
                          <label className="label">Link ou ID do YouTube</label>
                          <input name="youtube" defaultValue={l.youtube_id} required={!!l.youtube_id} placeholder="Cole o link do vídeo" className="input" />
                          {!l.youtube_id && <input type="hidden" name="was_empty" value="1" />}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label">Descrição / materiais</label>
                          <textarea name="description" defaultValue={l.description ?? ""} rows={3} className="input" />
                        </div>
                        <div>
                          <label className="label">Duração (opcional)</label>
                          <input name="duration" defaultValue={l.duration ?? ""} placeholder="12:30" className="input" />
                        </div>
                        <label className="flex items-center gap-2 self-end pb-2 text-sm">
                          <input type="checkbox" name="published" defaultChecked={l.published} className="h-4 w-4 accent-[var(--brand)]" />
                          Visível para os alunos
                        </label>
                        <div className="sm:col-span-2">
                          <SubmitButton className="btn-primary btn-sm" pendingText="Salvando…">Salvar aula</SubmitButton>
                        </div>
                      </form>
                      <form action={deleteLesson.bind(null, l.id)} className="mt-3">
                        <ConfirmButton message={`Apagar a aula "${l.title}"?`}>Apagar aula</ConfirmButton>
                      </form>
                    </div>
                  </details>
                </li>
              ))}
            </ul>

            <form action={createLesson.bind(null, m.id)} className="mt-4 grid gap-2 rounded-lg border border-dashed border-line p-3 sm:grid-cols-[1fr_auto] sm:items-start">
              <textarea
                name="youtube"
                required
                rows={2}
                placeholder={"Cole o link do YouTube (ou vários, um por linha, na ordem).\nEles preenchem as aulas reservadas na ordem (o nome “Aula N” é mantido)."}
                className="input min-h-0"
              />
              <SubmitButton className="btn-ghost" pendingText="Buscando…">+ Aula</SubmitButton>
            </form>
          </div>
        ))}

        <form action={importPlaylist.bind(null, course.id)} className="card flex flex-col gap-3 p-5 sm:flex-row">
          <input name="playlist" required placeholder="Link da playlist do YouTube → vira um módulo com todas as aulas" className="input" />
          <SubmitButton className="btn-accent whitespace-nowrap" pendingText="Importando…">Importar playlist</SubmitButton>
        </form>

        <form action={createModule.bind(null, course.id)} className="card flex gap-3 p-5">
          <input name="title" required placeholder="Nome do novo módulo (ex.: Módulo 1 — Introdução)" className="input" />
          <SubmitButton className="btn-primary whitespace-nowrap" pendingText="…">+ Módulo</SubmitButton>
        </form>
      </section>

      <form action={deleteCourse.bind(null, course.id)} className="border-t border-line pt-6">
        <ConfirmButton message="Apagar o curso inteiro, com módulos, aulas e perguntas? Não dá para desfazer.">
          Apagar curso
        </ConfirmButton>
      </form>
    </main>
  );
}
