-- Cria o curso (se ainda não existir), os 5 Cadernos e a aula de Aviso do Caderno 1.
-- Pode rodar mais de uma vez: não duplica nada.
do $$
declare
  c uuid;
  m1 uuid;
  i int;
begin
  select id into c from public.courses order by created_at limit 1;
  if c is null then
    insert into public.courses (slug, title, description, language, published, position)
    values (
      'discipulos-fazendo-discipulos',
      'Discípulos Fazendo Discípulos',
      'Um caminho em 5 cadernos para seguir Jesus de perto e ajudar outros a fazerem o mesmo.',
      'pt', true, 0)
    returning id into c;
  end if;

  for i in 1..5 loop
    if not exists (select 1 from public.modules where course_id = c and title like 'Caderno ' || i || '%') then
      insert into public.modules (course_id, title, position) values (c, 'Caderno ' || i, i - 1);
    end if;
  end loop;

  select id into m1 from public.modules where course_id = c and title like 'Caderno 1%' limit 1;
  if not exists (select 1 from public.lessons where module_id = m1 and youtube_id = '_Zm91zO02JU') then
    insert into public.lessons (module_id, title, description, youtube_id, position, published)
    values (
      m1,
      'Aviso — antes de começar',
      'Comece por aqui: orientações importantes para aproveitar bem o Caderno 1 e todo o curso.',
      '_Zm91zO02JU', 0, true);
  end if;
end $$;
