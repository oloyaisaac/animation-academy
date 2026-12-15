-- Additive, no data rewrite. Owner RLS and CAS remain on learners.
-- Knowledge practice lives in the existing private learner progress document.
-- It cannot grant completion/competency. Dedicated exercise/scenario tables follow separately.
create function public.guard_daily_knowledge_history() returns trigger
language plpgsql security invoker set search_path=public as $$
declare prior jsonb := '[]'; incoming jsonb; item jsonb; n integer; k text;
begin
 if tg_op in ('UPDATE','DELETE') then
  prior:=coalesce(old.progress->'dailyLearning'->'attempts','[]');
 end if;
 if tg_op='DELETE' then
  if jsonb_array_length(prior)>0 then raise exception 'Daily practice history cannot be deleted'; end if;
  return old;
 end if;
 if tg_op='UPDATE' and jsonb_array_length(prior)>0 and
  (new.id is distinct from old.id or new.guardian_id is distinct from old.guardian_id or new.track is distinct from old.track) then
  raise exception 'Daily practice learner identity is immutable';
 end if;
 if new.progress ? 'dailyLearning' then
  if new.progress->'dailyLearning'->'version' is distinct from '1'::jsonb or jsonb_typeof(new.progress->'dailyLearning'->'attempts') is distinct from 'array' then raise exception 'Invalid daily practice version'; end if;
 end if;
 incoming:=coalesce(new.progress->'dailyLearning'->'attempts','[]');
 if jsonb_typeof(incoming) is distinct from 'array' or jsonb_array_length(incoming)>10000 then raise exception 'Invalid daily practice history'; end if;
 if jsonb_array_length(incoming)<jsonb_array_length(prior) then raise exception 'Daily practice history is append-only'; end if;
 for n in 0..jsonb_array_length(incoming)-1 loop
  item:=incoming->n;
  if n<jsonb_array_length(prior) then
   if item is distinct from prior->n then raise exception 'Daily practice history is append-only'; end if;
   continue;
  end if;
  if jsonb_typeof(item) is distinct from 'object' or item->'contentVersion' is distinct from '1'::jsonb
   or item->>'basis' is distinct from 'ungraded-practice'
   or coalesce(item->>'questionId','') not in ('recall','vocabulary','explanation','application','comparison')
   or jsonb_typeof(item->'criteria') is distinct from 'array' then raise exception 'Invalid daily practice attempt'; end if;
  if jsonb_array_length(item->'criteria')<>2 then raise exception 'Invalid daily practice criteria'; end if;
  foreach k in array array['id','lessonId','prompt','model','response','created'] loop
   if jsonb_typeof(item->k) is distinct from 'string' or coalesce(length(btrim(item->>k)),0)=0 or length(item->>k)>10000 then raise exception 'Invalid daily practice field'; end if;
  end loop;
  if length(item->>'response')>5000 or exists(select 1 from jsonb_array_elements(item->'criteria') c where jsonb_typeof(c)<>'string' or length(btrim(c#>>'{}'))=0 or length(c#>>'{}')>10000) then raise exception 'Invalid daily practice response'; end if;
  perform (item->>'created')::timestamptz;
  if not exists(select 1 from public.lessons where id=item->>'lessonId') then raise exception 'Unknown daily practice lesson'; end if;
  if exists(select 1 from jsonb_array_elements(incoming) a where a->>'id'=item->>'id' group by a->>'id' having count(*)>1) then raise exception 'Duplicate daily practice attempt'; end if;
 end loop;
 return new;
end $$;
create trigger guard_daily_knowledge before insert or update or delete on public.learners
for each row execute function public.guard_daily_knowledge_history();
