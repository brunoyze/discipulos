import { AuthCard, AuthLegal } from "@/components/auth-card";
import { GoogleButton } from "@/components/google-button";
import { getI18n } from "@/lib/i18n";

export default async function Page({ searchParams }: PageProps<"/entrar">) {
  const { next, erro } = await searchParams;
  const { t } = await getI18n();
  return (
    <AuthCard title={t.auth.signInTitle} subtitle={t.auth.signInSubtitle}>
      {erro && <p className="mb-4 rounded-2xl bg-danger/10 px-4 py-3 text-sm text-danger">{t.auth.error}</p>}
      <GoogleButton next={typeof next === "string" ? next : "/aulas"} label={t.auth.google} />
      <p className="mt-6 text-center text-sm text-muted">{t.auth.firstTime}</p>
      <AuthLegal />
    </AuthCard>
  );
}
