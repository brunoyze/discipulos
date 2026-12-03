import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { GoogleButton } from "@/components/google-button";

export const metadata = { title: "Criar conta" };

export default function Page() {
  return (
    <AuthCard title="Criar conta grátis" subtitle="Um clique com a sua conta Google e pronto.">
      <GoogleButton label="Cadastrar com Google" />
      <p className="mt-6 text-center text-xs text-muted">
        Ao continuar você concorda com os <Link href="/termos" className="underline">Termos</Link> e a{" "}
        <Link href="/privacidade" className="underline">Política de Privacidade</Link>.
      </p>
    </AuthCard>
  );
}
