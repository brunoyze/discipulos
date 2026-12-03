import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { GoogleButton } from "@/components/google-button";

export const metadata = { title: "Entrar" };

export default async function Page({ searchParams }: PageProps<"/entrar">) {
  const { next, erro } = await searchParams;
  return (
    <AuthCard title="Entrar" subtitle="Use sua conta Google para acessar as aulas.">
      {erro && (
        <p className="mb-4 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          Não foi possível entrar. Tente novamente.
        </p>
      )}
      <GoogleButton next={typeof next === "string" ? next : "/aulas"} />
      <p className="mt-6 text-center text-sm text-muted">
        Primeira vez aqui? É só clicar acima: a conta é criada automaticamente.
      </p>
      <p className="mt-4 text-center text-xs text-muted">
        Ao entrar você concorda com os <Link href="/termos" className="underline">Termos</Link> e a{" "}
        <Link href="/privacidade" className="underline">Política de Privacidade</Link>.
      </p>
    </AuthCard>
  );
}
