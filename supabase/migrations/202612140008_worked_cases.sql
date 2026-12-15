-- Append complete original worked cases, preserving every existing lesson field,
-- supplement study, editorial history, identity, ordering and learner record.
create function public.publish_worked_cases(bundle jsonb) returns integer
language plpgsql security definer set search_path=public,pg_temp as $$
declare incoming jsonb; lesson public.lessons; latest integer; next_rev integer; changed integer:=0; cases jsonb; c jsonb;
begin
 if bundle->>'format' is distinct from '1' or jsonb_typeof(bundle->'lessons') is distinct from 'array' then raise exception 'Invalid worked-case bundle';end if;
 for incoming in select value from jsonb_array_elements(bundle->'lessons') where value->'supplements' ? 'workedCases' loop
  cases:=incoming->'supplements'->'workedCases';
  if jsonb_typeof(cases) is distinct from 'array' or jsonb_array_length(cases) not between 1 and 20 then raise exception 'Invalid worked cases';end if;
  for c in select value from jsonb_array_elements(cases) loop
   if jsonb_typeof(c->'lessonIds') is distinct from 'array' or not(c->'lessonIds' ? (incoming->>'id')) or length(coalesce(c->>'overview',''))<100 or jsonb_typeof(c->'artifacts') is distinct from 'array' or jsonb_array_length(c->'artifacts')<2 or jsonb_typeof(c->'criteria') is distinct from 'array' or jsonb_array_length(c->'criteria')<>3 then raise exception 'Incomplete worked case';end if;
   if exists(select 1 from jsonb_array_elements(c->'artifacts') a where length(coalesce(a->>'body',''))<200 or length(coalesce(a->>'title',''))=0) then raise exception 'Missing complete artifact';end if;
  end loop;
  select * into strict lesson from public.lessons where id=incoming->>'id' for update;
  if lesson.content->'supplements'->'workedCases'=cases then continue;end if;
  select max(revision) into latest from public.lesson_versions where lesson_id=lesson.id;
  if lesson.revision<>2 or latest<>2 then raise exception 'CONFLICT: review intervening editorial changes';end if;
  next_rev:=public.save_curriculum_draft(jsonb_set(lesson.content,'{supplements,workedCases}',cases),lesson.position,lesson.prerequisite_ids,lesson.revision,latest);
  perform public.publish_curriculum_revision(lesson.id,next_rev,lesson.revision);changed:=changed+1;
 end loop;
 return changed;
end $$;
revoke all on function public.publish_worked_cases(jsonb) from public,anon,authenticated;
