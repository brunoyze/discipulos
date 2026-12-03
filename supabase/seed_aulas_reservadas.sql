-- Reserva as aulas de cada caderno (sem vídeo ainda; alunos não veem até ganhar o vídeo).
-- Caderno 1: Aviso + 15 · Caderno 2: 8 · Caderno 3: 9 · Caderno 4: 10 · Caderno 5: 6
-- Pode rodar mais de uma vez: só completa o que falta.
do $$
declare
  c uuid;
  m record;
  total int;
  n int;
  i int;
begin
  select id into c from public.courses order by created_at limit 1;
  for m in select id, title from public.modules where course_id = c loop
    total := case
      when m.title like 'Caderno 1%' then 15
      when m.title like 'Caderno 2%' then 8
      when m.title like 'Caderno 3%' then 9
      when m.title like 'Caderno 4%' then 10
      when m.title like 'Caderno 5%' then 6
      else 0 end;
    for i in 1..total loop
      if not exists (select 1 from public.lessons where module_id = m.id and title = 'Aula ' || i) then
        select coalesce(max(position) + 1, 0) into n from public.lessons where module_id = m.id;
        insert into public.lessons (module_id, title, youtube_id, position, published)
        values (m.id, 'Aula ' || i, '', n, false);
      end if;
    end loop;
  end loop;
end $$;
