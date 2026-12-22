import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { corsHeaders } from '../_shared/cors.ts'

// Twilio Verify phone check for the Send confirmation step (Dec 22,
// 2026). One function, two actions:
//   { action: "start", phone }         -> creates a Verify verification
//                                         (SMS channel) and texts the code
//   { action: "check", phone, code }   -> creates a VerificationCheck and
//                                         answers approved true or false
// Credentials live only in Supabase secrets (TWILIO_ACCOUNT_SID,
// TWILIO_AUTH_TOKEN, TWILIO_VERIFY_SERVICE_SID). Nothing Twilio-related
// ships to the browser beyond this function's own JSON answers, and the
// code itself is never logged here.
const TWILIO_ACCOUNT_SID = Deno.env.get('TWILIO_ACCOUNT_SID')
const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN')
const TWILIO_VERIFY_SERVICE_SID = Deno.env.get('TWILIO_VERIFY_SERVICE_SID')

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    status,
  })
}

// Same normalization the client applies: strip to digits, drop a
// leading US country code, then require exactly 10 digits.
function toE164(raw: unknown): string | null {
  const digits = String(raw ?? '').replace(/\D/g, '')
  const ten = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits
  return ten.length === 10 ? `+1${ten}` : null
}

async function twilio(path: string, form: Record<string, string>) {
  const auth = btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`)
  const res = await fetch(
    `https://verify.twilio.com/v2/Services/${TWILIO_VERIFY_SERVICE_SID}/${path}`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(form).toString(),
    },
  )
  const body = await res.json().catch(() => null)
  return { status: res.status, body }
}

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_VERIFY_SERVICE_SID) {
      throw new Error('Twilio Verify secrets not configured')
    }

    const { action, phone, code } = await req.json()
    const to = toE164(phone)
    if (!to) {
      return json({ ok: false, approved: false, error: 'invalid-phone' }, 400)
    }

    if (action === 'start') {
      const r = await twilio('Verifications', { To: to, Channel: 'sms' })
      if (r.status >= 200 && r.status < 300 && r.body) {
        return json({ ok: true, status: r.body.status, to })
      }
      console.error('Twilio start failed:', r.status, r.body && r.body.code)
      return json({ ok: false, error: 'start-failed' }, 502)
    }

    if (action === 'check') {
      const clean = String(code ?? '').replace(/\D/g, '')
      if (clean.length < 4) {
        return json({ ok: false, approved: false, error: 'invalid-code' }, 400)
      }
      const r = await twilio('VerificationCheck', { To: to, Code: clean })
      if (r.status >= 200 && r.status < 300 && r.body) {
        return json({ ok: true, approved: r.body.status === 'approved', status: r.body.status, to })
      }
      // An expired verification, one that hit its attempt limit, or one
      // that never existed comes back as a Twilio error (404, 400, or
      // 429). For the homeowner all of those mean the same thing: this
      // code did not check out. That is an answer, not a server error.
      return json({ ok: true, approved: false, status: 'not-approved', to })
    }

    return json({ ok: false, approved: false, error: 'unknown-action' }, 400)
  } catch (error) {
    console.error('verify-phone error:', error)
    return json({ ok: false, approved: false, error: 'verify-phone-failed' }, 500)
  }
})
