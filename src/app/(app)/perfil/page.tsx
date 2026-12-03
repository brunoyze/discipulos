import { requireUser } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { initials } from "@/lib/format";
import { Reflexo } from "@/components/brand";
import { ProfileForm } from "./form";

export default async function Page() {
  const profile = await requireUser();
  const { t, fmt, date } = await getI18n();
  const P = t.profile;
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-8 sm:px-8 lg:py-12">
      <h1 className="display text-4xl text-brand"><Reflexo>{P.title}</Reflexo></h1>
      <div className="card mt-10 p-7">
        <div className="flex items-center gap-4">
          <span className="display grid h-16 w-16 place-items-center rounded-3xl bg-brand text-xl text-white">
            {initials(profile.full_name || profile.email)}
          </span>
          <div>
            <p className="text-lg font-extrabold">{profile.full_name}</p>
            <p className="text-sm text-muted">{fmt(P.memberSince, { date: date(profile.created_at) })}</p>
          </div>
        </div>
        <div className="mt-8">
          <ProfileForm
            name={profile.full_name ?? ""}
            email={profile.email ?? ""}
            labels={{ email: P.email, name: P.name, save: P.save, saving: P.saving }}
          />
        </div>
      </div>
    </main>
  );
}
