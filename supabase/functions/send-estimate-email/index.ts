import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

// Same values as supabase/functions/_shared/cors.ts, inlined so this
// function bundles standalone.
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-application-name, x-supabase-client',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Max-Age': '86400',
}

// send-estimate-email (Dec 8, 2026, defect D2).
//
// The calculator's Save and Send flows promise the homeowner a copy of
// their estimate by email. Until now nothing sent it. This function is
// the sender: the tool calls it after a lead row lands, with the funnel
// session id and stage (S6 saved, S7 sent). It loads the stored lead
// row with the service role and composes the email from that row, so
// the email always matches the stored frozen estimate exactly: same
// price, same estimate number, same design, same takeoff.
//
// Sending runs through the Gmail API as the business account, From the
// verified send-as alias team@fencestexas.com. That needs three
// project secrets, set once by the account owner after a one-time
// Google OAuth consent for the gmail.send scope:
//   GMAIL_OAUTH_CLIENT_ID, GMAIL_OAUTH_CLIENT_SECRET, GMAIL_REFRESH_TOKEN
// Until those exist the function composes the email, proves it in its
// response (estimate number and price), and answers 503
// email_not_configured. It never fabricates a send.
//
// Exactly-once: public.estimate_email_log is keyed by (session_id,
// stage); a repeat call for the same lead stage answers already_sent.

const SB_URL = Deno.env.get('SUPABASE_URL') || ''
const SB_SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''

function money(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US')
}
function rateNum(r: number): string {
  const v = Math.round(r * 100) / 100
  return '$' + (v % 1 ? v.toFixed(2) : String(v))
}
function esc(s: string): string {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

async function sbGet(path: string): Promise<any> {
  const r = await fetch(SB_URL + '/rest/v1/' + path, {
    headers: { apikey: SB_SERVICE, Authorization: 'Bearer ' + SB_SERVICE },
  })
  if (!r.ok) throw new Error('supabase_read_' + r.status)
  return r.json()
}
async function sbInsert(path: string, body: any): Promise<boolean> {
  const r = await fetch(SB_URL + '/rest/v1/' + path, {
    method: 'POST',
    headers: { apikey: SB_SERVICE, Authorization: 'Bearer ' + SB_SERVICE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(body),
  })
  return r.ok
}

interface TakeoffRow { label: string; qty: number }
function takeoffRows(dd: any): { title: string; rows: TakeoffRow[] }[] {
  const bom = dd && dd.bom
  if (!bom) return []
  const kinds = bom.postKinds || { line: 0, corner: 0, end: 0, gate: 0 }
  const iron = dd.material === 'iron'
  const structure: TakeoffRow[] = []
  const hardware: TakeoffRow[] = []
  if (iron) structure.push({ label: 'Iron panels, 8 ft', qty: bom.panels || 0 })
  structure.push({ label: 'Line posts', qty: kinds.line || 0 })
  structure.push({ label: 'Corner posts', qty: kinds.corner || 0 })
  structure.push({ label: 'End posts', qty: kinds.end || 0 })
  if (bom.gates) structure.push({ label: 'Gate posts', qty: kinds.gate || 0 })
  if (!iron) {
    if (dd.style === 'horizontal') structure.push({ label: 'Boards, 16 ft', qty: bom.boardsTotal || 0 })
    else { structure.push({ label: 'Rails', qty: bom.rails || 0 }); structure.push({ label: 'Pickets', qty: bom.picketsTotal || 0 }) }
  }
  if (iron) hardware.push({ label: 'Panel mounting bracket sets', qty: bom.brackets || 0 })
  else hardware.push({ label: 'Screws (est.)', qty: bom.screws || 0 })
  hardware.push({ label: 'Post caps', qty: bom.caps || 0 })
  if (bom.gates) hardware.push({ label: 'Gate hardware kits, hinges and latch', qty: bom.gateKits || 0 })
  return [
    { title: 'Structure', rows: structure },
    { title: 'Hardware', rows: hardware },
    { title: 'Concrete', rows: [{ label: 'Concrete, 50 lb bags', qty: bom.concrete || 0 }] },
  ]
}

function compose(row: any, stage: string) {
  const dd = row.design_details || {}
  const ft = dd.total_ft || row.linear_feet || 0
  const price = typeof dd.price === 'number' ? dd.price : null
  const point = typeof dd.point_estimate === 'number' ? dd.point_estimate : null
  const gates = dd.gates || 0
  const estNo = dd.estimate_number || ''
  const dateText = new Date(row.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Chicago',
  })
  const gateEach = dd.material === 'iron' ? 400 : 300
  let rateLine = ''
  if (point != null && ft > 0) {
    const rate = (point - gates * gateEach) / ft
    rateLine = ft + ' ft of fence' + (gates ? ' + ' + gates + ' gate' + (gates > 1 ? 's' : '') : '') +
      ' · ' + rateNum(rate) + '/ft · DFW rates'
  }
  const priceText = price != null ? money(price) : (row['Estimated Cost Quote'] || '')
  const segs: { side: string; ft: number }[] = Array.isArray(dd.segments) ? dd.segments : []
  const groups = takeoffRows(dd)
  const crew = dd.bom && typeof dd.bom.crewHours === 'number' ? dd.bom.crewHours : null
  const verifySentence = 'Priced at the rate shown. Your contractor verifies measurements on site before work starts; if the measured footage differs, the total adjusts at that same rate, nothing else changes.'
  const nextStep = stage === 'S7'
    ? 'Your project was sent to one local fence company only: Fence Fanatics, our DFW installation partner. Your contractor calls within one business day to schedule your free measurement.'
    : 'You saved this estimate from the Fences Texas calculator. It is yours to keep, and to take to any fence company you already trust.'

  const subject = 'Your Fences Texas estimate' + (estNo ? ' ' + estNo : '')

  const textLines: string[] = []
  textLines.push('Fences Texas')
  textLines.push('fencestexas.com · team@fencestexas.com')
  textLines.push('Estimate ' + estNo + ' · ' + dateText)
  textLines.push('')
  textLines.push('Your estimate: ' + priceText)
  if (rateLine) textLines.push(rateLine)
  textLines.push(verifySentence)
  textLines.push('')
  textLines.push('Your design')
  if (row.address) textLines.push('Drawn at: ' + row.address)
  if (dd.spec) textLines.push('Design: ' + dd.spec + '.')
  segs.forEach(s => textLines.push('  ' + s.side + ': ' + s.ft + ' ft'))
  textLines.push('  Total: ' + ft + ' ft' + (gates ? ', ' + gates + ' gate' + (gates > 1 ? 's' : '') : ''))
  if (groups.length) {
    textLines.push('')
    textLines.push('Materials takeoff')
    groups.forEach(g => {
      textLines.push(g.title)
      g.rows.forEach(r => textLines.push('  ' + r.label + ': ' + r.qty))
    })
    if (crew != null) textLines.push('  Estimated crew time: ' + crew.toFixed(1) + ' hrs')
    textLines.push('Counts include a waste allowance and are planning estimates from your drawing. Final quantities are confirmed on site before work starts.')
  }
  textLines.push('')
  textLines.push(nextStep)
  textLines.push('')
  textLines.push('Fences Texas · fencestexas.com · team@fencestexas.com')
  const text = textLines.join('\n')

  const segHtml = segs.map(s =>
    '<div style="display:flex;justify-content:space-between"><span><b>' + esc(s.side) + '</b></span><span>' + s.ft + ' ft</span></div>').join('')
  const takeoffHtml = groups.length ? (
    '<div style="margin-top:16px;border-top:1px solid #e3e9ee;padding-top:10px"><div style="font-weight:700;margin-bottom:4px">Materials takeoff</div>' +
    groups.map(g =>
      '<div style="font-weight:700;margin-top:8px">' + esc(g.title) + '</div>' +
      g.rows.map(r => '<div style="display:flex;justify-content:space-between"><span>' + esc(r.label) + '</span><span>' + r.qty + '</span></div>').join('')
    ).join('') +
    (crew != null ? '<div style="display:flex;justify-content:space-between;margin-top:8px"><span>Estimated crew time</span><span>' + crew.toFixed(1) + ' hrs</span></div>' : '') +
    '<div style="font-size:12px;color:#7c8b98;margin-top:6px">Counts include a waste allowance and are planning estimates from your drawing. Final quantities are confirmed on site before work starts.</div></div>'
  ) : ''

  const html = '<div style="font-family:Arial,Helvetica,sans-serif;color:#1c2733;max-width:560px;margin:0 auto">' +
    '<div style="background:#0b1c2c;padding:18px 22px;border-radius:12px 12px 0 0">' +
    '<div style="color:#ffffff;font-size:22px;font-weight:800">Fences Texas</div>' +
    '<div style="color:#cfe3ff;font-size:12.5px;margin-top:2px">fencestexas.com · team@fencestexas.com</div></div>' +
    '<div style="border:1px solid #e3e9ee;border-top:0;border-radius:0 0 12px 12px;padding:20px 22px">' +
    '<div style="font-size:12.5px;color:#4a5a68">Estimate ' + esc(estNo) + ' · ' + esc(dateText) + '</div>' +
    '<div style="font-size:15px;margin-top:10px">Your estimate</div>' +
    '<div style="font-size:30px;font-weight:800;margin-top:2px">' + esc(priceText) + '</div>' +
    (rateLine ? '<div style="font-size:13px;color:#4a5a68;margin-top:2px">' + esc(rateLine) + '</div>' : '') +
    '<div style="font-size:13px;color:#4a5a68;margin-top:8px">' + esc(verifySentence) + '</div>' +
    '<div style="margin-top:16px;border-top:1px solid #e3e9ee;padding-top:10px"><div style="font-weight:700;margin-bottom:4px">Your design</div>' +
    (row.address ? '<div style="font-size:13.5px;color:#4a5a68;margin-bottom:6px">Drawn at: ' + esc(row.address) + '</div>' : '') +
    (dd.spec ? '<div style="font-size:14px;margin-bottom:6px">Design: ' + esc(dd.spec) + '.</div>' : '') +
    segHtml +
    '<div style="display:flex;justify-content:space-between;border-top:1.5px solid #1c2733;margin-top:8px;padding-top:8px;font-weight:800"><span>Total</span><span>' + ft + ' ft' + (gates ? ' · ' + gates + ' gate' + (gates > 1 ? 's' : '') : '') + '</span></div></div>' +
    takeoffHtml +
    '<div style="font-size:13.5px;margin-top:16px">' + esc(nextStep) + '</div>' +
    '<div style="font-size:12px;color:#7c8b98;margin-top:18px;border-top:1px solid #e3e9ee;padding-top:10px">Fences Texas · fencestexas.com · team@fencestexas.com · Estimate ' + esc(estNo) + '</div>' +
    '</div></div>'

  return { subject, text, html, estNo, priceText }
}

function b64url(s: string): string {
  const bytes = new TextEncoder().encode(s)
  let bin = ''
  bytes.forEach(b => { bin += String.fromCharCode(b) })
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  const json = (status: number, body: any) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  try {
    const body = await req.json().catch(() => null)
    const sessionId = body && typeof body.session_id === 'string' ? body.session_id : ''
    const stage = body && typeof body.stage === 'string' ? body.stage : ''
    if (!sessionId || (stage !== 'S6' && stage !== 'S7')) return json(400, { error: 'bad_request' })

    const rows = await sbGet('leads?funnel_session_id=eq.' + encodeURIComponent(sessionId) +
      '&furthest_stage=eq.' + stage + '&order=created_at.desc&limit=1&select=id,created_at,name,email,address,city,zip_code,linear_feet,design_details,"Estimated Cost Quote"')
    if (!Array.isArray(rows) || !rows.length) return json(404, { error: 'lead_not_found' })
    const row = rows[0]
    if (!row.email) return json(422, { error: 'no_recipient' })

    const mail = compose(row, stage)

    const clientId = Deno.env.get('GMAIL_OAUTH_CLIENT_ID') || ''
    const clientSecret = Deno.env.get('GMAIL_OAUTH_CLIENT_SECRET') || ''
    const refreshToken = Deno.env.get('GMAIL_REFRESH_TOKEN') || ''
    if (!clientId || !clientSecret || !refreshToken) {
      // Composition is proven in the response; sending waits on the
      // account owner's one-time OAuth consent (see header comment).
      console.log('estimate email composed but not configured', mail.estNo, mail.priceText)
      return json(503, { error: 'email_not_configured', estimate_number: mail.estNo, price: mail.priceText })
    }

    const prior = await sbGet('estimate_email_log?session_id=eq.' + encodeURIComponent(sessionId) + '&stage=eq.' + stage + '&select=session_id&limit=1')
    if (Array.isArray(prior) && prior.length) return json(200, { status: 'already_sent', estimate_number: mail.estNo })

    const tokRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken, grant_type: 'refresh_token' }),
    })
    const tok = await tokRes.json().catch(() => null)
    if (!tokRes.ok || !tok || !tok.access_token) {
      console.error('gmail token exchange failed', tokRes.status)
      return json(502, { error: 'gmail_token_failed' })
    }

    const mime = [
      'From: Fences Texas <team@fencestexas.com>',
      'To: ' + row.email,
      'Subject: ' + mail.subject,
      'MIME-Version: 1.0',
      'Content-Type: multipart/alternative; boundary="ftx-boundary"',
      '',
      '--ftx-boundary',
      'Content-Type: text/plain; charset="UTF-8"',
      '',
      mail.text,
      '',
      '--ftx-boundary',
      'Content-Type: text/html; charset="UTF-8"',
      '',
      mail.html,
      '',
      '--ftx-boundary--',
    ].join('\r\n')

    const sendRes = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + tok.access_token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw: b64url(mime) }),
    })
    const sent = await sendRes.json().catch(() => null)
    if (!sendRes.ok || !sent || !sent.id) {
      console.error('gmail send failed', sendRes.status)
      return json(502, { error: 'gmail_send_failed' })
    }

    await sbInsert('estimate_email_log', { session_id: sessionId, stage, estimate_number: mail.estNo, message_id: sent.id })
    return json(200, { status: 'sent', estimate_number: mail.estNo, message_id: sent.id })
  } catch (e) {
    console.error('send-estimate-email error', String(e))
    return json(500, { error: 'internal' })
  }
})
