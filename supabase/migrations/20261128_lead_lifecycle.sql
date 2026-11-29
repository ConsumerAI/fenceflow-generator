-- Lead lifecycle tracking for Fences Texas
-- Date: November 28, 2026
-- Status: APPLIED to the fenceflow project on November 28, 2026, ahead of
-- this branch. Kept here as the record of exactly what ran.
--
-- Safety notes:
-- 1. Every change is additive. No existing column is altered or dropped.
-- 2. Every new column is nullable. Two carry defaults that only apply when
--    an insert omits them: outcome defaults to 'open' and survey_uploaded
--    defaults to false.
-- 3. Row level security is untouched. The only policy on public.leads is
--    still "anon insert leads" (INSERT for the anon role), exactly as the
--    live form needs it.
-- 4. The tracking view is readable only by postgres and service_role.
--    Grants for anon and authenticated were explicitly revoked, so lead
--    contact details cannot be read through the public API.

alter table public.leads
  add column if not exists source_page text,
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists estimate_shown text,
  add column if not exists survey_uploaded boolean default false,
  add column if not exists contractor_routed text,
  add column if not exists first_contact_at timestamptz,
  add column if not exists quote_amount numeric,
  add column if not exists quote_issued_at timestamptz,
  add column if not exists outcome text default 'open',
  add column if not exists lost_reason text,
  add column if not exists job_value numeric,
  add column if not exists closed_at timestamptz;

alter table public.leads drop constraint if exists leads_outcome_check;
alter table public.leads add constraint leads_outcome_check
  check (outcome is null or outcome in ('open', 'quoted', 'closed', 'lost'));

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
  closed_at
from public.leads;

revoke all on public.lead_lifecycle from anon, authenticated;
grant select on public.lead_lifecycle to service_role;
