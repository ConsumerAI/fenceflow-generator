import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

// Inbound SMS webhook for the Fences Texas number +1 682-337-6563
// (Dec 22, 2026). Twilio POSTs form fields (From, To, Body,
// MessageSid) here when a homeowner replies to the confirmation
// text. The X-Twilio-Signature header is validated against
// TWILIO_AUTH_TOKEN before anything is trusted. A reply from the
// number on a pending Send stamps confirmation_reply_at, the reply
// text, and the Twilio message SID onto that lead's
// design_details: that stamp is what makes the Send confirmed and
// billable under the hardened Send definition (Dec 21, 2026).
// Opt-out keywords (STOP and friends) never stamp. Once the
// signature checks out the function always answers 200 with empty
// TwiML, so Twilio never retries or surfaces an error to the
// homeowner. No Twilio credential or message content is logged.
const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN')
const SB_URL = Deno.env.get('SUPABASE_URL')
const SB_SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

// Twilio signs the exact public URL configured on the number, so
// validation uses that canonical URL, not req.url (the edge runtime
// rewrites the request URL on the way in, which would never match
// the signature). TWILIO_WEBHOOK_URL can override it if the webhook
// is ever pointed somewhere else.
const WEBHOOK_URL = Deno.env.get('TWILIO_WEBHOOK_URL') ??
  'https://yybkjsuqcihqzlbnjjtk.supabase.co/functions/v1/twilio-sms-inbound'

const OPT_OUT = new Set(['STOP', 'STOPALL', 'UNSUBSCRIBE', 'CANCEL', 'END', 'QUIT'])

function twiml() {
  return new Response('<?xml version="1.0" encoding="UTF-8"?><Response></Response>', {
    headers: { 'Content-Type': 'text/xml' },
    status: 200,
  })
}

function digitsOf(raw: unknown): string {
  const d = String(raw ?? '').replace(/\D/g, '')
  return d.length === 11 && d.startsWith('1') ? d.slice(1) : d
}

async function signatureOk(url: string, params: URLSearchParams, header: string | null): Promise<boolean> {
  if (!header || !TWILIO_AUTH_TOKEN) return false
  // Twilio signs the full request URL followed by each POST field
  // name and value concatenated in alphabetical order by name.
  let data = url
  const names = [...new Set([...params.keys()])].sort()
  for (const name of names) data += name + (params.get(name) ?? '')
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(TWILIO_AUTH_TOKEN),
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign'],
  )
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data))
  let bin = ''
  for (const b of new Uint8Array(mac)) bin += String.fromCharCode(b)
  return btoa(bin) === header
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
  try {
    if (!TWILIO_AUTH_TOKEN) throw new Error('Twilio auth token not configured')
    if (!SB_URL || !SB_SERVICE) throw new Error('Supabase service credentials not configured')
    if (req.method !== 'POST') return new Response('method not allowed', { status: 405 })

    const raw = await req.text()
    const params = new URLSearchParams(raw)
    const ok = await signatureOk(WEBHOOK_URL, params, req.headers.get('X-Twilio-Signature'))
    if (!ok) {
      console.error('inbound webhook: bad signature')
      return new Response('invalid signature', { status: 403 })
    }

    const from = digitsOf(params.get('From'))
    const bodyText = (params.get('Body') ?? '').trim()
    const messageSid = params.get('MessageSid') ?? ''
    if (!from || OPT_OUT.has(bodyText.toUpperCase())) {
      return twiml()
    }

    // Match the sender to the newest pending Send: an S7 row whose
    // confirmation text went out and whose reply has not landed yet.
    const lookup = await fetch(
      `${SB_URL}/rest/v1/leads?furthest_stage=eq.S7&select=id,phone,design_details` +
      `&order=created_at.desc&limit=100`,
      { headers: sbHeaders() },
    )
    if (!lookup.ok) {
      console.error('inbound webhook: lead lookup failed:', lookup.status)
      return twiml()
    }
    const rows = await lookup.json().catch(() => null)
    if (Array.isArray(rows)) {
      const match = rows.find((r) => {
        const dd = (r.design_details || {}) as Record<string, unknown>
        return digitsOf(r.phone) === from &&
          !!dd.confirmation_sms_sent_at && !dd.confirmation_reply_at
      })
      if (match) {
        const dd = (match.design_details || {}) as Record<string, unknown>
        const stamped = {
          ...dd,
          confirmation_reply_at: new Date().toISOString(),
          confirmation_reply_body: bodyText.slice(0, 160),
          confirmation_reply_sid: messageSid,
        }
        const patch = await fetch(`${SB_URL}/rest/v1/leads?id=eq.${match.id}`, {
          method: 'PATCH',
          headers: sbHeaders({ 'Prefer': 'return=minimal' }),
          body: JSON.stringify({ design_details: stamped }),
        })
        if (!patch.ok) console.error('inbound webhook: stamp failed:', patch.status)
      }
    }

    return twiml()
  } catch (error) {
    console.error('twilio-sms-inbound error:', error)
    return new Response('error', { status: 500 })
  }
})
