-- Execute as trusted migration role. Everything, including all draft/publication fixtures, rolls back.
begin;
create temporary table curriculum_preserved as select
 (select md5(coalesce(string_agg(id::text||progress::text,',' order by id),'')) from public.learners) as progress_hash,
 (select md5(coalesce(string_agg(id::text||document::text,',' order by id),'')) from public.studio_records) as records_hash,
 (select md5(coalesce(string_agg(id::text||coalesce(document::text,''),',' order by id),'')) from public.animation_projects) as projects_hash;
do $$begin
 if (select count(*) from public.lessons where published)<>30 or (select count(*) from public.learning_stages)<>12 then raise exception 'Expected all current curriculum'; end if;
 if has_table_privilege('anon','public.lessons','TRUNCATE') or has_table_privilege('authenticated','public.lessons','TRUNCATE') or has_table_privilege('authenticated','public.lesson_versions','SELECT') then raise exception 'Unsafe curriculum grants'; end if;
end$$;
-- Edit existing lesson: draft must not replace current projection.
select public.save_curriculum_draft(content||jsonb_build_object('simple',content->>'simple'||' CHECKED_DRAFT_ONLY'),position,prerequisite_ids,revision,revision) from public.lessons where id='day-1';
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',true);
set local role authenticated;
do $$declare snapshot jsonb;begin
 snapshot:=public.read_published_curriculum();
 if jsonb_array_length(snapshot->'lessons')<>30 then raise exception 'Authenticated published read failed'; end if;
 if snapshot::text like '%CHECKED_DRAFT_ONLY%' then raise exception 'Draft leaked'; end if;
 begin perform public.publish_curriculum_revision('day-1',2,1);raise exception 'Learner published';exception when insufficient_privilege then null;end;
 begin perform public.save_curriculum_draft('{}',31,'{}',0,0);raise exception 'Learner created draft';exception when insufficient_privilege then null;end;
 begin perform 1 from public.lesson_versions;raise exception 'Learner read drafts';exception when insufficient_privilege then null;end;
 begin update public.lessons set title='unauthorized' where id='day-1';raise exception 'Learner edited content';exception when insufficient_privilege then null;end;
end$$;
reset role;
do $$begin
 begin perform public.save_curriculum_draft(content,position,prerequisite_ids,revision,1) from public.lessons where id='day-1';raise exception 'Stale draft accepted';exception when raise_exception then if sqlerrm not like 'CONFLICT:%' then raise;end if;end;
 begin update public.lesson_versions set content='{}' where lesson_id='day-1' and revision=1;raise exception 'History mutated';exception when raise_exception then if sqlerrm not like 'Lesson revision content is immutable%' then raise;end if;end;
end$$;
select public.publish_curriculum_revision('day-1',2,1);
-- Safe retry does not publish twice or overwrite later edits.
select public.publish_curriculum_revision('day-1',2,1);
set local role authenticated;
do $$begin
 if (select revision from public.lessons where id='day-1')<>2 or public.read_published_curriculum()::text not like '%CHECKED_DRAFT_ONLY%' then raise exception 'Publication not visible';end if;
end$$;
reset role;
set local role anon;
do $$begin
 begin perform public.read_published_curriculum();raise exception 'Anonymous curriculum RPC allowed';exception when insufficient_privilege then null;end;
 begin perform 1 from public.lessons;raise exception 'Anonymous curriculum table allowed';exception when insufficient_privilege then null;end;
end$$;
reset role;
do $$declare p record;begin
 select * into p from curriculum_preserved;
 if p.progress_hash is distinct from (select md5(coalesce(string_agg(id::text||progress::text,',' order by id),'')) from public.learners)
 or p.records_hash is distinct from (select md5(coalesce(string_agg(id::text||document::text,',' order by id),'')) from public.studio_records)
 or p.projects_hash is distinct from (select md5(coalesce(string_agg(id::text||coalesce(document::text,''),',' order by id),'')) from public.animation_projects) then raise exception 'Learner or Studio data changed';end if;
end$$;
select 'PASS: published/draft separation, immutable revisions, stale edit rejection, learner/anonymous denial, publication retry and learner/Studio preservation (rolled back)' as result;
rollback;
