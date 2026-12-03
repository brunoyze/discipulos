-- Idioma de cada curso (bandeirinha que o aluno escolhe)
alter table public.courses
  add column if not exists language text not null default 'pt'
  check (language in ('pt','en','es','fr','de','it','ru','zh','hi','ar'));
