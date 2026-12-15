-- Additive private progress validation; no content/learner/Studio rewrites.
create function public.guard_advanced_day_drafts() returns trigger language plpgsql security invoker set search_path=public as $$
declare item jsonb; prior_count integer:=0; incoming jsonb; n integer;
begin
 if new.progress ? 'formDrafts' then
  if jsonb_typeof(new.progress->'formDrafts') is distinct from 'object' or octet_length((new.progress->'formDrafts')::text)>1100000 then raise exception 'Invalid or oversized form drafts'; end if;
  if (select count(*) from jsonb_object_keys(new.progress->'formDrafts'))>600 then raise exception 'Too many unfinished form drafts'; end if;
  if exists(select 1 from jsonb_object_keys(new.progress->'formDrafts') k where length(k) not between 1 and 500 or k in ('__proto__','constructor','prototype')) then raise exception 'Invalid draft key'; end if;
 end if;
 if tg_op='UPDATE' then prior_count:=jsonb_array_length(coalesce(old.progress->'dailyLearning'->'attempts','[]')); end if;
 incoming:=coalesce(new.progress->'dailyLearning'->'attempts','[]');
 for n in prior_count..jsonb_array_length(incoming)-1 loop
  item:=incoming->n;
  if item ? 'studyId' then
   if jsonb_typeof(item->'studyId') is distinct from 'string' or length(item->>'studyId') not between 1 and 200 or not exists(select 1 from public.lessons l cross join lateral jsonb_array_elements(coalesce(l.content->'supplements'->'studies','[]')) s where l.id=item->>'lessonId' and s->>'id'=item->>'studyId') then raise exception 'Unknown advanced study on this lesson'; end if;
  end if;
 end loop;
 prior_count:=0;
 if tg_op='UPDATE' then prior_count:=jsonb_array_length(coalesce(old.progress->'learningSystem'->'submissions','[]')); end if;
 incoming:=coalesce(new.progress->'learningSystem'->'submissions','[]');
 for n in prior_count..jsonb_array_length(incoming)-1 loop
  item:=incoming->n;
  if item->>'target' like 'study:%' and not exists(select 1 from public.lessons l cross join lateral jsonb_array_elements(coalesce(l.content->'supplements'->'studies','[]')) s where l.id=item->>'lessonId' and s->>'id'=split_part(item->>'target',':',2)) then raise exception 'Unknown advanced work unit'; end if;
 end loop;
 return new;
end $$;
create trigger guard_advanced_day_drafts before insert or update on public.learners for each row execute function public.guard_advanced_day_drafts();

-- JSON tree limits also apply to direct owner SQL/API writes, not only the UI.
create function public.valid_form_draft_tree(v jsonb, depth integer default 0) returns boolean
language plpgsql immutable set search_path=public as $$
declare k text; child jsonb;
begin
 if depth > 17 then return false; end if;
 case jsonb_typeof(v)
 when 'string' then return length(v #>> '{}') <= 250000;
 when 'array' then
  if jsonb_array_length(v)>5000 then return false; end if;
  for child in select value from jsonb_array_elements(v) loop
   if not public.valid_form_draft_tree(child,depth+1) then return false; end if;
  end loop;
 when 'object' then
  for k,child in select key,value from jsonb_each(v) loop
   if k in ('__proto__','constructor','prototype') or not public.valid_form_draft_tree(child,depth+1) then return false; end if;
  end loop;
 else null;
 end case;
 return true;
end $$;

create function public.guard_advanced_brain_sources() returns trigger language plpgsql security invoker set search_path=public as $$
declare session_doc jsonb; q jsonb;
begin
 if new.progress ? 'formDrafts' and not public.valid_form_draft_tree(new.progress->'formDrafts') then raise exception 'Invalid form draft tree'; end if;
 for session_doc in select value from jsonb_array_elements(coalesce(new.progress->'brain'->'sessions','[]')) loop
  for q in select value from jsonb_array_elements(session_doc->'questions') loop
   if q ? 'studyId' then
    if jsonb_typeof(q->'studyId') is distinct from 'string' or length(q->>'studyId') not between 1 and 200
      or not exists(select 1 from public.lessons l cross join lateral jsonb_array_elements(coalesce(l.content->'supplements'->'studies','[]')) s where l.id=q->>'lessonId' and s->>'id'=q->>'studyId')
      or not exists(select 1 from jsonb_array_elements(coalesce(new.progress->'dailyLearning'->'attempts','[]')) a where a->>'lessonId'=q->>'lessonId' and a->>'studyId'=q->>'studyId'
        union all select 1 from jsonb_array_elements(coalesce(new.progress->'learningSystem'->'submissions','[]')) a where a->>'lessonId'=q->>'lessonId' and split_part(a->>'target',':',1)='study' and split_part(a->>'target',':',2)=q->>'studyId')
      then raise exception 'Unknown or unpracticed advanced Brain source'; end if;
   end if;
  end loop;
 end loop;
 return new;
end $$;
create trigger guard_advanced_brain_sources before insert or update on public.learners for each row execute function public.guard_advanced_brain_sources();
