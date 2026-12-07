-- Fence Calculator funnel depth tracking for Fences Texas
-- Date: December 4, 2026
-- Status: APPLIED to the fenceflow project on December 4, 2026, ahead of
-- the feature/fence-calculator branch. Kept here as the record of
-- exactly what ran.
--
-- Purpose: the /fence-calculator page (draw your fence, see your
-- estimate) tracks how deep a visitor gets, not just whether a lead
-- form was submitted. The design ladder is:
--   S0 address entered, S1 standard form submitted (other pages),
--   S2 draw started, S3 draw completed, S4 gates and design set,
--   S5 estimate viewed, S6 saved by email, S7 sent to a contractor,
--   PHOTO post-conversion photo step.
-- Stage events are append-only, one row per stage per property
-- session, in public.lead_stage_events. A lead row created by the
-- calculator carries the session id and the furthest stage reached,
-- so the events and the lead join up without the browser ever
-- needing read or update access.
--
-- Safety notes:
-- 1. Every change is additive. No existing column is altered or
--    dropped, and every new column is nullable.
-- 2. Row level security posture is unchanged in kind: the browser
--    (anon role) can only INSERT, on leads (existing policy) and on
--    lead_stage_events (new policy below). No anon select, update,
--    or delete anywhere. Reads stay with postgres and service_role.
-- 3. The lifecycle view gains the two new scalar lead fields at the
--    end of its column list; grants on it are unchanged (select for
--    service_role only, revoked from anon and authenticated when the
--    view was created; create or replace preserves that).

alter table public.leads
  add column if not exists funnel_session_id uuid,
  add column if not exists furthest_stage text,
  add column if not exists design_details jsonb;

create table if not exists public.lead_stage_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  session_id uuid not null,
  lead_id uuid references public.leads(id) on delete set null,
  stage text not null,
  address text,
  source_page text,
  payload jsonb
);

alter table public.lead_stage_events enable row level security;

drop policy if exists "anon insert stage events" on public.lead_stage_events;
create policy "anon insert stage events" on public.lead_stage_events
  for insert to anon with check (true);

create index if not exists lead_stage_events_session_idx
  on public.lead_stage_events (session_id, created_at);
create index if not exists lead_stage_events_stage_idx
  on public.lead_stage_events (stage, created_at);

create or replace view public.lead_lifecycle as
select
  id,
  created_at,
  name,
  phone,
  email,
  city,
  zip_code,
  service_type,
  preferred_timeline,
  linear_feet,
  fence_material,
  "Estimated Cost Quote" as estimated_quote,
  source_page,
  utm_source,
  utm_medium,
  utm_campaign,
  estimate_shown,
  survey_uploaded,
  contractor_routed,
  first_contact_at,
  round(extract(epoch from (first_contact_at - created_at)) / 60) as minutes_to_first_contact,
  quote_amount,
  quote_issued_at,
  outcome,
  lost_reason,
  job_value,
  closed_at,
  funnel_session_id,
  furthest_stage
from public.leads;
