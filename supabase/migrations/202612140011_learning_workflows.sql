-- Additive private evidence/assessment projection; existing progress and Studio assets are unchanged.
create table public.learning_submissions (
 id uuid primary key, owner_id uuid not null references public.profiles(id),
 learner_id uuid not null references public.learners(id), lesson_id text not null references public.lessons(id),
 evidence_id uuid not null references public.studio_records(id), evidence_version integer not null check(evidence_version>0),
 kind text not null check(kind in ('exercise','scenario','shared','weekly','revision')),
 target text not null, created_at timestamptz not null, document jsonb not null check(jsonb_typeof(document)='object'),
 unique(id,learner_id)
);
create table public.learning_work_reviews (
 id uuid primary key, owner_id uuid not null references public.profiles(id), learner_id uuid not null references public.learners(id),
 submission_id uuid not null, created_at timestamptz not null, document jsonb not null check(jsonb_typeof(document)='object'),
 foreign key(submission_id,learner_id) references public.learning_submissions(id,learner_id)
);
create table public.learning_mistakes (
 id uuid primary key, owner_id uuid not null references public.profiles(id), learner_id uuid not null references public.learners(id),
 lesson_id text not null references public.lessons(id), created_at timestamptz not null, document jsonb not null check(jsonb_typeof(document)='object')
);
create index learning_submissions_learner_lesson on public.learning_submissions(learner_id,lesson_id,created_at);
create index learning_reviews_submission on public.learning_work_reviews(submission_id,created_at);
create index learning_mistakes_learner on public.learning_mistakes(learner_id,created_at);
alter table public.learning_submissions enable row level security;
alter table public.learning_work_reviews enable row level security;
alter table public.learning_mistakes enable row level security;
create policy learning_submissions_read on public.learning_submissions for select to authenticated using(owner_id=auth.uid());
create policy learning_reviews_read on public.learning_work_reviews for select to authenticated using(owner_id=auth.uid());
create policy learning_mistakes_read on public.learning_mistakes for select to authenticated using(owner_id=auth.uid());
-- Only the narrowly scoped trigger writes the projection. No client direct writes.
revoke all on public.learning_submissions,public.learning_work_reviews,public.learning_mistakes from anon,authenticated;
grant select on public.learning_submissions,public.learning_work_reviews,public.learning_mistakes to authenticated;
create function public.project_learning_workflow() returns trigger language plpgsql security definer set search_path=public as $$
declare prior jsonb; incoming jsonb; item jsonb; old_item jsonb; key text; field_name text; n integer; j integer; rec jsonb; criterion jsonb; plan jsonb;
begin
 if tg_op='DELETE' then
  if coalesce(old.progress->'learningSystem','{}')<>'{}'::jsonb or coalesce(old.progress->'brain','{}')<>'{}'::jsonb then raise exception 'Learning history cannot be deleted'; end if;
  return old;
 end if;
 if tg_op='UPDATE' and (old.progress ? 'learningSystem' or old.progress ? 'brain') and
  (new.id<>old.id or new.guardian_id<>old.guardian_id or new.track<>old.track) then raise exception 'Learning identity is immutable'; end if;
 if new.progress ? 'learningSystem' then
  if new.progress->'learningSystem'->'version' is distinct from '1'::jsonb or jsonb_typeof(new.progress->'learningSystem'->'plans') is distinct from 'object' then raise exception 'Invalid learning system'; end if;
  for plan in select value from jsonb_each(new.progress->'learningSystem'->'plans') loop
   if jsonb_typeof(plan->'level') is distinct from 'number' or (plan->>'level')::numeric not between 0 and 4 or (plan->>'level')::numeric<>trunc((plan->>'level')::numeric)
    or jsonb_typeof(plan->'timing') is distinct from 'array' or jsonb_typeof(plan->'checklist') is distinct from 'array'
    or jsonb_typeof(plan->'reflection') is distinct from 'array' or jsonb_typeof(plan->'draft') is distinct from 'string' or length(plan->>'draft')>5000 then raise exception 'Invalid day plan'; end if;
   if jsonb_array_length(plan->'timing')<>8 or jsonb_array_length(plan->'reflection')<>7 then raise exception 'Invalid day plan lengths'; end if;
   for criterion in select value from jsonb_array_elements(plan->'timing') loop
    if jsonb_typeof(criterion)<>'number' or (criterion#>>'{}')::numeric not between 0 and 240 or (criterion#>>'{}')::numeric<>trunc((criterion#>>'{}')::numeric) then raise exception 'Invalid timing'; end if;
   end loop;
   if exists(select 1 from jsonb_array_elements(plan->'reflection') x where jsonb_typeof(x)<>'string' or length(x#>>'{}')>2000) then raise exception 'Invalid reflection'; end if;
  end loop;
 end if;
 foreach key in array array['submissions','reviews','mistakes'] loop
  prior:='[]'; if tg_op='UPDATE' then prior:=coalesce(old.progress->'learningSystem'->key,'[]'); end if;
  incoming:=coalesce(new.progress->'learningSystem'->key,'[]');
  if jsonb_typeof(incoming)<>'array' or jsonb_array_length(incoming)>3000 or (new.progress ? 'learningSystem' and not (new.progress->'learningSystem' ? key)) then raise exception 'Invalid learning history'; end if;
  if jsonb_array_length(incoming)<jsonb_array_length(prior) then raise exception 'Learning history is append-only'; end if;
  for n in 0..jsonb_array_length(incoming)-1 loop
   item:=incoming->n;
   if n<jsonb_array_length(prior) then
    if item is distinct from prior->n then raise exception 'Learning history is append-only'; end if;
    continue;
   end if;
   if jsonb_typeof(item)<>'object' or coalesce(length(item->>'id'),0)=0 then raise exception 'Invalid learning entry'; end if;
   if key='submissions' then
    if coalesce(item->>'kind','') not in ('exercise','scenario','shared','weekly','revision') or (item->>'kind'='scenario' and new.track<>'adult')
     or coalesce(length(btrim(item->>'response')),0)<30 or length(item->>'response')>5000 or coalesce(length(item->>'brief'),0)=0 or length(item->>'brief')>10000
     or coalesce(length(item->>'target'),0)=0 or jsonb_typeof(item->'criteria') is distinct from 'array'
     or jsonb_typeof(item->'level') is distinct from 'number' or (item->>'level')::numeric not between 0 and 4 or (item->>'level')::numeric<>trunc((item->>'level')::numeric) then raise exception 'Invalid learning submission'; end if;
    if jsonb_array_length(item->'criteria')<>3 or exists(select 1 from jsonb_array_elements(item->'criteria') x where jsonb_typeof(x)<>'string' or coalesce(length(btrim(x#>>'{}')),0)=0 or length(x#>>'{}')>10000) then raise exception 'Invalid learning rubric'; end if;
    select document into rec from public.studio_records where id=(item->>'evidenceId')::uuid and owner_id=new.guardian_id and kind='workspace';
    if rec is null or coalesce(rec->>'owner','') not in (new.track,'shared') or not ((rec->>'version')::integer=(item->>'evidenceVersion')::integer or exists(select 1 from jsonb_array_elements(rec->'history') x where x->>'version'=item->>'evidenceVersion')) then raise exception 'Accessible saved evidence version required'; end if;
    if item->>'kind'='revision' and not exists(select 1 from public.learning_submissions p where p.id=(item->>'target')::uuid and p.learner_id=new.id and p.lesson_id=item->>'lessonId' and (p.evidence_id<>(item->>'evidenceId')::uuid or p.evidence_version<>(item->>'evidenceVersion')::integer)) then raise exception 'Revision needs changed source evidence'; end if;
    insert into public.learning_submissions values((item->>'id')::uuid,new.guardian_id,new.id,item->>'lessonId',(item->>'evidenceId')::uuid,(item->>'evidenceVersion')::integer,item->>'kind',item->>'target',(item->>'created')::timestamptz,item);
   elsif key='reviews' then
    if item->>'basis' is distinct from 'household-review' or coalesce(length(btrim(item->>'reviewer')),0)<2 or length(item->>'reviewer')>120
     or jsonb_typeof(item->'ratings') is distinct from 'array' or jsonb_typeof(item->'observations') is distinct from 'array' then raise exception 'Invalid work review'; end if;
    if jsonb_array_length(item->'ratings')<>3 or jsonb_array_length(item->'observations')<>3 then raise exception 'Three rubric observations required'; end if;
    for j in 0..2 loop
     if item->'ratings'->j not in ('0'::jsonb,'1'::jsonb,'2'::jsonb) or jsonb_typeof(item->'observations'->j)<>'string' or coalesce(length(btrim(item->'observations'->>j)),0)<10 or length(item->'observations'->>j)>2000 then raise exception 'Invalid rubric observation'; end if;
    end loop;
    insert into public.learning_work_reviews values((item->>'id')::uuid,new.guardian_id,new.id,(item->>'submissionId')::uuid,(item->>'created')::timestamptz,item);
   else
    foreach field_name in array array['problem','cause','detection','correction','before','after'] loop
     if jsonb_typeof(item->field_name) is distinct from 'string' or coalesce(length(btrim(item->>field_name)),0)=0 or length(item->>field_name)>2000 then raise exception 'Invalid mistake'; end if;
    end loop;
    insert into public.learning_mistakes values((item->>'id')::uuid,new.guardian_id,new.id,item->>'lessonId',(item->>'created')::timestamptz,item);
   end if;
  end loop;
 end loop;
 -- Brain answers/rated results are immutable; new retries create new sessions.
 prior:='[]'; if tg_op='UPDATE' then prior:=coalesce(old.progress->'brain'->'sessions','[]'); end if;
 incoming:=coalesce(new.progress->'brain'->'sessions','[]');
 if new.progress ? 'brain' and new.progress->'brain'->'version' is distinct from '1'::jsonb then raise exception 'Invalid Brain version'; end if;
 if jsonb_typeof(incoming)<>'array' or jsonb_array_length(incoming)>500 or jsonb_array_length(incoming)<jsonb_array_length(prior) then raise exception 'Invalid Brain history'; end if;
 for n in 0..jsonb_array_length(incoming)-1 loop
  item:=incoming->n; old_item:=prior->n;
  if coalesce(item->>'mode','') not in ('Quick','Daily Memory','Weekly','Mixed','Weak Areas','Vocabulary','Practical Thinking') or jsonb_typeof(item->'questions') is distinct from 'array' then raise exception 'Invalid Brain session'; end if;
  if jsonb_array_length(item->'questions')<>10 then raise exception 'Brain session needs ten questions'; end if;
  perform (item->>'id')::uuid; perform (item->>'created')::timestamptz;
  if old_item is not null and (item-'questions') is distinct from (old_item-'questions') then raise exception 'Brain session identity is immutable'; end if;
  for j in 0..9 loop
   rec:=item->'questions'->j; criterion:=old_item->'questions'->j;
   if not (rec ? 'rating') or jsonb_typeof(rec->'response') is distinct from 'string' or length(rec->>'response')>5000 or rec->'rating' not in ('null'::jsonb,'0'::jsonb,'1'::jsonb) or (rec->'rating'<>'null'::jsonb and coalesce(length(btrim(rec->>'response')),0)=0) then raise exception 'Invalid Brain response'; end if;
   if not exists(select 1 from public.lessons where id=rec->>'lessonId') then raise exception 'Unknown Brain source'; end if;
   if criterion is not null and ((rec-'response'-'rating') is distinct from (criterion-'response'-'rating') or (coalesce(criterion->>'response','')<>'' and rec->>'response' is distinct from criterion->>'response') or (criterion->'rating'<>'null'::jsonb and rec->'rating' is distinct from criterion->'rating')) then raise exception 'Saved Brain answers are immutable'; end if;
  end loop;
 end loop;
 return new;
end $$;
create trigger project_learning_workflow before insert or update or delete on public.learners for each row execute function public.project_learning_workflow();
revoke all on function public.project_learning_workflow() from public;
