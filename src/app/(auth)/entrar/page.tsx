import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { LoginForm } from "./form";
import { Divider, GoogleButton } from "@/components/google-button";

export const metadata = { title: "Entrar" };

export default async function Page({ searchParams }: PageProps<"/entrar">) {
  const { next, erro } = await searchParams;
  return (
    <AuthCard title="Entrar" subtitle="Acesse suas aulas.">
      {erro && (
        <p className="mb-4 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
          {erro === "google" ? "Não foi possível entrar com o Google. Tente novamente." : "Link inválido ou expirado. Tente novamente."}
        </p>
      )}
      <GoogleButton next={typeof next === "string" ? next : "/aulas"} />
      <Divider />
      <LoginForm next={typeof next === "string" ? next : "/aulas"} />
      <div className="mt-6 flex justify-between text-sm">
        <Link href="/recuperar-senha" className="text-muted hover:text-fg">Esqueci a senha</Link>
        <Link href="/cadastro" className="text-brand hover:underline">Criar conta grátis</Link>
      </div>
    </AuthCard>
  );
}
