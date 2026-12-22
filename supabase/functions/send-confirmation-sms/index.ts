import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { corsHeaders } from '../_shared/cors.ts'

// Confirmation text for a completed Send (Dec 22, 2026). The
// calculator calls this right after the S7 lead insert with
// { session_id }. The function looks the lead up with the service
// role key, composes the confirmation text from the stored row (so
// the text always matches the row exactly), sends it through the
// Fences Texas messaging service (the +1 682-337-6563 number is in
// its sender pool), and stamps the Twilio message SID and the send
// time onto the row's design_details. Idempotent: a row that already
// carries confirmation_sms_sid is never texted a second time.
// Reply gate dropped (Chase's ruling, Dec 22, 2026): confirming the
// 6 digit code is the whole proof. This text is a courtesy and
// invites questions only; no reply is required for the Send to
// count, and nothing in the flow keys off a reply.
// Credentials live only in Supabase secrets (TWILIO_ACCOUNT_SID,
// TWILIO_AUTH_TOKEN). The message SID is the only Twilio value ever
// logged or returned.
const TWILIO_ACCOUNT_SID = Deno.env.get('TWILIO_ACCOUNT_SID')
const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN')
const MESSAGING_SERVICE_SID = 'MGadf64e72a628adeecbc8aaf347a43f60'
const SB_URL = Deno.env.get('SUPABASE_URL')
const SB_SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    status,
  })
}

// Same normalization the rest of the Send flow applies: strip to
// digits, drop a leading US country code, then require 10 digits.
function toE164(raw: unknown): string | null {
  const digits = String(raw ?? '').replace(/\D/g, '')
  const ten = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits
  return ten.length === 10 ? `+1${ten}` : null
}

function sbHeaders(extra: Record<string, string> = {}) {
  return {
    'apikey': SB_SERVICE as string,
    'Authorization': `Bearer ${SB_SERVICE}`,
    'Content-Type': 'application/json',
    ...extra,
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN) {
      throw new Error('Twilio secrets not configured')
    }
    if (!SB_URL || !SB_SERVICE) {
      throw new Error('Supabase service credentials not configured')
    }

    const { session_id } = await req.json()
    if (!session_id || typeof session_id !== 'string') {
      return json({ ok: false, error: 'missing-session' }, 400)
    }

    // The Send's row: newest S7 row for this funnel session.
    const lookup = await fetch(
      `${SB_URL}/rest/v1/leads?funnel_session_id=eq.${encodeURIComponent(session_id)}` +
      `&furthest_stage=eq.S7&select=id,phone,design_details&order=created_at.desc&limit=1`,
      { headers: sbHeaders() },
    )
    if (!lookup.ok) {
      console.error('lead lookup failed:', lookup.status)
      return json({ ok: false, error: 'lookup-failed' }, 502)
    }
    const rows = await lookup.json().catch(() => null)
    if (!Array.isArray(rows) || rows.length === 0) {
      return json({ ok: false, error: 'lead-not-found' }, 404)
    }
    const lead = rows[0]
    const dd = (lead.design_details || {}) as Record<string, unknown>

    if (dd.confirmation_sms_sid) {
      return json({ ok: true, already: true, sid: dd.confirmation_sms_sid })
    }

    const to = toE164(lead.phone)
    if (!to) {
      return json({ ok: false, error: 'invalid-phone' }, 422)
    }

    const est = typeof dd.estimate_number === 'string' && dd.estimate_number
      ? dd.estimate_number : 'your estimate'
    const ft = typeof dd.total_ft === 'number' ? dd.total_ft : null
    const spec = typeof dd.spec === 'string' ? dd.spec : ''
    const gates = typeof dd.gates === 'number' ? dd.gates : 0
    const price = typeof dd.price === 'number' ? dd.price : null
    const details = [
      ft ? `${ft} ft of ${spec}` : spec,
      `${gates} gate${gates === 1 ? '' : 's'}`,
      price ? `$${price.toLocaleString('en-US')}` : '',
    ].filter(Boolean).join(', ')
    const body =
      `Fences Texas: your project is sent. Estimate ${est}: ${details}. ` +
      `Our installation partner will call this number within one business day to schedule your measurement. ` +
      `Your estimate and drawing are in your email as well. ` +
      `Questions? Just reply here. Reply STOP to opt out.`

    const auth = btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`)
    const sendRes = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          MessagingServiceSid: MESSAGING_SERVICE_SID,
          To: to,
          Body: body,
        }).toString(),
      },
    )
    const sendBody = await sendRes.json().catch(() => null)
    if (!(sendRes.status >= 200 && sendRes.status < 300) || !sendBody || !sendBody.sid) {
      console.error('Twilio send failed:', sendRes.status, sendBody && sendBody.code)
      return json({ ok: false, error: 'sms-failed' }, 502)
    }

    const sentAt = new Date().toISOString()
    const stamped = {
      ...dd,
      confirmation_sms_sid: sendBody.sid,
      confirmation_sms_sent_at: sentAt,
      confirmation_sms_status: sendBody.status || 'sent',
    }
    const patch = await fetch(`${SB_URL}/rest/v1/leads?id=eq.${lead.id}`, {
      method: 'PATCH',
      headers: sbHeaders({ 'Prefer': 'return=minimal' }),
      body: JSON.stringify({ design_details: stamped }),
    })
    if (!patch.ok) {
      // The text is sent; only the stamp failed. Report the SID so
      // the send is never repeated blindly.
      console.error('stamp failed:', patch.status, 'message sid:', sendBody.sid)
      return json({ ok: true, sid: sendBody.sid, stamped: false })
    }

    return json({ ok: true, sid: sendBody.sid, stamped: true })
  } catch (error) {
    console.error('send-confirmation-sms error:', error)
    return json({ ok: false, error: 'send-confirmation-failed' }, 500)
  }
})
