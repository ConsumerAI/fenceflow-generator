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

function jpegSize(bytes: Uint8Array): { w: number; h: number } | null {
  // Minimal JPEG SOF scan: enough to size the canvas-produced snapshot
  // for the PDF image XObject.
  if (bytes.length < 4 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) return null
  let i = 2
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xFF) { i++; continue }
    const marker = bytes[i + 1]
    if (marker === 0xC0 || marker === 0xC1 || marker === 0xC2) {
      const h = (bytes[i + 5] << 8) | bytes[i + 6]
      const w = (bytes[i + 7] << 8) | bytes[i + 8]
      return w > 0 && h > 0 ? { w, h } : null
    }
    if (marker === 0xD9 || marker === 0xDA) break
    if (marker === 0x01 || (marker >= 0xD0 && marker <= 0xD8)) { i += 2; continue }
    const len = (bytes[i + 2] << 8) | bytes[i + 3]
    if (len < 2) break
    i += 2 + len
  }
  return null
}

function compose(row: any, stage: string, snap: { bytes: Uint8Array; w: number; h: number } | null) {
  const dd = row.design_details || {}
  const ft = dd.total_ft || row.linear_feet || 0
  const price = typeof dd.price === 'number' ? dd.price : null
  const gates = dd.gates || 0
  const estNo = dd.estimate_number || ''
  const dateText = new Date(row.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Chicago',
  })
  // All-in gate prices (Dec 9, 2026): wood $308, iron $410. Used only
  // by the fallback path below; stored lines carry their own amounts.
  const gateEach = dd.material === 'iron' ? 410 : 308
  let rateLine = ''
  const priceText = price != null ? money(price) : (row['Estimated Cost Quote'] || '')
  const segs: { side: string; ft: number }[] = Array.isArray(dd.segments) ? dd.segments : []
  const groups = takeoffRows(dd)
  const crew = dd.bom && typeof dd.bom.crewHours === 'number' ? dd.bom.crewHours : null
  const verifySentence = 'Priced at the rate shown. Your contractor verifies measurements on site before work starts; if the measured footage differs, the total adjusts at that same rate, nothing else changes.'
  // Stage branch (v3, Dec 9, 2026): the stage argument is the stage the
  // function was invoked with, and the lead lookup in serve() requires the
  // stored lead row's furthest_stage to equal it, so this keys off the
  // stored row's actual conversion type. S7 = Send (phone given, project
  // sent to one company). S6 = Save (email only): NOTHING was sent to any
  // contractor and nobody will call, and the wording must say so.
  const nextStep = stage === 'S7'
    ? 'Your project was sent to one local fence company only. Your contractor calls within one business day to schedule your free measurement.'
    : 'Your estimate is yours to keep. Take it to a fence company you already trust, or we can send it to our installation partner, who has installed thousands of fences in DFW. The choice is entirely up to you. Nothing has been sent yet. No one will call you about it unless you want us to send it to our partner.'

  // Itemized priced lines (Dec 9, 2026, all-in rates). PRIMARY PATH:
  // the calculator freezes the exact line composition into
  // design_details.lines when the estimate is presented (sides with
  // ft, rate, amount; gates with count, each, amount; total), and
  // this function renders those lines verbatim. No recomputation, no
  // rate recovery. The published rate is the all-in rate and the
  // total is the sum of the lines, so verbatim lines always sum to
  // the stored total; if they ever do not, that is logged and the
  // fallback below runs instead of showing math that does not sum.
  let lines: { label: string; detail: string; amount: number }[] | null = null
  let rateShown: number | null = null
  const storedLines = dd.lines && Array.isArray(dd.lines.sides) && dd.lines.sides.length ? dd.lines : null
  if (storedLines && price != null) {
    const built: { label: string; detail: string; amount: number }[] = []
    let ok = true
    storedLines.sides.forEach((x: any) => {
      if (typeof x.amount !== 'number' || typeof x.ft !== 'number' || typeof x.rate !== 'number') { ok = false; return }
      built.push({ label: x.label || 'Side', detail: x.ft + ' ft fence \u00B7 ' + rateNum(x.rate) + '/ft', amount: x.amount })
      if (rateShown == null) rateShown = x.rate
    })
    if (storedLines.gates && storedLines.gates.count) {
      const g = storedLines.gates
      if (typeof g.amount !== 'number' || typeof g.each !== 'number') ok = false
      else built.push({ label: 'Gate' + (g.count > 1 ? 's' : ''), detail: g.count + ' gate' + (g.count > 1 ? 's' : '') + ' \u00D7 ' + money(g.each), amount: g.amount })
    }
    const sum = built.reduce((a, l) => a + l.amount, 0)
    if (ok && built.length && sum === price) lines = built
    else console.error('estimate stored lines do not sum to total', estNo, 'sum', sum, 'price', price)
  }
  if (!lines && price != null && ft > 0) {
    // FALLBACK for a lead with no usable stored lines: rebuild the
    // lines from the stored total and segments at the all-in gate
    // prices, and log that the fallback ran. The rate is implied by
    // the stored total: rate = (price - gates * gate_each) / total_ft.
    console.log('estimate stored lines missing or unusable, recovering composition', estNo)
    const rate = (price - gates * gateEach) / ft
    rateShown = rate
    const gateAmt = gates ? gates * gateEach : 0
    const gateLine = { label: 'Gate' + (gates > 1 ? 's' : ''), detail: gates + ' gate' + (gates > 1 ? 's' : '') + ' \u00D7 ' + money(gateEach), amount: gateAmt }
    // Complete sides only (standing rule): the breakdown lists EVERY
    // side the homeowner drew, each priced, or it lists no sides at
    // all. A sides array counts as complete when every entry has
    // positive footage and the side footages sum to the stored total
    // footage (within half a foot of drawing rounding).
    const segsFt = segs.reduce((a, x) => a + (typeof x.ft === 'number' ? x.ft : NaN), 0)
    const segsComplete = segs.length > 0 && segs.every(x => typeof x.ft === 'number' && x.ft > 0) && Math.abs(segsFt - ft) <= 0.5
    let built: { label: string; detail: string; amount: number }[] | null = null
    if (segsComplete) {
      const cand: { label: string; detail: string; amount: number }[] = []
      segs.forEach(x => {
        cand.push({ label: x.side, detail: x.ft + ' ft fence \u00B7 ' + rateNum(rate) + '/ft', amount: Math.round(x.ft * rate) })
      })
      if (gates) cand.push(gateLine)
      if (cand.reduce((a, l) => a + l.amount, 0) === price) built = cand
      else console.log('estimate recovered sides do not sum, using summed line', estNo)
    }
    if (!built) {
      // ONE summed line, priced as the total minus the gate lines,
      // plus the gate line. Never a partial side list.
      const fenceAmt = price - gateAmt
      if (fenceAmt > 0) {
        built = [{ label: 'Fence', detail: ft + ' ft at ' + rateNum(rate) + '/ft', amount: fenceAmt }]
        if (gates) built.push(gateLine)
      } else console.error('estimate summed line does not reconcile', estNo, fenceAmt, price)
    }
    if (built && built.reduce((a, l) => a + l.amount, 0) === price) lines = built
  }
  if (rateShown != null && ft > 0) {
    rateLine = ft + ' ft of fence' + (gates ? ' + ' + gates + ' gate' + (gates > 1 ? 's' : '') : '') +
      ' · ' + rateNum(rateShown) + '/ft · DFW rates'
  }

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
  if (snap) textLines.push('Your drawing is pictured in the attached PDF.')
  if (lines) {
    textLines.push('')
    textLines.push('Itemized estimate')
    lines.forEach(l => textLines.push('  ' + l.label + ' (' + l.detail + '): ' + money(l.amount)))
    textLines.push('  Total: ' + priceText)
  } else {
    textLines.push('  Fence: ' + ft + ' ft' + (gates ? ', ' + gates + ' gate' + (gates > 1 ? 's' : '') : ''))
    textLines.push('  Total: ' + priceText)
  }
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
  textLines.push('Your full estimate is attached as a PDF to this email.')
  textLines.push('')
  textLines.push('Fences Texas · fencestexas.com · team@fencestexas.com')
  const text = textLines.join('\n')

  const segHtml = lines
    ? '<div style="font-weight:700;margin:10px 0 4px">Itemized estimate</div>' +
      lines.map(l =>
        '<div style="display:flex;justify-content:space-between"><span><b>' + esc(l.label) + '</b>&nbsp; ' + esc(l.detail) + '</span><span>' + money(l.amount) + '</span></div>').join('')
    : '<div style="display:flex;justify-content:space-between"><span><b>Fence</b></span><span>' + ft + ' ft</span></div>'
  const totalHtml = lines
    ? '<div style="display:flex;justify-content:space-between;border-top:1.5px solid #1c2733;margin-top:8px;padding-top:8px;font-weight:800"><span>Total</span><span>' + esc(priceText) + '</span></div>'
    : '<div style="display:flex;justify-content:space-between;border-top:1.5px solid #1c2733;margin-top:8px;padding-top:8px;font-weight:800"><span>Total</span><span>' + ft + ' ft' + (gates ? ' · ' + gates + ' gate' + (gates > 1 ? 's' : '') : '') + '</span></div>'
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
    (snap ? '<div style="margin:6px 0 2px"><img src="cid:snapshot@fencestexas.com" alt="Your drawing" style="display:block;width:100%;max-width:516px;border:1px solid #e3e9ee;border-radius:8px"></div>' +
      '<div style="font-size:12px;color:#7c8b98;margin-bottom:6px">Your drawing</div>' : '') +
    segHtml +
    totalHtml + '</div>' +
    '<div style="font-size:13.5px;margin-top:16px">' + esc(nextStep) + '</div>' +
    '<div style="font-size:13.5px;margin-top:10px">Your full estimate is attached as a PDF to this email.</div>' +
    '<div style="font-size:12px;color:#7c8b98;margin-top:18px;border-top:1px solid #e3e9ee;padding-top:10px">Fences Texas · fencestexas.com · team@fencestexas.com · Estimate ' + esc(estNo) + '</div>' +
    '</div></div>'

  const pdfData = {
    estNo, dateText, priceText, rateLine, verifySentence, nextStep,
    address: row.address || '', spec: dd.spec || '', ft, gates, lines,
    groups, crew,
  }
  return { subject, text, html, estNo, priceText, pdfData }
}

// ---------------------------------------------------------------------
// Hand-rolled PDF generation (v2, Dec 9, 2026). No dependencies: the
// estimate document is built as a plain PDF 1.4 file with the built-in
// Helvetica family, so it can never fail on an import. Site palette:
// navy #0b1c2c header band, accent #d17547 (site --accent), primary
// brown #7a4a35 (site --primary), body text #1c2733 on white.
// Every page carries the header band and a footer with the estimate
// number, page number, and the verbatim verification sentence.
// ---------------------------------------------------------------------

const PDF_W = 612, PDF_H = 792, PDF_M = 54
const PDF_TOP = 690 // first baseline below the header band
const PDF_BOTTOM = 96 // flow stops here; footer lives below

function pdfClean(s: string): string {
  return String(s == null ? '' : s)
    .replace(/·/g, '-').replace(/×/g, 'x').replace(/★/g, '')
    .replace(/[^\x20-\x7E]/g, '')
}
function pdfEsc(s: string): string {
  return pdfClean(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}
function pdfWrap(s: string, size: number, maxW: number): string[] {
  const maxChars = Math.max(8, Math.floor(maxW / (size * 0.47)))
  const words = pdfClean(s).split(/\s+/).filter(Boolean)
  const out: string[] = []
  let cur = ''
  for (const w of words) {
    if (!cur) cur = w
    else if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w
    else { out.push(cur); cur = w }
  }
  if (cur) out.push(cur)
  return out.length ? out : ['']
}

// Real Fences Texas logo (v3, Dec 9, 2026): the site brand icon,
// public/texas-og-image.png in the fenceflow-generator repo (the same
// picket mark served as the site og image, apple touch icon, and
// favicon), rasterized at 128x128. Stored as zlib-compressed raw pixel
// rows (no per-row filter bytes, the FlateDecode default), base64 encoded, so
// the bytes drop straight into FlateDecode image XObject streams.
// RGB stream and alpha stream (for the SMask) are stored separately.
const LOGO_W = 128, LOGO_H = 128
const LOGO_RGB_B64 = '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'
const LOGO_ALPHA_B64 = 'eNrtml1sVEUUx8/M3G13l4UiaqiRiD6oQWIMCsoDEUIa0VjDgwZNjPrggzESY/0gMRqMkUhMjA/GByNIQFBRq0aNPmhLW7dEVBArEpW1H9FIwVI+uhBo9945zsy9+3V3zvaBaE0652Efev7z/50zd9qZnV6AUjBoar8UONDhwYuPqA86BGxrUR9kMJZuv4JCeLAdPxWC1XFvxfwNdfw9eAJ/m1unBQGb8MuEHeHBsziOr9D9cVhwUuIA7a/rm8BdCbIFD55UiNetCA9Woy99fJAqgLGmAxj42OER/hyuHpVBAV+jHATcFviygGstAgHXnJQSZXB2mX2CmYAP0Ucs4Kt2f8Zm9YWCh+0CDleNYIDSL6ysQajmDurBKv/HPOsEe/C8skbt/5DNX9X3gRFIf2KFrQXGMz9EiCPxNagGf2xyqD6zjZYJ9uAuLEg0/uPLLf4ePBfWp/yH51taELAzEvj4XZqz6sEbopzub3NtfwKuywcSI//Dl9X4e3CnWj4Y+e9JcVYjeKYCsaOqAwH3lHI62xYvgLM5vyoulvyTMX8B144V69MOb8VnSJjlXRY8XYEQsChfHqwmWN5aPZwJ9nn0eKLhW2MCdsEv5fq0YF11CwIW6uVdRuDqkgNnFx6qHIyBHL2yaoI9eKlifoz/U5X+avl8Vlmf9m+trLC0vEsCeWJhJGCCf1GV0xO8P8NYBf6+mEBN0e0V/h5srK5PtXB8QbkFs7xjAjw4m/Fw8MuxnO5vJ5R+CQTceKbi8dT6e3BvrD7dwoHZpRY8eKEG4eMnBsHhgZrBuoD1RXsOzf1Vjyca/lMTsEiw+HS8Pi34CFhRcLcVsVFlOCw7UztYP8A1YQGMzfjKMlr9qL3R/BJwNi9XW5/23xBOMIclY1LaHO4HUf6rEE/uCdsT0GJz109wsVkCHrSpXac2ZHDqImMhYItV4Ms+nXxH+lZ+b/Hpr7LMjwEsLfKlrQOJI80R/02rIMC9ho92/u4i/xa08/GmUv92/rG5RT7a+fsc3/Ed3/Ed3/Ed3/Ed/7/me4zkMxMeW0Xxl6okYwn2OMVvZtw4kHz9BWEH1j3/Aqyk+NdHgkcJ/sicSLAJyfNvd+dRq73EU10mujv7kIh9nd1a0JEjCpzYvcs4dAwTiHxXF05x+D4xueorWBQBNTaYTFB0qINAFy5cTNsIAkmnwiAFcjJBMLlgqvsfGjxNZM4NhTF4lBo7PBgKjlPd/Rk55AnB+NBQJvkesf9+k0zpyCRbqf335mTGCNYR++/o/GTaCLYS++/+VIrB2/X3fwYtFH+JOd5weIw6f1wcOWz+d88/bedx/nHnX8d3fMd3fMd3fMd3fMd3fMd3fMd3fMd3/P///7/O5/5nSu+/9gLMbHyfuv9LpXXMbLyD4i9vzCjBrAby/u/y1Azt0LCNuv9Lpwdy1OXk2X4TA7nD1P3nXzkjOHSMyPtDv4eCMaKDc/397v7bhQsX0zWm+///e3v+pt7/yJro7fmZGvtjT68WdA8Q20vh269DhyPU+x/ZLMB2Yv/NFt9/WUHtv4siwVrq/ZemSPAGsf9+D5Dg71LnH24iwenzj0py3sDJ938u4cI4bKHOP5y786/jO77jO77jO77jTzf+Pwy1DQY='
function b64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

interface PdfLine { text: string; size: number; bold: boolean; color: [number, number, number]; gap: number; right?: string; rule?: boolean; img?: { w: number; h: number; x: number } }
function jpegImageObj(snap: { bytes: Uint8Array; w: number; h: number }): Uint8Array {
  const enc = new TextEncoder()
  const dict = '/Type /XObject /Subtype /Image /Width ' + snap.w + ' /Height ' + snap.h +
    ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode'
  const hdr = enc.encode('<< ' + dict + ' /Length ' + snap.bytes.length + ' >>\nstream\n')
  const tail = enc.encode('\nendstream')
  const full = new Uint8Array(hdr.length + snap.bytes.length + tail.length)
  full.set(hdr, 0); full.set(snap.bytes, hdr.length); full.set(tail, hdr.length + snap.bytes.length)
  return full
}
function buildEstimatePdf(d: any, snap: { bytes: Uint8Array; w: number; h: number } | null): Uint8Array {
  const NAVY: [number, number, number] = [0.043, 0.110, 0.173]
  const ACCENT: [number, number, number] = [0.820, 0.459, 0.278]
  const BROWN: [number, number, number] = [0.478, 0.290, 0.208]
  const DARK: [number, number, number] = [0.110, 0.153, 0.200]
  const MUTED: [number, number, number] = [0.290, 0.353, 0.408]
  const LIGHT: [number, number, number] = [0.620, 0.678, 0.722]

  const items: PdfLine[] = []
  const push = (text: string, size: number, bold: boolean, color: [number, number, number], gap: number, right?: string, rule?: boolean) =>
    items.push({ text, size, bold, color, gap, right, rule })

  push('Estimate ' + d.estNo + ' - ' + d.dateText, 11, false, MUTED, 0)
  push('Your estimate', 13, false, DARK, 10)
  push(d.priceText, 30, true, DARK, 2)
  if (d.rateLine) push(d.rateLine, 11, false, MUTED, 4)
  pdfWrap(d.verifySentence, 10, PDF_W - 2 * PDF_M).forEach(l => push(l, 10, false, MUTED, 3))
  push('Your design', 14, true, BROWN, 16)
  if (d.address) pdfWrap('Drawn at: ' + d.address, 11, PDF_W - 2 * PDF_M).forEach(l => push(l, 11, false, MUTED, 3))
  if (d.spec) push('Design: ' + d.spec + '.', 11.5, false, DARK, 3)
  if (snap) {
    // Drawn-fence snapshot (Dec 9, 2026): the homeowner's own drawing
    // on the satellite view, in the Your design section. Scaled to the
    // content width, capped at 300 pt tall so it stays on page 1.
    const maxW = PDF_W - 2 * PDF_M, maxH = 300
    let dw = maxW, dh = maxW * snap.h / snap.w
    if (dh > maxH) { dh = maxH; dw = maxH * snap.w / snap.h }
    items.push({ text: '', size: 0, bold: false, color: DARK, gap: 8,
      img: { w: Math.round(dw), h: Math.round(dh), x: Math.round(PDF_M + (maxW - dw) / 2) } })
    push('Your drawing', 9.5, false, MUTED, 4)
  }
  push('Itemized estimate', 14, true, BROWN, 16)
  if (d.lines) {
    d.lines.forEach((l: any) => push(l.label + ' - ' + l.detail, 11.5, false, DARK, 5, money(l.amount)))
  } else {
    push(d.ft + ' ft of fence' + (d.gates ? ' + ' + d.gates + ' gate' + (d.gates > 1 ? 's' : '') : ''), 11.5, false, DARK, 5, d.priceText)
  }
  push('Total', 13, true, DARK, 8, d.priceText, true)
  if (d.groups && d.groups.length) {
    push('Materials takeoff', 14, true, BROWN, 18)
    d.groups.forEach((g: any) => {
      push(g.title, 12, true, DARK, 8)
      g.rows.forEach((r: any) => push(r.label, 11, false, DARK, 4, String(r.qty)))
    })
    if (d.crew != null) push('Estimated crew time', 11, false, DARK, 6, d.crew.toFixed(1) + ' hrs')
    pdfWrap('Counts include a waste allowance and are planning estimates from your drawing. Final quantities are confirmed on site before work starts.', 9, PDF_W - 2 * PDF_M)
      .forEach(l => push(l, 9, false, LIGHT, 6))
  }
  push('Next steps', 14, true, BROWN, 18)
  pdfWrap(d.nextStep, 11, PDF_W - 2 * PDF_M).forEach(l => push(l, 11, false, DARK, 3))
  pdfWrap('Questions? Reply to this email or write to team@fencestexas.com.', 11, PDF_W - 2 * PDF_M).forEach(l => push(l, 11, false, DARK, 8))

  // Paginate.
  const pages: PdfLine[][] = []
  let cur: PdfLine[] = []
  let y = PDF_TOP
  for (const it of items) {
    const h = it.img ? it.gap + it.img.h : it.gap + it.size * 1.45
    if (y - h < PDF_BOTTOM && cur.length) { pages.push(cur); cur = []; y = PDF_TOP }
    cur.push(it); y -= h
  }
  if (cur.length || !pages.length) pages.push(cur)

  const rgb = (c: [number, number, number]) => c.map(v => v.toFixed(3)).join(' ')
  const pageStream = (pageItems: PdfLine[], idx: number, total: number): string => {
    let s = ''
    // Header band on every page.
    s += rgb(NAVY) + ' rg\n0 ' + (PDF_H - 62) + ' ' + PDF_W + ' 62 re f\n'
    s += 'q 46 0 0 46 ' + PDF_M + ' ' + (PDF_H - 54) + ' cm /Im1 Do Q\n'
    s += '1 1 1 rg\nBT /F2 19 Tf ' + (PDF_M + 56) + ' ' + (PDF_H - 40) + ' Td (Fences Texas) Tj ET\n'
    s += '0.812 0.890 1 rg\nBT /F1 9.5 Tf ' + (PDF_M + 56) + ' ' + (PDF_H - 55) + ' Td (fencestexas.com - team@fencestexas.com) Tj ET\n'
    s += rgb(ACCENT) + ' rg\nBT /F2 10 Tf 462 ' + (PDF_H - 40) + ' Td (ESTIMATE) Tj ET\n'
    // Flow.
    let yy = PDF_TOP
    for (const it of pageItems) {
      if (it.img) {
        yy -= it.gap
        s += 'q ' + it.img.w + ' 0 0 ' + it.img.h + ' ' + it.img.x + ' ' + (yy - it.img.h) + ' cm /ImSnap Do Q\n'
        yy -= it.img.h
        continue
      }
      yy -= it.gap
      if (it.rule) {
        s += rgb(DARK) + ' RG\n1.2 w\n' + PDF_M + ' ' + (yy + 5) + ' m ' + (PDF_W - PDF_M) + ' ' + (yy + 5) + ' l S\n'
      }
      yy -= it.size
      s += rgb(it.color) + ' rg\nBT /' + (it.bold ? 'F2' : 'F1') + ' ' + it.size + ' Tf ' + PDF_M + ' ' + yy + ' Td (' + pdfEsc(it.text) + ') Tj ET\n'
      if (it.right) {
        const w = it.right.length * it.size * 0.52
        s += rgb(it.color) + ' rg\nBT /' + (it.bold ? 'F2' : 'F1') + ' ' + it.size + ' Tf ' + (PDF_W - PDF_M - w) + ' ' + yy + ' Td (' + pdfEsc(it.right) + ') Tj ET\n'
      }
      yy -= it.size * 0.45
    }
    // Footer on every page: rule, verification sentence, id line.
    s += rgb(LIGHT) + ' RG\n0.7 w\n' + PDF_M + ' 78 m ' + (PDF_W - PDF_M) + ' 78 l S\n'
    const foot = pdfWrap(d.verifySentence, 8, PDF_W - 2 * PDF_M)
    let fy = 66
    for (const l of foot) {
      s += rgb(MUTED) + ' rg\nBT /F1 8 Tf ' + PDF_M + ' ' + fy + ' Td (' + pdfEsc(l) + ') Tj ET\n'
      fy -= 10
    }
    s += rgb(MUTED) + ' rg\nBT /F1 8 Tf ' + PDF_M + ' ' + (fy - 2) + ' Td (Fences Texas - Estimate ' + pdfEsc(d.estNo) + ') Tj ET\n'
    const pg = 'Page ' + (idx + 1) + ' of ' + total
    s += rgb(MUTED) + ' rg\nBT /F1 8 Tf ' + (PDF_W - PDF_M - pg.length * 8 * 0.52) + ' ' + (fy - 2) + ' Td (' + pg + ') Tj ET\n'
    return s
  }

  const enc = new TextEncoder()
  const objects: Uint8Array[] = []
  const addObj = (bytes: Uint8Array) => { objects.push(bytes); return objects.length }
  addObj(enc.encode('<< /Type /Catalog /Pages 2 0 R >>')) // 1
  addObj(enc.encode('')) // 2, pages tree, filled below
  addObj(enc.encode('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')) // 3
  addObj(enc.encode('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>')) // 4
  const logoRgb = b64ToBytes(LOGO_RGB_B64)
  const logoAlpha = b64ToBytes(LOGO_ALPHA_B64)
  const imgStreamObj = (dict: string, stream: Uint8Array): Uint8Array => {
    const hdr = enc.encode('<< ' + dict + ' /Length ' + stream.length + ' >>\nstream\n')
    const tail = enc.encode('\nendstream')
    const full = new Uint8Array(hdr.length + stream.length + tail.length)
    full.set(hdr, 0); full.set(stream, hdr.length); full.set(tail, hdr.length + stream.length)
    return full
  }
  let snapImgNum = 0
  if (snap) {
    // The snapshot JPEG drops straight into a DCTDecode image XObject;
    // no re-encoding, the bytes are the canvas JPEG as uploaded.
    snapImgNum = addObj(jpegImageObj(snap))
  }
  const smaskNum = objects.length + 2 // image is next, smask after it
  const logoImgNum = addObj(imgStreamObj('/Type /XObject /Subtype /Image /Width ' + LOGO_W + ' /Height ' + LOGO_H + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /SMask ' + smaskNum + ' 0 R', logoRgb)) // 5
  addObj(imgStreamObj('/Type /XObject /Subtype /Image /Width ' + LOGO_W + ' /Height ' + LOGO_H + ' /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /FlateDecode', logoAlpha)) // 6
  const pageObjNums: number[] = []
  pages.forEach((pageItems, i) => {
    const stream = enc.encode(pageStream(pageItems, i, pages.length))
    const contentNum = addObj(enc.encode('')) // placeholder, filled below
    const pageNum = addObj(enc.encode('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PDF_W + ' ' + PDF_H + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 ' + logoImgNum + ' 0 R' + (snapImgNum ? ' /ImSnap ' + snapImgNum + ' 0 R' : '') + ' >> >> /Contents ' + contentNum + ' 0 R >>'))
    const hdr = enc.encode('<< /Length ' + stream.length + ' >>\nstream\n')
    const tail = enc.encode('\nendstream')
    const full = new Uint8Array(hdr.length + stream.length + tail.length)
    full.set(hdr, 0); full.set(stream, hdr.length); full.set(tail, hdr.length + stream.length)
    objects[contentNum - 1] = full
    pageObjNums.push(pageNum)
  })
  objects[1] = enc.encode('<< /Type /Pages /Kids [' + pageObjNums.map(n => n + ' 0 R').join(' ') + '] /Count ' + pageObjNums.length + ' >>')

  let out = enc.encode('%PDF-1.4\n')
  const offsets: number[] = []
  const concat = (a: Uint8Array, b: Uint8Array) => { const r = new Uint8Array(a.length + b.length); r.set(a); r.set(b, a.length); return r }
  objects.forEach((body, i) => {
    offsets.push(out.length)
    out = concat(out, enc.encode((i + 1) + ' 0 obj\n'))
    out = concat(out, body)
    out = concat(out, enc.encode('\nendobj\n'))
  })
  const xrefAt = out.length
  let xref = 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n'
  offsets.forEach(o => { xref += String(o).padStart(10, '0') + ' 00000 n \n' })
  xref += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefAt + '\n%%EOF'
  return concat(out, enc.encode(xref))
}

function b64Bytes(bytes: Uint8Array): string {
  let bin = ''
  const CH = 8192
  for (let i = 0; i < bytes.length; i += CH) {
    bin += String.fromCharCode(...bytes.subarray(i, i + CH))
  }
  const b = btoa(bin)
  return b.replace(/(.{76})/g, '$1\r\n')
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

    // Drawn-fence snapshot (Dec 9, 2026): when the lead carries a
    // snapshot_path, fetch the JPEG from the private estimate-snapshots
    // bucket with the service role and include it in the email (inline)
    // and the PDF (Your design). Any failure here degrades to the v6
    // outputs exactly: no image, no error surfaced to the homeowner.
    let snap: { bytes: Uint8Array; w: number; h: number } | null = null
    const snapPath = row.design_details && typeof row.design_details.snapshot_path === 'string'
      ? row.design_details.snapshot_path : ''
    if (snapPath) {
      try {
        const sr = await fetch(SB_URL + '/storage/v1/object/estimate-snapshots/' +
          snapPath.split('/').map(encodeURIComponent).join('/'), {
          headers: { apikey: SB_SERVICE, Authorization: 'Bearer ' + SB_SERVICE },
        })
        if (sr.ok) {
          const bytes = new Uint8Array(await sr.arrayBuffer())
          const dims = jpegSize(bytes)
          if (dims) snap = { bytes, w: dims.w, h: dims.h }
          else console.error('snapshot jpeg size parse failed', snapPath)
        } else console.error('snapshot fetch failed', snapPath, sr.status)
      } catch (e) { console.error('snapshot fetch error', snapPath, String(e)) }
    }

    const mail = compose(row, stage, snap)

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

    const pdfBytes = buildEstimatePdf(mail.pdfData, snap)
    const pdfName = 'Fences-Texas-Estimate-' + (mail.estNo || 'estimate') + '.pdf'
    const altPart = [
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
    ]
    // With a snapshot, the alternative part is wrapped in a
    // multipart/related that also carries the inline JPEG the HTML
    // references by CID. Without one, the structure is exactly v6.
    const firstPart = snap ? [
      'Content-Type: multipart/related; boundary="ftx-related"',
      '',
      '--ftx-related',
      ...altPart,
      '',
      '--ftx-related',
      'Content-Type: image/jpeg; name="your-drawing.jpg"',
      'Content-Transfer-Encoding: base64',
      'Content-ID: <snapshot@fencestexas.com>',
      'Content-Disposition: inline; filename="your-drawing.jpg"',
      '',
      b64Bytes(snap.bytes),
      '',
      '--ftx-related--',
    ] : altPart
    const mime = [
      'From: Fences Texas <team@fencestexas.com>',
      'To: ' + row.email,
      'Subject: ' + mail.subject,
      'MIME-Version: 1.0',
      'Content-Type: multipart/mixed; boundary="ftx-mixed"',
      '',
      '--ftx-mixed',
      ...firstPart,
      '',
      '--ftx-mixed',
      'Content-Type: application/pdf; name="' + pdfName + '"',
      'Content-Transfer-Encoding: base64',
      'Content-Disposition: attachment; filename="' + pdfName + '"',
      '',
      b64Bytes(pdfBytes),
      '',
      '--ftx-mixed--',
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
