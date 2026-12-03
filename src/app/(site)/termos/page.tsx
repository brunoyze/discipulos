import { site } from "@/lib/site";

export const metadata = { title: "Termos de Uso" };

export default function Page() {
  return (
    <main className="container-x max-w-3xl py-16 leading-relaxed">
      <h1 className="text-3xl font-bold">Termos de Uso</h1>
      <p className="mt-2 text-sm text-muted">Última atualização: dezembro de 2026</p>
      <div className="mt-8 space-y-6 text-[15px]">
        <p>
          Ao criar uma conta no <strong>{site.name}</strong> você concorda com estes termos.
        </p>
        <section>
          <h2 className="text-lg font-semibold">1. Acesso gratuito</h2>
          <p className="mt-2">
            O acesso aos cursos é gratuito e pessoal. O conteúdo pode ser alterado, adicionado ou removido a
            qualquer momento.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">2. Conteúdo das aulas</h2>
          <p className="mt-2">
            As aulas pertencem aos seus autores. Não é permitido copiar, baixar, revender ou redistribuir o
            conteúdo sem autorização.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">3. Perguntas e comentários</h2>
          <p className="mt-2">
            Mantenha o respeito. Mensagens ofensivas, propagandas ou fora do tema podem ser removidas e a conta
            responsável pode ser bloqueada.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">4. Privacidade</h2>
          <p className="mt-2">
            O uso dos seus dados está descrito na nossa <a href="/privacidade" className="text-brand underline">Política de Privacidade</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
