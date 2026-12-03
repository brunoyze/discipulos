import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "./nav";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 lg:py-10">
      <AdminNav />
      <div className="mt-8 min-w-0">{children}</div>
    </div>
  );
}
