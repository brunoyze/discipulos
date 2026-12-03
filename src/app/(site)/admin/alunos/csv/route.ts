import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

const esc = (v: unknown) => {
  const s = String(v ?? "");
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; // evita fórmulas no Excel
  return `"${safe.replace(/"/g, '""')}"`;
};

export async function GET() {
  const me = await getCurrentProfile();
  if (me?.role !== "admin") return new NextResponse("Proibido", { status: 403 });
  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("full_name, email, role, created_at")
    .order("created_at");
  const lines = [
    ["Nome", "E-mail", "Papel", "Cadastro"].map(esc).join(";"),
    ...(data ?? []).map((p) =>
      [p.full_name, p.email, p.role, new Date(p.created_at).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })]
        .map(esc)
        .join(";"),
    ),
  ];
  return new NextResponse("﻿" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="alunos.csv"`,
    },
  });
}
