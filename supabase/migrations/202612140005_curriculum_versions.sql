-- Additive curriculum publication; existing lesson/stage identities and learner JSONB untouched.
alter table public.learning_stages add column content jsonb not null default '{}';
alter table public.lessons add column revision integer not null default 0 check(revision>=0);
alter table public.lessons add column prerequisite_ids text[] not null default '{}';
-- RLS is not a substitute for revoking TRUNCATE and other non-RLS privileges.
revoke all on public.learning_stages, public.lessons from anon, authenticated;
grant select on public.learning_stages, public.lessons to authenticated;
create table public.lesson_versions (
 lesson_id text not null references public.lessons(id),
 revision integer not null check(revision>0),
 stage_id smallint not null references public.learning_stages(id),
 title text not null,
 position integer not null check(position>0),
 prerequisite_ids text[] not null default '{}',
 content jsonb not null check(jsonb_typeof(content)='object'),
 created_at timestamptz not null default now(),
 published_at timestamptz,
 primary key(lesson_id,revision),
 check(content->>'id'=lesson_id),
 check(content->>'title'=title),
 check((content->>'stage')::int=stage_id)
);
alter table public.lesson_versions enable row level security;
revoke all on public.lesson_versions from public,anon,authenticated;
-- Ordinary clients get current published material only, never editorial history or drafts.
create function public.read_published_curriculum() returns jsonb
language sql stable security invoker set search_path=public as $$
 select jsonb_build_object(
 'stages',coalesce((select jsonb_agg(to_jsonb(s) order by s.position) from public.learning_stages s where exists(select 1 from public.lessons l where l.stage_id=s.id and l.published)),'[]'),
 'lessons',coalesce((select jsonb_agg(jsonb_build_object('id',l.id,'stage_id',l.stage_id,'title',l.title,'position',l.position,'revision',l.revision,'prerequisite_ids',l.prerequisite_ids,'content',l.content) order by l.position) from public.lessons l where l.published),'[]'))
 where auth.uid() is not null
$$;
revoke all on function public.read_published_curriculum() from public,anon;
grant execute on function public.read_published_curriculum() to authenticated;

create function public.guard_lesson_version() returns trigger language plpgsql set search_path=public as $$
begin
 if tg_op='DELETE' then raise exception 'Lesson history is immutable'; end if;
 if (to_jsonb(new)-'published_at') is distinct from (to_jsonb(old)-'published_at') or old.published_at is not null or new.published_at is null then
  raise exception 'Lesson revision content is immutable; create a new draft';
 end if;
 return new;
end $$;
create trigger immutable_lesson_version before update or delete on public.lesson_versions for each row execute function public.guard_lesson_version();

-- Trusted editors only (postgres/authorized migration runner), never guardian metadata roles.
create function public.save_curriculum_draft(document jsonb,sort_position integer,prerequisites text[],expected_published integer,expected_latest integer) returns integer
language plpgsql security invoker set search_path=public as $$
declare identity text:=document->>'id'; current_revision integer; latest integer;
begin
 perform pg_advisory_xact_lock(hashtext('academy-curriculum-editor'));
 if identity is null or identity !~ '^[a-z0-9-]{1,100}$' or sort_position<1 or prerequisites is null then raise exception 'Invalid lesson identity/order'; end if;
 if jsonb_typeof(document)<>'object' or jsonb_typeof(document->'terms') is distinct from 'array' or jsonb_typeof(document->'steps') is distinct from 'array' or jsonb_typeof(document->'objectives') is distinct from 'array' or jsonb_typeof(document->'criteria') is distinct from 'array' or jsonb_array_length(document->'criteria')<>3 or jsonb_typeof(document->'reflection') is distinct from 'array' then raise exception 'Incomplete teaching fields'; end if;
 if exists(select 1 from unnest(array['title','simple','detailed','assignment','question','answer','prerequisites','adult','young','shared','research','submission','reading']) k where coalesce(length(document->>k),0)=0) then raise exception 'Missing teaching text'; end if;
 if identity=any(prerequisites) then raise exception 'Self prerequisite is invalid'; end if;
 select revision into current_revision from public.lessons where id=identity for update;
 if not found then
  if expected_published<>0 or expected_latest<>0 then raise exception 'CONFLICT: lesson does not exist'; end if;
  insert into public.lessons(id,stage_id,title,position,content,published) values(identity,(document->>'stage')::smallint,document->>'title',sort_position,document,false);
  current_revision:=0;
 end if;
 if current_revision<>expected_published then raise exception 'CONFLICT: published revision changed'; end if;
 select coalesce(max(revision),0) into latest from public.lesson_versions where lesson_id=identity;
 if latest<>expected_latest then raise exception 'CONFLICT: another draft exists'; end if;
 insert into public.lesson_versions(lesson_id,revision,stage_id,title,position,prerequisite_ids,content)
 values(identity,latest+1,(document->>'stage')::smallint,document->>'title',sort_position,prerequisites,document);
 return latest+1;
end $$;
revoke all on function public.save_curriculum_draft(jsonb,integer,text[],integer,integer) from public,anon,authenticated;

create function public.publish_curriculum_revision(identity text,version integer,expected_published integer) returns integer
language plpgsql security invoker set search_path=public as $$
declare draft public.lesson_versions; current_revision integer;
begin
 perform pg_advisory_xact_lock(hashtext('academy-curriculum-editor'));
 select revision into current_revision from public.lessons where id=identity for update;
 if not found then raise exception 'Lesson not found'; end if;
 if current_revision=version and exists(select 1 from public.lesson_versions where lesson_id=identity and revision=version and published_at is not null) then return version; end if;
 if current_revision<>expected_published then raise exception 'CONFLICT: published revision changed'; end if;
 select * into draft from public.lesson_versions where lesson_id=identity and revision=version and published_at is null;
 if not found then raise exception 'Unpublished revision not found'; end if;
 -- Stable day labels are used in historical workspace records; edits cannot reinterpret them.
 if current_revision>0 and (draft.content->>'day') is distinct from (select content->>'day' from public.lessons where id=identity) then raise exception 'Existing lesson day label is immutable'; end if;
 if exists(select 1 from public.lessons where published and id<>identity and content->>'day'=draft.content->>'day') then raise exception 'Duplicate stable day label'; end if;
 update public.lessons set stage_id=draft.stage_id,title=draft.title,position=draft.position,prerequisite_ids=draft.prerequisite_ids,content=draft.content,published=true,revision=version where id=identity;
 -- Every prerequisite must be published earlier. This also rejects cycles and dangling references.
 if exists(select 1 from public.lessons l cross join lateral unnest(l.prerequisite_ids) p where l.published and not exists(select 1 from public.lessons required where required.id=p and required.published and required.position<l.position)) then raise exception 'Missing, cyclic or out-of-order prerequisite'; end if;
 update public.lesson_versions set published_at=now() where lesson_id=identity and revision=version;
 return version;
end $$;
revoke all on function public.publish_curriculum_revision(text,integer,integer) from public,anon,authenticated;

-- Validated bootstrap input; fail rather than overwrite any existing editorial curriculum.
create function public.import_initial_curriculum(catalog jsonb) returns integer
language plpgsql security invoker set search_path=public as $$
declare s jsonb; l jsonb; identity text; sort_order integer:=0; v integer;
begin
 perform pg_advisory_xact_lock(hashtext('academy-curriculum-editor'));
 if exists(select 1 from public.lessons) or exists(select 1 from public.learning_stages) then raise exception 'Curriculum already exists; use revision workflow, not reseeding'; end if;
 if catalog->>'format'<>'1' or jsonb_array_length(catalog->'lessons')<>jsonb_array_length(catalog->'order') then raise exception 'Invalid initial catalog'; end if;
 for s in select value from jsonb_array_elements(catalog->'stages') loop
  insert into public.learning_stages(id,title,position,content) values((s->>'id')::smallint,s->>'title',(s->>'id')::int,s);
 end loop;
 for identity in select jsonb_array_elements_text(catalog->'order') loop
  select value into l from jsonb_array_elements(catalog->'lessons') where value->>'id'=identity;
  if l is null then raise exception 'Ordered lesson missing'; end if;
  sort_order:=sort_order+1;
  v:=public.save_curriculum_draft(l,sort_order,array(select jsonb_array_elements_text(catalog->'prerequisites'->identity)),0,0);
  perform public.publish_curriculum_revision(identity,v,0);
 end loop;
 return sort_order;
end $$;
revoke all on function public.import_initial_curriculum(jsonb) from public,anon,authenticated;
