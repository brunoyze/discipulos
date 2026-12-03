"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset } from "@/app/actions/auth";
import { AuthCard } from "@/components/auth-card";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export default function Page() {
  const [state, action] = useActionState(requestPasswordReset, undefined);
  return (
    <AuthCard title="Recuperar senha" subtitle="Enviaremos um link para o seu e-mail.">
      <form action={action} className="space-y-4">
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input className="input" id="email" name="email" type="email" required />
        </div>
        <FormMessage state={state} />
        <SubmitButton className="btn-primary w-full" pendingText="Enviando…">Enviar link</SubmitButton>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link href="/entrar" className="text-muted hover:text-fg">Voltar para o login</Link>
      </p>
    </AuthCard>
  );
}
