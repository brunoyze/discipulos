# Discípulos Fazendo Discípulos

Plataforma gratuita de cursos: site público, área do aluno (aulas do YouTube, progresso, perguntas) e painel de admin.

**Stack:** Next.js 16 (App Router) · Supabase (Auth + Postgres com RLS) · Vercel · Tailwind CSS

## Onde mexer

| O quê | Arquivo |
|---|---|
| Cores do site | `src/app/globals.css` (bloco "IDENTIDADE VISUAL") |
| Nome do site, textos, bio e foto do João | `src/lib/site.ts` |
| Logo / foto | coloque em `public/` e aponte em `src/lib/site.ts` |
| Banco de dados | `supabase/migrations/` |

## Rodar localmente

```bash
cp .env.example .env.local   # preencha com os dados do Supabase
npm install
npm run dev
```

## Tornar alguém admin

Pelo painel (Admin → Alunos → "tornar admin") ou no SQL Editor do Supabase. O login é só com Google.

```sql
update public.profiles set role = 'admin' where email = 'seu@email.com';
```

## Cadastrar aulas

1. Suba o vídeo no YouTube como **Não listado**.
2. Admin → Cursos e aulas → crie o curso → crie um módulo → cole o link do vídeo em "+ Aula".
3. Marque o curso como **Publicado**.
