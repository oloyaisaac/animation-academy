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
