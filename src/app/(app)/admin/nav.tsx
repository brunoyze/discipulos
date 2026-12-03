"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Painel" },
  { href: "/admin/cursos", label: "Cursos e aulas" },
  { href: "/admin/perguntas", label: "Perguntas" },
  { href: "/admin/alunos", label: "Alunos" },
  { href: "/admin/marca", label: "Identidade visual" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto rounded-full bg-surface p-1.5">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition ${
              active ? "bg-bg text-brand shadow-sm" : "text-muted hover:text-fg"
            }`}
          >
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
