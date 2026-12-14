-- Additive adapter for existing module records. Never replay the design draft.
alter table public.profiles add column sync_revision bigint not null default 0;
alter table public.profiles add column last_operation uuid;
alter table public.animation_projects add column document jsonb;
alter table public.learners add column progress jsonb not null default '{"completed":[],"minutes":0,"answers":{},"reflections":{},"dates":[],"notes":{},"bookmarks":[],"achievements":[]}';
-- Stable IDs retain imported histories and relationships; module payloads remain lossless.
create table public.studio_records (
 id uuid primary key,
 owner_id uuid not null references public.profiles(id) default auth.uid(),
 project_id uuid references public.animation_projects(id),
 learner_id uuid references public.learners(id),
 kind text not null,
 document jsonb not null check(jsonb_typeof(document)='object'),
 updated_at timestamptz not null default now(),
 check(kind <> 'projects')
);
create index studio_records_owner_idx on public.studio_records(owner_id);
create index studio_records_project_idx on public.studio_records(project_id);
create index studio_records_learner_idx on public.studio_records(learner_id);
alter table public.studio_records enable row level security;
create policy record_read on public.studio_records for select to authenticated using (
 owner_id=auth.uid() or (learner_id is null and project_id is not null and public.project_access(project_id,false))
);
-- All application writes go through a bounded security-invoker transaction below.
create policy record_insert on public.studio_records for insert to authenticated with check (
 owner_id=auth.uid() and (project_id is null or exists(select 1 from public.animation_projects p where p.id=project_id and p.owner_id=auth.uid()))
 and (learner_id is null or exists(select 1 from public.learners l where l.id=learner_id and l.guardian_id=auth.uid()))
);
create policy record_update on public.studio_records for update to authenticated using(owner_id=auth.uid()) with check (
 owner_id=auth.uid() and (project_id is null or exists(select 1 from public.animation_projects p where p.id=project_id and p.owner_id=auth.uid()))
 and (learner_id is null or exists(select 1 from public.learners l where l.id=learner_id and l.guardian_id=auth.uid()))
);
-- Prevent bypassing immutable approval/version history through direct REST writes.
create function public.guard_studio_document() returns trigger language plpgsql set search_path=public as $$
begin
 if new.owner_id<>old.owner_id or new.id<>old.id or (tg_table_name='studio_records' and new.kind<>old.kind) then
  raise exception 'Record identity is immutable';
 end if;
 if old.document is not null and new.document is distinct from old.document then
  if old.document->>'status' in ('Approved','Published') then raise exception 'Approved original is immutable; create a new draft'; end if;
  if (new.document->>'version')::int<=(old.document->>'version')::int then raise exception 'Revision must advance by one'; end if;
  if not (coalesce(new.document->'history','[]') @> coalesce(old.document->'history','[]') and coalesce(new.document->'history','[]') @> jsonb_build_array(jsonb_build_object('version',(old.document->>'version')::int,'data',old.document-'history'))) then
   raise exception 'Previous revision must be preserved';
  end if;
 end if;
 return new;
end $$;
create trigger guard_studio_record before update on public.studio_records for each row execute function public.guard_studio_document();
-- Projects have the same document/revision contract, without a kind column.
create function public.guard_project_document() returns trigger language plpgsql set search_path=public as $$
begin
 if new.id<>old.id or new.owner_id<>old.owner_id then raise exception 'Project ownership is immutable'; end if;
 if old.document is not null and new.document is distinct from old.document then
  if old.document->>'status' in ('Approved','Published') then raise exception 'Approved project is immutable'; end if;
  if (new.document->>'version')::int<=(old.document->>'version')::int then raise exception 'Revision must advance by one'; end if;
  if not (coalesce(new.document->'history','[]') @> coalesce(old.document->'history','[]') and coalesce(new.document->'history','[]') @> jsonb_build_array(jsonb_build_object('version',(old.document->>'version')::int,'data',old.document-'history'))) then raise exception 'Previous revision must be preserved'; end if;
 end if;
 return new;
end $$;
create trigger guard_project_record before update on public.animation_projects for each row execute function public.guard_project_document();
create function public.bootstrap_academy() returns void language plpgsql security invoker set search_path=public as $$
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 insert into public.profiles(id,display_name) values(auth.uid(),'Account owner') on conflict(id) do nothing;
 insert into public.learners(guardian_id,display_name,track) values(auth.uid(),'Adult learner','adult'),(auth.uid(),'Young creator','young') on conflict(guardian_id,track) do nothing;
end $$;
create function public.save_academy_state(expected_revision bigint, operation_id uuid, payload jsonb) returns bigint language plpgsql security invoker set search_path=public as $$
declare rev bigint; last_op uuid; r jsonb; l record; p uuid; learner uuid;
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 select sync_revision,last_operation into rev,last_op from public.profiles where id=auth.uid() for update;
 if rev is null then raise exception 'Account not initialized'; end if;
 if operation_id=last_op then return rev; end if;
 if rev<>expected_revision then raise exception 'CONFLICT: reload cloud data before saving'; end if;
 if jsonb_typeof(payload->'records')<>'array' or jsonb_array_length(payload->'records')>5000 or octet_length(payload::text)>8388608 then raise exception 'Invalid or oversized state'; end if;
 -- No deletion by omission: reset/import can never silently delete cloud data.
 for r in select value from jsonb_array_elements(payload->'records') where value->>'kind'='projects' loop
  insert into public.animation_projects(id,owner_id,name,description,status,document)
  values((r->>'id')::uuid,auth.uid(),r->>'title',r->>'description',r->>'status',r)
  on conflict(id) do update set name=excluded.name,description=excluded.description,status=excluded.status,document=excluded.document,updated_at=now()
  where animation_projects.owner_id=auth.uid() and animation_projects.document is distinct from excluded.document;
  if not exists(select 1 from public.animation_projects where id=(r->>'id')::uuid and owner_id=auth.uid()) then raise exception 'Project not owned'; end if;
 end loop;
 for r in select value from jsonb_array_elements(payload->'records') where value->>'kind'<>'projects' loop
  p:=nullif(r->>'project','')::uuid; learner:=null;
  if r->>'kind'='workspace' and r->>'owner'<>'shared' then
   select id into learner from public.learners where guardian_id=auth.uid() and track=r->>'owner';
   if learner is null then raise exception 'Invalid learner'; end if;
  end if;
  insert into public.studio_records(id,owner_id,project_id,learner_id,kind,document)
  values((r->>'id')::uuid,auth.uid(),p,learner,r->>'kind',r)
  on conflict(id) do update set project_id=excluded.project_id,learner_id=excluded.learner_id,document=excluded.document,updated_at=now()
  where studio_records.owner_id=auth.uid() and studio_records.document is distinct from excluded.document;
  if not exists(select 1 from public.studio_records where id=(r->>'id')::uuid and owner_id=auth.uid()) then raise exception 'Record not owned'; end if;
 end loop;
 for l in select id,track from public.learners where guardian_id=auth.uid() loop
  if jsonb_typeof(payload->'profiles'->l.track)<>'object' then raise exception 'Missing learner progress'; end if;
  update public.learners set progress=payload->'profiles'->l.track where id=l.id;
 end loop;
 update public.profiles set sync_revision=rev+1,last_operation=operation_id where id=auth.uid();
 return rev+1;
end $$;
revoke all on function public.bootstrap_academy() from public,anon;
revoke all on function public.save_academy_state(bigint,uuid,jsonb) from public,anon;
grant execute on function public.bootstrap_academy() to authenticated;
grant execute on function public.save_academy_state(bigint,uuid,jsonb) to authenticated;
grant select,insert,update on public.studio_records to authenticated;
-- No permanent public links. Shared project files may use project-scoped immutable paths.
create policy project_asset_read on storage.objects for select to authenticated using (
 bucket_id='academy-private' and (storage.foldername(name))[1]='projects'
 and public.project_access(((storage.foldername(name))[2])::uuid,false)
);
create policy project_asset_insert on storage.objects for insert to authenticated with check (
 bucket_id='academy-private' and (storage.foldername(name))[1]='projects'
 and exists(select 1 from public.animation_projects p where p.id=((storage.foldername(name))[2])::uuid and p.owner_id=auth.uid())
);

-- One statement snapshot avoids mixed revisions from parallel REST reads.
create function public.load_academy_state() returns jsonb language sql stable security invoker set search_path=public as $$
 select jsonb_build_object(
 'profile',(select to_jsonb(p) from public.profiles p where p.id=auth.uid()),
 'learners',coalesce((select jsonb_agg(to_jsonb(l)) from public.learners l where l.guardian_id=auth.uid()),'[]'),
 'projects',coalesce((select jsonb_agg(jsonb_build_object('owner_id',p.owner_id,'document',p.document)) from public.animation_projects p where p.document is not null),'[]'),
 'records',coalesce((select jsonb_agg(jsonb_build_object('owner_id',r.owner_id,'document',r.document)) from public.studio_records r),'[]'))
 where auth.uid() is not null
$$;
revoke all on function public.load_academy_state() from public,anon;
grant execute on function public.load_academy_state() to authenticated;
-- A non-null profile limit prevents unbounded payloads and malformed module records.
create function public.validate_academy_document() returns trigger language plpgsql set search_path=public as $$
declare d jsonb:=new.document; k text; q text;
begin
 if d is null then return new; end if;
 k:=d->>'kind';
 if d->>'id' is distinct from new.id::text or k not in ('projects','series','characters','references','episodes','storyboards','prompts','media','scenes','audio','assembly','tasks','publishing','workspace') or jsonb_typeof(d->'history') is distinct from 'array' or (d->>'version')::int<1 or length(d->>'title') not between 1 and 500 then raise exception 'Invalid record document'; end if;
 if tg_table_name='studio_records' then
  if k<>new.kind or nullif(d->>'project','')::uuid is distinct from new.project_id then raise exception 'Record scope mismatch'; end if;
 end if;
 if k='episodes' and d->>'status' in ('Approved','Published') then
  foreach q in array array['Character consistency','Character proportions','Visual continuity','Scene continuity','Audio quality','Lip-sync','Video quality','Dialogue clarity','Story quality','Copyright compliance','Export quality'] loop
   if d->'checks'->q is distinct from 'true'::jsonb then raise exception 'Episode QC incomplete'; end if;
  end loop;
 end if;
 if k='publishing' and coalesce(d->>'url','')<>'' and d->>'url' !~ '^https://' then raise exception 'HTTPS publishing URL required'; end if;
 return new;
end $$;
create trigger validate_studio_record before insert or update on public.studio_records for each row execute function public.validate_academy_document();
create trigger validate_project_record before insert or update on public.animation_projects for each row execute function public.validate_academy_document();
