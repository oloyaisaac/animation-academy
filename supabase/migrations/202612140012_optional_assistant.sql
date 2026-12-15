-- Disabled by default. Configure settings as database operator only, never with API secrets.
create table public.assistant_settings (
 owner_id uuid primary key references public.profiles(id), enabled boolean not null default false,
 daily_requests integer not null default 10 check(daily_requests between 0 and 100),
 monthly_requests integer not null default 100 check(monthly_requests between 0 and 2000),
 request_tokens integer not null default 16000 check(request_tokens between 1 and 32000),
 daily_tokens integer not null default 80000 check(daily_tokens between 0 and 1000000),
 monthly_tokens integer not null default 800000 check(monthly_tokens between 0 and 10000000),
 updated_at timestamptz not null default now()
);
create table public.assistant_requests (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references public.profiles(id),
 created_at timestamptz not null default now(), finished_at timestamptz,
 reserved_tokens integer not null check(reserved_tokens>0), provider text not null check(provider in ('gemini','openrouter')),
 model text not null check(length(model) between 1 and 160), fallback boolean not null default false,
 input_tokens integer check(input_tokens>=0), output_tokens integer check(output_tokens>=0),
 error_category text check(error_category in ('transient','invalid','configuration','response'))
);
create index assistant_usage_owner_date on public.assistant_requests(owner_id,created_at);
alter table public.assistant_settings enable row level security;
alter table public.assistant_requests enable row level security;
create policy assistant_settings_read on public.assistant_settings for select to authenticated using(owner_id=auth.uid());
create policy assistant_requests_read on public.assistant_requests for select to authenticated using(owner_id=auth.uid());
revoke all on public.assistant_settings, public.assistant_requests from anon,authenticated;
grant select on public.assistant_settings, public.assistant_requests to authenticated;
create function public.reserve_assistant_request(required_tokens integer, primary_provider text, primary_model text) returns uuid
language plpgsql security definer set search_path=public as $$
declare settings public.assistant_settings; day_count bigint; month_count bigint; day_tokens bigint; month_tokens bigint; result uuid;
begin
 if auth.uid() is null then raise exception 'UNAUTHENTICATED'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,1));
 select * into settings from public.assistant_settings where owner_id=auth.uid();
 if settings is null or not settings.enabled or required_tokens<1 or required_tokens>settings.request_tokens then raise exception 'Assistant disabled or request limit reached'; end if;
 select count(*) filter(where created_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC'), count(*),
 coalesce(sum(reserved_tokens) filter(where created_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC'),0), coalesce(sum(reserved_tokens),0)
 into day_count,month_count,day_tokens,month_tokens from public.assistant_requests where owner_id=auth.uid() and created_at>=date_trunc('month',now() at time zone 'UTC') at time zone 'UTC';
 if day_count>=settings.daily_requests or month_count>=settings.monthly_requests or day_tokens+settings.request_tokens>settings.daily_tokens or month_tokens+settings.request_tokens>settings.monthly_tokens then raise exception 'Assistant quota reached'; end if;
 insert into public.assistant_requests(owner_id,reserved_tokens,provider,model) values(auth.uid(),settings.request_tokens,primary_provider,primary_model) returning id into result;
 return result;
end $$;
create function public.finish_assistant_request(request_id uuid,result_provider text,result_model text,used_fallback boolean,input_tokens integer,output_tokens integer,error_category text) returns void
language plpgsql security definer set search_path=public as $$
begin
 -- Reservations are never refunded or reduced, even on timeout/failure. Accounting is not a billing guarantee.
 update public.assistant_requests set finished_at=now(),provider=result_provider,model=result_model,fallback=used_fallback,
 input_tokens=finish_assistant_request.input_tokens,output_tokens=finish_assistant_request.output_tokens,error_category=finish_assistant_request.error_category
 where id=request_id and owner_id=auth.uid() and finished_at is null;
 if not found then raise exception 'Unknown or finished owner request'; end if;
end $$;
revoke all on function public.reserve_assistant_request(integer,text,text),public.finish_assistant_request(uuid,text,text,boolean,integer,integer,text) from public,anon;
grant execute on function public.reserve_assistant_request(integer,text,text),public.finish_assistant_request(uuid,text,text,boolean,integer,integer,text) to authenticated;
