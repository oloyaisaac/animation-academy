-- Household review provenance and append-only history, including direct authenticated writes.
-- Self-reported household review is not a separate examiner/reviewer permission.
create function public.guard_household_review_history() returns trigger
language plpgsql security invoker set search_path=public as $$
declare prior jsonb := '[]'; incoming jsonb; item jsonb; criterion jsonb; doc jsonb;
 rubric jsonb; count_prior integer; n integer; lesson_id text;
begin
 if tg_op='DELETE' then
  if jsonb_array_length(coalesce(old.progress->'evidenceReviews','[]'))>0 then raise exception 'Reviewed learner history cannot be deleted'; end if;
  return old;
 end if;
 if tg_op='UPDATE' then
  prior:=coalesce(old.progress->'evidenceReviews','[]');
  if new.guardian_id is distinct from old.guardian_id or new.track is distinct from old.track then
   if jsonb_array_length(prior)>0 then raise exception 'Reviewed learner identity is immutable'; end if;
  end if;
 end if;
 incoming:=coalesce(new.progress->'evidenceReviews','[]');
 if jsonb_typeof(incoming) is distinct from 'array' or jsonb_array_length(incoming)>1000 then raise exception 'Invalid household review history'; end if;
 count_prior:=jsonb_array_length(prior);
 if jsonb_array_length(incoming)<count_prior then raise exception 'Household review history is append-only'; end if;
 for n in 0..jsonb_array_length(incoming)-1 loop
  item:=incoming->n;
  if n<count_prior then
   if item is distinct from prior->n then raise exception 'Household review history is append-only'; end if;
   continue;
  end if;
  if jsonb_typeof(item) is distinct from 'object' or item->>'learner' is distinct from new.track or item->>'basis' is distinct from 'household-review'
   or coalesce(item->>'outcome','') not in ('Passed','Needs improvement') or coalesce(item->>'target','') !~ '^(lesson:.+|stage:[0-9]+)$'
   or exists(select 1 from unnest(array['id','recordId','recordTitle','reviewer','feedback','nextAction','created']) k where coalesce(length(btrim(item->>k)),0)=0)
   or length(item->>'reviewer')>120 or length(item->>'feedback')>4000 or length(item->>'nextAction')>4000
   or jsonb_typeof(item->'recordVersion') is distinct from 'number' or (item->>'recordVersion')::numeric<1
   or (item->>'recordVersion')::numeric<>trunc((item->>'recordVersion')::numeric)
   or jsonb_typeof(item->'criteria') is distinct from 'array' then raise exception 'Invalid household review'; end if;
  perform (item->>'created')::timestamptz;
  if exists(select 1 from jsonb_array_elements(incoming) x where x->>'id'=item->>'id' group by x->>'id' having count(*)>1) then raise exception 'Duplicate household review ID'; end if;
  if jsonb_array_length(item->'criteria') not between 1 and 30 then raise exception 'Missing review rubric'; end if;
  for criterion in select value from jsonb_array_elements(item->'criteria') loop
   if coalesce(length(btrim(criterion->>'text')),0)=0 or coalesce(length(btrim(criterion->>'observation')),0)=0
    or length(criterion->>'observation')>4000 or jsonb_typeof(criterion->'passed') is distinct from 'boolean'
    or (item->>'outcome'='Passed' and criterion->'passed'<>'true'::jsonb) then raise exception 'Every passing criterion needs observed practical evidence'; end if;
  end loop;
  select document into doc from public.studio_records where id=(item->>'recordId')::uuid and owner_id=new.guardian_id and kind='workspace';
  if doc is null or coalesce(doc->>'owner','') not in (new.track,'shared') or coalesce(doc->>'status','') not in ('Submitted','Reviewed','Needs revision')
   or doc->>'version' is distinct from item->>'recordVersion' or doc->>'title' is distinct from item->>'recordTitle' then raise exception 'Review requires current submitted owned/shared evidence'; end if;
  if item->>'target' like 'lesson:%' then
   lesson_id:=substring(item->>'target' from 8);
   select content->'criteria' into rubric from public.lessons where id=lesson_id and published;
   if rubric is null or (select jsonb_agg(c->'text' order by ord) from jsonb_array_elements(item->'criteria') with ordinality x(c,ord)) is distinct from rubric then raise exception 'Review must use the current published lesson rubric'; end if;
   if coalesce(doc->>'lessonId','')<>lesson_id and not exists(select 1 from public.lessons where id=lesson_id and doc->>'lesson'='Day '||(content->>'day')||': '||title) then raise exception 'Evidence must link to the reviewed lesson'; end if;
  else
   if not exists(select 1 from public.learning_stages where id=substring(item->>'target' from 7)::integer) then raise exception 'Unknown project checkpoint'; end if;
  end if;
 end loop;
 return new;
end $$;
revoke all on function public.guard_household_review_history() from public,anon,authenticated;
create trigger household_review_history before insert or update or delete on public.learners
for each row execute function public.guard_household_review_history();
revoke truncate on public.learners from anon,authenticated;
