-- Additional document guards, all fixtures rolled back.
begin;
insert into auth.users(id,email)values('10000000-0000-4000-8000-000000000001','guards@academy-test.invalid');
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select public.bootstrap_academy();
insert into public.studio_records(id,kind,document)values('20000000-0000-4000-8000-000000000003','characters','{"id":"20000000-0000-4000-8000-000000000003","kind":"characters","title":"Original","project":"","status":"Draft","version":1,"history":[]}');
do $$declare old_doc jsonb;new_doc jsonb;begin
 select document into old_doc from public.studio_records where id='20000000-0000-4000-8000-000000000003';
 begin update public.studio_records set document=jsonb_set(document,'{title}','"No history"');raise exception 'history loss accepted';exception when raise_exception then if sqlerrm not like 'Revision must advance%' then raise;end if;end;
 new_doc:=old_doc||jsonb_build_object('version',2,'status','Approved','history',jsonb_build_array(jsonb_build_object('version',1,'data',old_doc-'history','saved','2026-12-14')));
 update public.studio_records set document=new_doc where id='20000000-0000-4000-8000-000000000003';
 begin update public.studio_records set document=document||'{"title":"Replaced"}'::jsonb;raise exception 'approved original overwritten';exception when raise_exception then if sqlerrm not like 'Approved original is immutable%' then raise;end if;end;
 begin insert into public.studio_records(id,kind,document)values('20000000-0000-4000-8000-000000000004','episodes','{"id":"20000000-0000-4000-8000-000000000004","kind":"episodes","title":"Unchecked episode","status":"Approved","version":1,"history":[]}');raise exception 'QC bypass accepted';exception when raise_exception then if sqlerrm<>'Episode QC incomplete' then raise;end if;end;
end $$;
reset role;
rollback;
select 'PASS: preserved history, revision advancement, approved immutability, server episode QC; rolled back' as result;
