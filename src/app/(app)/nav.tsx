"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconChat, IconHome, IconShield, IconUser } from "@/components/icons";

type Item = { href: string; label: string; icon: "home" | "chat" | "user" | "shield"; exact?: boolean };
const ICONS = { home: IconHome, chat: IconChat, user: IconUser, shield: IconShield };

function useActive() {
  const path = usePathname();
  return (i: Item) =>
    i.exact
      ? path === i.href || (path.startsWith(i.href + "/") && !path.startsWith("/aulas/duvidas"))
      : path === i.href || path.startsWith(i.href + "/");
}

export function AppNav({ items, className = "" }: { items: Item[]; className?: string }) {
  const isActive = useActive();
  return (
    <nav className={`space-y-1 ${className}`}>
      {items.map((i) => {
        const Icon = ICONS[i.icon];
        const active = isActive(i);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${
              active ? "bg-brand-soft text-brand-ink" : "text-muted hover:bg-surface hover:text-fg"
            }`}
          >
            <Icon className="h-5 w-5" />
            {i.label}
            {active && <span className="ms-auto h-1.5 w-1.5 rounded-full bg-accent" />}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNav({ items }: { items: Item[] }) {
  const isActive = useActive();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-bg/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      {items.map((i) => {
        const Icon = ICONS[i.icon];
        const active = isActive(i);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-bold ${active ? "text-brand" : "text-muted"}`}
          >
            <Icon className="h-5 w-5" />
            <span className="max-w-full truncate px-1">{i.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
