-- Live SQL policy tests. All fixtures rolled back; no emails or durable accounts.
begin;
insert into auth.users(id,email,aud,role) values
 ('10000000-0000-4000-8000-000000000001','owner@academy-test.invalid','authenticated','authenticated'),
 ('10000000-0000-4000-8000-000000000002','other@academy-test.invalid','authenticated','authenticated');
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select public.bootstrap_academy();
do $$declare p jsonb; rev bigint;begin
 p:=jsonb_build_object('records',jsonb_build_array(jsonb_build_object('id','20000000-0000-4000-8000-000000000001','kind','projects','title','Private project','project','','status','Draft','version',1,'history','[]'::jsonb)),'profiles',jsonb_build_object('adult',jsonb_build_object('completed','["lesson-one"]'::jsonb,'minutes',5,'answers','{}'::jsonb,'reflections','{}'::jsonb,'dates','[]'::jsonb),'young',jsonb_build_object('completed','[]'::jsonb,'minutes',0,'answers','{}'::jsonb,'reflections','{}'::jsonb,'dates','[]'::jsonb)));
 rev:=public.save_academy_state(0,'30000000-0000-4000-8000-000000000001',p);if rev<>1 then raise exception 'save failed';end if;
 rev:=public.save_academy_state(0,'30000000-0000-4000-8000-000000000001',p);if rev<>1 then raise exception 'retry duplicated';end if;
 begin perform public.save_academy_state(0,'30000000-0000-4000-8000-000000000002',p);raise exception 'stale revision accepted';exception when raise_exception then if sqlerrm not like 'CONFLICT:%' then raise;end if;end;
 if (select count(*) from public.animation_projects)<>1 then raise exception 'duplicate project';end if;
 if (select progress->'completed' from public.learners where track='young')<>'[]'::jsonb then raise exception 'learner progress leaked';end if;
end $$;
insert into storage.objects(bucket_id,name) values('academy-private','10000000-0000-4000-8000-000000000001/40000000-0000-4000-8000-000000000001');
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',true);
select public.bootstrap_academy();
do $$begin
 if exists(select 1 from public.animation_projects) then raise exception 'other account read private project';end if;
 if exists(select 1 from storage.objects where bucket_id='academy-private') then raise exception 'other account read private file';end if;
 if (select count(*) from public.learners)<>2 then raise exception 'other account read private learners';end if;
 begin insert into public.project_members(project_id,user_id,role) values('20000000-0000-4000-8000-000000000001',auth.uid(),'editor');raise exception 'self escalation accepted';exception when insufficient_privilege then null;end;
 begin insert into storage.objects(bucket_id,name) values('academy-private','10000000-0000-4000-8000-000000000001/stolen');raise exception 'foreign upload accepted';exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
insert into public.project_members(project_id,user_id,role) values('20000000-0000-4000-8000-000000000001','10000000-0000-4000-8000-000000000002','viewer');
insert into storage.objects(bucket_id,name) values('academy-private','projects/20000000-0000-4000-8000-000000000001/40000000-0000-4000-8000-000000000002');
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',true);
do $$declare n int;begin
 if (select count(*) from public.animation_projects)<>1 then raise exception 'member cannot read authorized project';end if;
 if (select count(*) from storage.objects where name like 'projects/%')<>1 then raise exception 'member cannot read project asset';end if;
 update public.animation_projects set name='Stolen' where id='20000000-0000-4000-8000-000000000001';get diagnostics n=row_count;if n<>0 then raise exception 'viewer wrote project';end if;
 update public.project_members set role='editor' where user_id=auth.uid();get diagnostics n=row_count;if n<>0 then raise exception 'viewer escalated role';end if;
end $$;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
delete from public.project_members where user_id='10000000-0000-4000-8000-000000000002';
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',true);
do $$begin if exists(select 1 from public.animation_projects) or exists(select 1 from storage.objects where name like 'projects/%') then raise exception 'revoked member retained access';end if;end $$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$begin
 if exists(select 1 from public.animation_projects) then raise exception 'anonymous project access';end if;
 begin perform public.load_academy_state();raise exception 'anonymous cloud RPC';exception when insufficient_privilege then null;end;
end $$;
reset role;
rollback;
select 'PASS: owner persistence, idempotent retry, stale revision, learner isolation, cross-account reads, role escalation, storage prefix, viewer permissions, revocation and anonymous denial; fixtures rolled back' as result;
