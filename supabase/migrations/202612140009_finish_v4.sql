-- Append final worked finish to four existing lessons. Preserve every immutable
-- historical lesson and every field outside workedCases. Fail on editorial drift.
create function public.publish_finish_v4(bundle jsonb, baseline jsonb) returns integer
language plpgsql security definer set search_path=public,pg_temp as $$
declare incoming jsonb; original jsonb; lesson public.lessons; latest integer; next_rev integer; changed integer:=0; expected integer; cases jsonb;
begin
 if bundle->>'format' is distinct from '1' or baseline->>'format' is distinct from '1'
 or jsonb_typeof(bundle->'lessons') is distinct from 'array' or jsonb_array_length(bundle->'lessons')<>30
 or bundle->'order' is distinct from baseline->'order' or bundle->'stages' is distinct from baseline->'stages'
 or bundle->'prerequisites' is distinct from baseline->'prerequisites'
 then raise exception 'Invalid finish bundle'; end if;
 for incoming in select value from jsonb_array_elements(bundle->'lessons') where value->>'id' in ('day-20','day-21','day-23','day-24') loop
  select value into strict original from jsonb_array_elements(baseline->'lessons') where value->>'id'=incoming->>'id';
  cases:=incoming->'supplements'->'workedCases';
  if (incoming #- '{supplements,workedCases}') is distinct from (original #- '{supplements,workedCases}')
   or jsonb_typeof(cases) is distinct from 'array' or jsonb_array_length(cases)<>coalesce(jsonb_array_length(original->'supplements'->'workedCases'),0)+1
   or not exists(select 1 from jsonb_array_elements(cases) c where c->>'id'='shared-signal-finish-v2' and c->'lessonIds' ? (incoming->>'id') and length(c->>'overview')>100 and jsonb_array_length(c->'artifacts')>=4 and jsonb_array_length(c->'criteria')=3)
   or (cases - (jsonb_array_length(cases)-1)) is distinct from coalesce(original->'supplements'->'workedCases','[]'::jsonb)
   then raise exception 'Only complete final case append is allowed'; end if;
  select * into strict lesson from public.lessons where id=incoming->>'id' for update;
  if lesson.content=incoming then continue;end if;
  expected:=(baseline->'versions'->>(incoming->>'id'))::integer;
  select max(revision) into latest from public.lesson_versions where lesson_id=lesson.id;
  if lesson.content is distinct from original or lesson.revision<>expected or latest<>expected
   or lesson.position<>((select ordinality from jsonb_array_elements_text(baseline->'order') with ordinality where value=lesson.id)::integer)
   or to_jsonb(lesson.prerequisite_ids) is distinct from baseline->'prerequisites'->lesson.id
   then raise exception 'CONFLICT: preserve and review intervening editorial changes';end if;
  next_rev:=public.save_curriculum_draft(jsonb_set(lesson.content,'{supplements,workedCases}',cases),lesson.position,lesson.prerequisite_ids,lesson.revision,latest);
  perform public.publish_curriculum_revision(lesson.id,next_rev,lesson.revision);changed:=changed+1;
 end loop;
 return changed;
end $$;
revoke all on function public.publish_finish_v4(jsonb,jsonb) from public,anon,authenticated;
