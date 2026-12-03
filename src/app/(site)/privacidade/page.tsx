import { site } from "@/lib/site";

export const metadata = { title: "Política de Privacidade" };

export default function Page() {
  return (
    <main className="container-x max-w-3xl py-16 leading-relaxed">
      <h1 className="text-3xl font-bold">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-muted">Última atualização: dezembro de 2026</p>
      <div className="mt-8 space-y-6 text-[15px]">
        <p>
          Esta política explica como o site <strong>{site.name}</strong> coleta e usa seus dados. O site é um
          projeto gratuito, sem fins comerciais, para disponibilizar cursos em vídeo.
        </p>
        <section>
          <h2 className="text-lg font-semibold">1. Dados que coletamos</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">
            <li>Nome e e-mail, informados no cadastro ou fornecidos pelo Google quando você entra com sua conta Google;</li>
            <li>Quais aulas você marcou como concluídas;</li>
            <li>Perguntas e respostas que você publica nas aulas.</li>
          </ul>
          <p className="mt-2">Não coletamos dados de pagamento, documentos ou localização.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">2. Como usamos</h2>
          <p className="mt-2">
            Os dados servem apenas para permitir seu acesso às aulas, mostrar seu progresso, exibir seu nome junto
            às perguntas que você publica e responder suas dúvidas. Não vendemos nem compartilhamos seus dados com
            terceiros para fins de marketing.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">3. Serviços utilizados</h2>
          <p className="mt-2">
            Os dados ficam armazenados no Supabase (banco de dados e autenticação) e o site é hospedado na Vercel.
            Os vídeos são exibidos pelo YouTube, que segue a política de privacidade do Google. O login com Google
            usa apenas seu nome e e-mail.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">4. Seus direitos (LGPD)</h2>
          <p className="mt-2">
            Você pode corrigir seu nome a qualquer momento na página &quot;Meu perfil&quot; e pode pedir a exclusão da
            sua conta e de todos os seus dados entrando em contato com o administrador do site.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold">5. Cookies</h2>
          <p className="mt-2">Usamos apenas os cookies necessários para manter você conectado.</p>
        </section>
      </div>
    </main>
  );
}
