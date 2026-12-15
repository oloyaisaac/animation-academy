-- Trusted service/editor operation only. Append teaching to existing lesson documents;
-- never renumber identities or rewrite existing teaching/progress/Studio data.
create function public.publish_curriculum_supplements(bundle jsonb) returns integer
language plpgsql security definer set search_path=public,pg_temp as $$
declare incoming jsonb; current_l public.lessons; latest integer; count_changed integer:=0; revised jsonb; next_rev integer;
begin
 if bundle->>'format'<>'1' or jsonb_typeof(bundle->'lessons')<>'array' then raise exception 'Invalid supplement bundle'; end if;
 for incoming in select value from jsonb_array_elements(bundle->'lessons') where value ? 'supplements' loop
  if incoming->'supplements'->>'format'<>'1' or jsonb_typeof(incoming->'supplements'->'studies')<>'array' or jsonb_typeof(incoming->'supplements'->'promptLessons')<>'array' or jsonb_typeof(incoming->'supplements'->'promptTemplates')<>'array' then raise exception 'Invalid supplements'; end if;
  if exists(select 1 from jsonb_array_elements(incoming->'supplements'->'studies') s where s->>'lessonId' is distinct from incoming->>'id' or length(coalesce(s->>'teach',''))<100 or jsonb_array_length(s->'criteria')<>3 or not(s ? 'assessment') or not(s ? 'glossaryTerms') or not(s ? 'sources')) then raise exception 'Incomplete study'; end if;
  select * into strict current_l from public.lessons where id=incoming->>'id' for update;
  if current_l.content->'supplements'=incoming->'supplements' then continue; end if;
  select max(revision) into latest from public.lesson_versions where lesson_id=current_l.id;
  if current_l.revision<>1 or latest<>1 then raise exception 'CONFLICT: review existing editorial changes before supplement publication'; end if;
  revised:=current_l.content||jsonb_build_object('supplements',incoming->'supplements');
  next_rev:=public.save_curriculum_draft(revised,current_l.position,current_l.prerequisite_ids,current_l.revision,latest);
  perform public.publish_curriculum_revision(current_l.id,next_rev,current_l.revision);
  count_changed:=count_changed+1;
 end loop;
 return count_changed;
end $$;
revoke all on function public.publish_curriculum_supplements(jsonb) from public,anon,authenticated;
