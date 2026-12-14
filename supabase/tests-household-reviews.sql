-- Trusted rollback-only live test. No durable account or private row output.
begin;
insert into auth.users(id,email,aud,role) values('50000000-0000-4000-8000-000000000001','reviews@academy-test.invalid','authenticated','authenticated');
set local role authenticated;
select set_config('request.jwt.claim.sub','50000000-0000-4000-8000-000000000001',true);
select public.bootstrap_academy();
do $$declare doc jsonb; review jsonb; rubric jsonb; n integer;begin
 if has_table_privilege('authenticated','public.learners','TRUNCATE') then raise exception 'Unsafe truncate grant';end if;
 doc:=jsonb_build_object('id','50000000-0000-4000-8000-000000000002','kind','workspace','title','Original review fixture','owner','shared','status','Submitted','version',1,'history','[]'::jsonb,'lessonId','day-1');
 insert into public.studio_records(id,owner_id,kind,document) values('50000000-0000-4000-8000-000000000002',auth.uid(),'workspace',doc);
 select jsonb_agg(jsonb_build_object('text',c,'passed',true,'observation','Observed practical comparison in the saved original and revision') order by ord) into rubric from public.lessons,jsonb_array_elements_text(content->'criteria') with ordinality x(c,ord) where id='day-1';
 review:=jsonb_build_object('id','50000000-0000-4000-8000-000000000003','target','lesson:day-1','learner','adult','recordId','50000000-0000-4000-8000-000000000002','recordVersion',1,'recordTitle','Original review fixture','reviewer','Household partner','criteria',rubric,'outcome','Passed','feedback','The revised comparison communicates timing','nextAction','Repeat with a heavier ball','created',now(),'basis','household-review');
 update public.learners set progress=jsonb_set(progress,'{evidenceReviews}',jsonb_build_array(review)) where track='adult';
 begin update public.learners set progress=progress-'evidenceReviews' where track='adult';raise exception 'Erasure accepted';exception when raise_exception then if sqlerrm not like 'Household review history is append-only%' then raise;end if;end;
 begin update public.learners set progress=jsonb_set(progress,'{evidenceReviews,0,feedback}','"rewritten"') where track='adult';raise exception 'Rewrite accepted';exception when raise_exception then if sqlerrm not like 'Household review history is append-only%' then raise;end if;end;
 begin delete from public.learners where track='adult';raise exception 'Delete accepted';exception when raise_exception then if sqlerrm not like 'Reviewed learner history cannot be deleted%' then raise;end if;end;
 begin update public.learners set progress=jsonb_set(progress,'{evidenceReviews}',jsonb_build_array(review)) where track='young';raise exception 'Other learner review accepted';exception when raise_exception then if sqlerrm not like 'Invalid household review%' then raise;end if;end;
 begin update public.learners set progress=jsonb_set(progress,'{evidenceReviews}',jsonb_build_array(review,review||jsonb_build_object('id','50000000-0000-4000-8000-000000000004','recordVersion',2))) where track='adult';raise exception 'Missing evidence version accepted';exception when raise_exception then if sqlerrm not like 'Review requires current submitted owned/shared evidence%' then raise;end if;end;
 if (select jsonb_array_length(progress->'evidenceReviews') from public.learners where track='adult')<>1 then raise exception 'Saved review unavailable';end if;
 if exists(select 1 from public.learners where track='young' and progress?'evidenceReviews') then raise exception 'Shared evidence auto-completed younger review';end if;
end$$;
reset role;
rollback;
select 'PASS: direct authenticated review persistence, erase/rewrite/delete denial, learner separation, shared evidence and missing-version denial; fixtures rolled back' as result;
