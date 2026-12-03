# Discípulos Fazendo Discípulos

@AGENTS.md

Plataforma gratuita de cursos (Next.js 16 + Supabase + Vercel). Veja o README.md.

## Identidade visual: obrigatório

Antes de criar ou alterar qualquer tela, leia **docs/identidade-visual.md** e siga:
- só os tokens de cor de `src/app/globals.css` (roxo `#661FFF`, coral `#FE5250`, neutros lilás);
- os elementos de marca de `src/components/brand.tsx` (`Reflexo`, `Tarja`, `Multiplica`, `Eyebrow`, `Serif`);
- todo texto da área pública e do aluno em `src/lib/i18n/dict/*.ts`, nos 10 idiomas;
- propriedades lógicas (start/end) para funcionar em árabe (RTL).

## Banco

Migrações em `supabase/migrations/`. O projeto Supabase não está acessível pelo conector desta conta: entregue o SQL para o usuário rodar no SQL Editor.
