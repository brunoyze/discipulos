"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLocale } from "@/app/actions/locale";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { Flag } from "./flag";
import { IconChevron } from "./icons";

/** Bandeirinha para escolher o idioma da plataforma (e das aulas). */
export function LanguagePicker({
  current,
  label,
  align = "end",
  direction = "down",
  full = false,
}: {
  current: Locale;
  label: string;
  align?: "start" | "end";
  direction?: "up" | "down";
  full?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className={`relative ${full ? "w-full" : ""}`}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1.5 text-sm font-semibold hover:bg-surface-2 ${full ? "w-full" : ""} ${pending ? "opacity-60" : ""}`}
      >
        <Flag locale={current} />
        <span className={full ? "flex-1 text-start" : "hidden sm:inline"}>{localeMeta[current].name}</span>
        <IconChevron className={`h-4 w-4 text-muted transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-50 w-56 overflow-hidden rounded-2xl border border-line bg-bg p-1.5 shadow-xl shadow-brand/10 ${
            align === "end" ? "end-0" : "start-0"
          } ${direction === "up" ? "bottom-full mb-2" : "top-full mt-2"}`}
        >
          <p className="px-3 pb-1 pt-2 text-[10px] font-extrabold uppercase tracking-[0.25em] text-muted">{label}</p>
          {locales.map((l) => (
            <button
              key={l}
              role="menuitem"
              type="button"
              onClick={() =>
                start(async () => {
                  setOpen(false);
                  await setLocale(l);
                  router.refresh();
                })
              }
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-surface ${
                l === current ? "bg-brand-soft font-bold text-brand-ink" : ""
              }`}
            >
              <Flag locale={l} />
              <span className="flex-1 text-start">{localeMeta[l].name}</span>
              {l === current && <span className="h-2 w-2 rounded-full bg-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
