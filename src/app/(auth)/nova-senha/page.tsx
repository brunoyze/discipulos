"use client";

import { useActionState } from "react";
import { updatePassword } from "@/app/actions/auth";
import { AuthCard } from "@/components/auth-card";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export default function Page() {
  const [state, action] = useActionState(updatePassword, undefined);
  return (
    <AuthCard title="Nova senha" subtitle="Escolha sua nova senha.">
      <form action={action} className="space-y-4">
        <div>
          <label className="label" htmlFor="password">Nova senha</label>
          <input className="input" id="password" name="password" type="password" minLength={6} required autoComplete="new-password" />
        </div>
        <FormMessage state={state} />
        <SubmitButton className="btn-primary w-full" pendingText="Salvando…">Salvar senha</SubmitButton>
      </form>
    </AuthCard>
  );
}
