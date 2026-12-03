-- ===== Perfis =====
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'aluno' check (role in ('aluno','admin')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), new.email);
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- impede o aluno de se promover a admin
create or replace function public.protect_role()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  -- auth.uid() nulo = alteração feita pelo painel do Supabase (SQL Editor)
  if new.role is distinct from old.role
     and auth.uid() is not null
     and not public.is_admin() then
    new.role := old.role;
  end if;
  return new;
end;
$$;
create trigger profiles_protect_role before update on public.profiles
  for each row execute function public.protect_role();

-- ===== Conteúdo =====
create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text default '',
  cover_url text,
  position int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  position int not null default 0
);
create index on public.modules(course_id);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  description text default '',
  youtube_id text not null,
  duration text,
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
create index on public.lessons(module_id);

-- ===== Interação =====
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
  body text not null check (char_length(body) between 2 and 4000),
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.questions(lesson_id);
create index on public.questions(user_id);

create table public.answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
  body text not null check (char_length(body) between 1 and 4000),
  is_official boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.answers(question_id);
create index on public.answers(user_id);

create table public.progress (
  user_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
create index on public.progress(lesson_id);

-- ===== RLS =====
alter table public.profiles  enable row level security;
alter table public.courses   enable row level security;
alter table public.modules   enable row level security;
alter table public.lessons   enable row level security;
alter table public.questions enable row level security;
alter table public.answers   enable row level security;
alter table public.progress  enable row level security;

-- perfis: logados veem perfis (para mostrar nome em perguntas); cada um edita o seu; admin tudo
create policy "profiles_select" on public.profiles for select to authenticated using (true);
create policy "profiles_update_self" on public.profiles for update to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "profiles_delete_admin" on public.profiles for delete to authenticated using ((select public.is_admin()));

-- cursos/módulos: vitrine pública (só publicados); admin gerencia
create policy "courses_select" on public.courses for select to anon, authenticated
  using (published or (select public.is_admin()));
create policy "courses_admin" on public.courses for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "modules_select" on public.modules for select to anon, authenticated
  using (exists (select 1 from public.courses c where c.id = course_id and (c.published or (select public.is_admin()))));
create policy "modules_admin" on public.modules for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- aulas: só logados (o youtube_id fica protegido para visitantes)
create policy "lessons_select" on public.lessons for select to authenticated
  using ((select public.is_admin()) or (published and exists (
    select 1 from public.modules m join public.courses c on c.id = m.course_id
    where m.id = module_id and c.published)));
create policy "lessons_admin" on public.lessons for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- perguntas
create policy "questions_select" on public.questions for select to authenticated using (true);
create policy "questions_insert" on public.questions for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "questions_update" on public.questions for update to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "questions_delete" on public.questions for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

-- respostas (somente admin marca como oficial)
create policy "answers_select" on public.answers for select to authenticated using (true);
create policy "answers_insert" on public.answers for insert to authenticated
  with check (user_id = (select auth.uid()) and (not is_official or (select public.is_admin())));
create policy "answers_update" on public.answers for update to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()))
  with check (not is_official or (select public.is_admin()));
create policy "answers_delete" on public.answers for delete to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

-- progresso: cada um o seu; admin lê tudo
create policy "progress_select" on public.progress for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "progress_insert" on public.progress for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "progress_delete" on public.progress for delete to authenticated
  using (user_id = (select auth.uid()));

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.protect_role() from public, anon, authenticated;
