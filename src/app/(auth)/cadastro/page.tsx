import { AuthCard, AuthLegal } from "@/components/auth-card";
import { GoogleButton } from "@/components/google-button";
import { getI18n } from "@/lib/i18n";

export default async function Page() {
  const { t } = await getI18n();
  return (
    <AuthCard title={t.auth.signUpTitle} subtitle={t.auth.signUpSubtitle}>
      <GoogleButton label={t.auth.googleSignUp} />
      <AuthLegal />
    </AuthCard>
  );
}
