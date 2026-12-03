"use client";

import { useActionState } from "react";
import { updateProfile } from "@/app/actions/auth";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action] = useActionState(updateProfile, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label">E-mail</label>
        <input className="input opacity-60" value={email} disabled />
      </div>
      <div>
        <label className="label" htmlFor="full_name">Nome</label>
        <input className="input" id="full_name" name="full_name" defaultValue={name} required />
      </div>
      <FormMessage state={state} />
      <div className="flex items-center justify-end">
        <SubmitButton pendingText="Salvando…">Salvar</SubmitButton>
      </div>
    </form>
  );
}
