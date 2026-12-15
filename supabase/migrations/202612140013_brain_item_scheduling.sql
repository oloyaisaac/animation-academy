-- Additive validation only: preserve all existing sessions/scores; no progress rewrite.
-- Item metadata is immutable under migration011's existing session guard.
create function public.guard_brain_item_scheduling() returns trigger
language plpgsql security invoker set search_path=public as $$
declare incoming jsonb; prior jsonb:='[]'; preferences jsonb; session_doc jsonb; question_doc jsonb;
 entry jsonb; previous jsonb; expected jsonb; states jsonb:='{}'; seen jsonb:='{}'; ids jsonb:='{}'; questions jsonb:='{}';
 n integer; stamp timestamptz; due_stamp timestamptz; streak integer; failures integer; attempts integer; next_level integer; minutes integer; k text;
begin
 if tg_op='UPDATE' then prior:=coalesce(old.progress->'brain'->'repetitions','[]'); end if;
 incoming:=coalesce(new.progress->'brain'->'repetitions','[]');
 if jsonb_typeof(incoming) is distinct from 'array' or jsonb_array_length(incoming)>5000 or jsonb_array_length(incoming)<jsonb_array_length(prior) then raise exception 'Invalid Brain repetition history'; end if;
 if new.progress->'brain' ? 'preferences' then
  preferences:=new.progress->'brain'->'preferences';
  if jsonb_typeof(preferences) is distinct from 'object' or coalesce(preferences->>'ageBand','') not in ('child','teen','adult') or jsonb_typeof(preferences->'difficulty') is distinct from 'number' then raise exception 'Invalid Brain preferences'; end if;
  if (preferences->>'difficulty')::numeric not between 1 and 5 or (preferences->>'difficulty')::numeric<>trunc((preferences->>'difficulty')::numeric) then raise exception 'Invalid Brain difficulty'; end if;
 end if;
 for session_doc in select value from jsonb_array_elements(coalesce(new.progress->'brain'->'sessions','[]')) loop
  for question_doc in select value from jsonb_array_elements(session_doc->'questions') loop
   if questions ? (question_doc->>'id') then raise exception 'Duplicate Brain question ID'; end if;
   questions:=questions || jsonb_build_object(question_doc->>'id',jsonb_build_object('session',session_doc-'questions','question',question_doc));
   if question_doc ?| array['itemKey','ageBand','difficulty','selectionReason'] then
    if jsonb_typeof(question_doc->'itemKey') is distinct from 'string' or length(question_doc->>'itemKey') not between 1 and 500 or coalesce(question_doc->>'ageBand','') not in ('child','teen','adult') or jsonb_typeof(question_doc->'difficulty') is distinct from 'number' or coalesce(question_doc->>'selectionReason','') not in ('due-retry','due-review','new','early-practice') then raise exception 'Invalid Brain item metadata'; end if;
    if (question_doc->>'difficulty')::numeric not between 1 and 5 or (question_doc->>'difficulty')::numeric<>trunc((question_doc->>'difficulty')::numeric) then raise exception 'Invalid Brain item difficulty'; end if;
   end if;
  end loop;
 end loop;
 for n in 0..jsonb_array_length(incoming)-1 loop
  entry:=incoming->n;
  if n<jsonb_array_length(prior) and entry is distinct from prior->n then raise exception 'Brain repetition history is append-only'; end if;
  if jsonb_typeof(entry) is distinct from 'object' or coalesce(length(entry->>'id'),0)=0 or ids ? (entry->>'id') or seen ? (entry->>'questionId') then raise exception 'Invalid or duplicate Brain repetition'; end if;
  question_doc:=questions->(entry->>'questionId')->'question'; session_doc:=questions->(entry->>'questionId')->'session';
  if question_doc is null or not (question_doc ? 'itemKey') or entry->>'sessionId' is distinct from session_doc->>'id' or entry->'rating' is distinct from question_doc->'rating' or entry->'rating' not in ('0'::jsonb,'1'::jsonb) or jsonb_typeof(entry->'ratedAt') is distinct from 'string' then raise exception 'Invalid Brain repetition provenance'; end if;
  stamp:=(entry->>'ratedAt')::timestamptz;
  if not isfinite(stamp) or stamp<(session_doc->>'created')::timestamptz then raise exception 'Invalid Brain review time'; end if;
  previous:=states->(question_doc->>'itemKey');
  if previous is not null and stamp<(previous->>'ratedAt')::timestamptz then raise exception 'Brain review order cannot move backwards'; end if;
  attempts:=coalesce((previous->>'attempts')::integer,0)+1;
  failures:=coalesce((previous->>'failures')::integer,0);
  streak:=coalesce((previous->>'streak')::integer,0);
  next_level:=coalesce((previous->>'nextDifficulty')::integer,(question_doc->>'difficulty')::integer);
  minutes:=coalesce((previous->>'intervalMinutes')::integer,0); due_stamp:=coalesce((previous->>'dueAt')::timestamptz,stamp);
  if entry->>'rating'='0' then
   failures:=failures+1; streak:=0; next_level:=greatest(1,(question_doc->>'difficulty')::integer-1);
   minutes:=case question_doc->>'ageBand' when 'child' then 10 when 'teen' then 20 else 30 end;
   due_stamp:=stamp+make_interval(mins=>minutes);
  elsif previous is null or (previous->>'sessionId'<>entry->>'sessionId' and stamp>=(previous->>'dueAt')::timestamptz) then
   streak:=streak+1; next_level:=least(5,(question_doc->>'difficulty')::integer+case when streak%2=0 then 1 else 0 end);
   minutes:=((array[1440,4320,10080,20160,43200])[least(streak,5)] * case question_doc->>'ageBand' when 'child' then 0.5 when 'teen' then 0.75 else 1 end)::integer;
   due_stamp:=stamp+make_interval(mins=>minutes);
  end if;
  expected:=jsonb_build_object('id',entry->>'id','sessionId',session_doc->>'id','questionId',question_doc->>'id','itemKey',question_doc->>'itemKey','rating',question_doc->'rating','ratedAt',entry->>'ratedAt','ageBand',question_doc->>'ageBand','difficulty',question_doc->'difficulty','attempts',attempts,'failures',failures,'streak',streak,'nextDifficulty',next_level,'intervalMinutes',minutes,'dueAt',entry->>'dueAt');
  if expected is distinct from entry or jsonb_typeof(entry->'dueAt') is distinct from 'string' or (entry->>'dueAt')::timestamptz is distinct from due_stamp then raise exception 'Brain schedule must match saved recall history'; end if;
  states:=states || jsonb_build_object(question_doc->>'itemKey',entry); seen:=seen || jsonb_build_object(entry->>'questionId',true); ids:=ids || jsonb_build_object(entry->>'id',true);
 end loop;
 for question_doc in select value->'question' from jsonb_each(questions) loop
  if question_doc ? 'itemKey' and question_doc->'rating'<>'null'::jsonb and not (seen ? (question_doc->>'id')) then raise exception 'Scheduled Brain rating requires repetition receipt'; end if;
 end loop;
 return new;
end $$;
create trigger guard_brain_item_scheduling before insert or update on public.learners for each row execute function public.guard_brain_item_scheduling();
