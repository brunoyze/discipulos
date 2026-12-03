import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { ProfileForm } from "./form";

export const metadata = { title: "Meu perfil" };

export default async function Page() {
  const profile = await requireUser();
  return (
    <main className="container-x max-w-xl py-12">
      <h1 className="text-2xl font-bold">Meu perfil</h1>
      <p className="mt-1 text-sm text-muted">Aluno desde {formatDate(profile.created_at)}</p>
      <div className="card mt-8 p-6">
        <ProfileForm name={profile.full_name ?? ""} email={profile.email ?? ""} />
      </div>
    </main>
  );
}
