"use client";

import { useActionState } from "react";
import { updateProfile } from "@/app/actions/auth";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export function ProfileForm({
  name,
  email,
  labels,
}: {
  name: string;
  email: string;
  labels: { email: string; name: string; save: string; saving: string };
}) {
  const [state, action] = useActionState(updateProfile, undefined);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label">{labels.email}</label>
        <input className="input opacity-60" value={email} disabled />
      </div>
      <div>
        <label className="label" htmlFor="full_name">{labels.name}</label>
        <input className="input" id="full_name" name="full_name" defaultValue={name} required />
      </div>
      <FormMessage state={state} />
      <div className="flex justify-end">
        <SubmitButton pendingText={labels.saving}>{labels.save}</SubmitButton>
      </div>
    </form>
  );
}
