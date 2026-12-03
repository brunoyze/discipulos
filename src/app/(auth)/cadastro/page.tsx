import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { SignUpForm } from "./form";
import { Divider, GoogleButton } from "@/components/google-button";

export const metadata = { title: "Criar conta" };

export default function Page() {
  return (
    <AuthCard title="Criar conta grátis" subtitle="Leva menos de um minuto.">
      <GoogleButton label="Cadastrar com Google" />
      <Divider />
      <SignUpForm />
      <p className="mt-6 text-center text-sm text-muted">
        Já tem conta? <Link href="/entrar" className="text-brand hover:underline">Entrar</Link>
      </p>
    </AuthCard>
  );
}
