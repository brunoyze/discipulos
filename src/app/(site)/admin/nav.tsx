"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Painel" },
  { href: "/admin/cursos", label: "Cursos e aulas" },
  { href: "/admin/perguntas", label: "Perguntas" },
  { href: "/admin/alunos", label: "Alunos" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      <p className="hidden px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted md:block">Admin</p>
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm ${
              active ? "bg-surface-2 font-semibold text-fg" : "text-muted hover:text-fg"
            }`}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
