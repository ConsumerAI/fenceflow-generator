# Lead lifecycle tracking: how it works and how to update a lead by hand

Date: November 28, 2026
Branch: lifecycle-tracking-build (not merged, not deployed)

## What gets captured automatically

When a visitor submits the lead form, the insert now also records:

1. `source_page`: the path of the page the form was submitted from, for example `/dallas`.
2. `utm_source`, `utm_medium`, `utm_campaign`: read from the URL when the visitor arrived with UTM parameters, for example from a Google Ads click. Empty for plain organic visits.
3. `estimate_shown`: the same ballpark range the calculator showed the visitor and that already lands in the `Estimated Cost Quote` column. It is stored on its own so the estimate can be compared against the real quote later without parsing.

Nothing else about the submission changed. Every existing field behaves exactly as before, and the timeline answer is still always the visitor's own pick.

Two fields get values without anyone typing them:

1. `outcome` starts at `open` for every new lead.
2. `survey_uploaded` starts at `false`. There is no survey upload in the funnel yet, so this stays false until that feature exists.

## The fields a human fills in

These are updated by hand after the lead comes in:

1. `contractor_routed`: who the lead was sent to.
2. `first_contact_at`: when the contractor first reached the homeowner.
3. `quote_amount` and `quote_issued_at`: the real written quote and when it went out.
4. `outcome`: one of `open`, `quoted`, `closed`, `lost`.
5. `lost_reason`: free text when a lead is lost, for example price, timing, went with another company, never responded.
6. `job_value` and `closed_at`: the final job amount and close date when a job sells.

## Where to look at everything

Open the Supabase SQL editor for the fenceflow project and run:

```sql
select * from public.lead_lifecycle order by created_at desc;
```

The view shows one row per lead with the contact fields, the source page and campaign, the estimate shown, the contractor, the minutes between submission and first contact, the quote, the outcome, and the final job value. The view is not readable through the public API. Only the project owner and the service role can read it.

Useful slices once leads exist:

```sql
-- Close rate and revenue by source page
select source_page,
       count(*) as leads,
       count(*) filter (where outcome = 'closed') as closed,
       sum(job_value) as closed_revenue
from public.lead_lifecycle
group by source_page
order by leads desc;

-- Close rate by campaign
select utm_source, utm_campaign,
       count(*) as leads,
       count(*) filter (where outcome = 'closed') as closed
from public.lead_lifecycle
group by utm_source, utm_campaign
order by leads desc;

-- Estimate accuracy: what the site showed vs what was quoted
select name, city, estimated_quote, quote_amount, outcome
from public.lead_lifecycle
where quote_amount is not null
order by created_at desc;
```

## How to update a lead by hand

Find the lead id first:

```sql
select id, created_at, name, city, outcome
from public.leads
order by created_at desc
limit 20;
```

Then update by id. Examples:

```sql
-- Contractor made first contact and a quote went out
update public.leads
set contractor_routed = 'Fence Fanatics',
    first_contact_at = '2026-12-01 09:15:00-06',
    quote_amount = 8400,
    quote_issued_at = '2026-12-02 14:00:00-06',
    outcome = 'quoted'
where id = 'PASTE THE LEAD ID HERE';

-- Job sold
update public.leads
set outcome = 'closed',
    job_value = 8650,
    closed_at = '2026-12-05 10:00:00-06'
where id = 'PASTE THE LEAD ID HERE';

-- Lead lost
update public.leads
set outcome = 'lost',
    lost_reason = 'Went with a neighbor referral'
where id = 'PASTE THE LEAD ID HERE';
```

Times can be entered with the `-06` offset for Central, as in the examples.

## What is not built yet

1. No admin screen. Hand updates in the SQL editor are the intended workflow for the first leads.
2. No automatic routing or first contact logging. `contractor_routed` and `first_contact_at` are recorded by whoever handled the lead, or by Chase when the contractor reports back.
3. No survey upload exists in the funnel, so `survey_uploaded` stays false until that feature is built.
4. Estimate versus quote variance is visible in the view (estimate shown next to quote amount) but there is no automatic percentage calculation yet, because the estimate is stored as a text range.
