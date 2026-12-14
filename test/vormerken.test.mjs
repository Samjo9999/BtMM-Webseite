// Vormerken statt Zahlung, Shop-Warteliste (Samjo 14.12.2026, 12:25).
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { ARTEN, baueVormerkNutzlast, vormerkenAktiv } from '../lib/vormerken.mjs'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const lies = (p) => fs.readFileSync(path.join(root, p), 'utf8')
const html = (seite) => ['content/editorial-html/' + seite + '.html', ...fs.readdirSync(path.join(root, 'content/editorial-html'), { withFileTypes: true })
  .filter((e) => e.isDirectory()).map((e) => `content/editorial-html/${e.name}/${seite}.html`).filter((p) => fs.existsSync(path.join(root, p)))]

const TEXT = 'Du kannst deine Unterstützung unverbindlich vormerken. Es wird nichts bezahlt und nichts abgebucht. Wenn die Genossenschaft eingetragen ist, melden wir uns bei dir, und du entscheidest dann, ob du mitmachst.'
const WARTE = 'Sag uns Bescheid, wenn der Shop öffnet.'

test('Shop-Seiten: kein Link mehr zum externen Shop, "Zum Shop" fuehrt zur Warteliste', () => {
  const dateien = html('shop')
  assert.equal(dateien.length, 11)
  for (const f of dateien) {
    const s = lies(f)
    assert.ok(!s.includes('shop.b-t-m-m.com'), f)
    assert.ok(s.includes('href="/de/shop/warteliste"'), f)
    assert.ok(s.includes(WARTE), f)
  }
})

test('Mitmachen: "Geld geben" bleibt sichtbar und fuehrt zum Vormerken, Text woertlich', () => {
  const dateien = html('mitmachen')
  assert.equal(dateien.length, 11)
  for (const f of dateien) {
    const s = lies(f)
    assert.ok(s.includes('href="/de/vormerken"'), f)
    assert.ok(s.includes(TEXT), f)
    assert.ok(s.includes('href="#geld">Geld geben</a>') || f !== 'content/editorial-html/mitmachen.html', f)
  }
  assert.ok(lies('content/editorial-html/mitmachen.html').includes('>Geld geben</a></div>'))
})

test('kein Zahlungslink, kein PayPal/Stripe/IBAN auf den geaenderten Seiten und Formularen', () => {
  const dateien = [...html('shop'), ...html('mitmachen'), 'components/vormerken/VormerkenForm.tsx', 'components/vormerken/VormerkenSeite.tsx',
    'app/[locale]/(seiten)/vormerken/page.tsx', 'app/[locale]/(seiten)/shop/warteliste/page.tsx', 'messages/vormerken.json']
  for (const f of dateien) {
    const s = lies(f).toLowerCase()
    for (const w of ['paypal', 'stripe.com', 'checkout', 'iban', 'shop.b-t-m-m.com', 'myshopify']) assert.ok(!s.includes(w), `${f}: ${w}`)
  }
})

test('Formtexte: Hinweise, eigene Einwilligung je Zweck, Alter ab 16, nichts vorangekreuzt', () => {
  const m = JSON.parse(lies('messages/vormerken.json')).de
  assert.equal(m.text_vormerken, TEXT)
  assert.equal(m.text_warteliste, WARTE)
  assert.equal(m.hinweis_formular, 'Unverbindlich, keine Zahlung, kein Vertrag.')
  assert.equal(m.c_geld, 'Ich möchte per E-Mail benachrichtigt werden, wenn die Vormerkung startet. Widerruf jederzeit.')
  assert.equal(m.c_shop, 'Ich möchte per E-Mail benachrichtigt werden, wenn der Shop startet. Widerruf jederzeit.')
  const form = lies('components/vormerken/VormerkenForm.tsx')
  assert.ok(!/defaultChecked|checked=\{true\}/.test(form))
  assert.ok(!/console\./.test(form))
  assert.ok(!/type="number"|name="betrag"/i.test(form))
  for (const w of ['kostenlos', 'nicht kommerziell', 'unentgeltlich', 'Eltern']) {
    assert.ok(!lies('messages/vormerken.json').includes(w), w)
  }
})

test('Nutzlast: nur festgelegte Felder, Angabe nur bei shop_artikel, Schalter standardmaessig aus', () => {
  assert.deepEqual(ARTEN, ['geld', 'shop_artikel', 'shop_warteliste'])
  const n = baueVormerkNutzlast({ email: ' a@example.org ', vorname: '', art: 'geld', angabe: 'x', benachrichtigung: true, mindestalter16: 'true', sprache: 'de', website: '', startedAt: 1 })
  assert.deepEqual(Object.keys(n).sort(), ['action', 'angabe', 'art', 'benachrichtigung', 'consentTextVersion', 'email', 'mindestalter16', 'sprache', 'startedAt', 'vorname', 'website'])
  assert.equal(n.email, 'a@example.org')
  assert.equal(n.angabe, null)
  assert.equal(n.mindestalter16, false)
  assert.equal(baueVormerkNutzlast({ art: 'shop_artikel', angabe: ' T-Shirt Lotus ' }).angabe, 'T-Shirt Lotus')
  assert.equal(baueVormerkNutzlast({ art: 'shop_warteliste', angabe: 'x' }).angabe, null)
  assert.equal(vormerkenAktiv({}), false)
  assert.equal(vormerkenAktiv({ VORMERKEN_AKTIV: 'true' }), true)
})

test('DSE: Unterpunkt im Interessenlisten-Absatz, ohne Mailversand-Satz', () => {
  const s = lies('app/[locale]/(seiten)/impressum/page.tsx')
  assert.ok(s.includes('Vormerken und Shop-Warteliste:</strong> Du kannst dich zusätzlich unverbindlich vormerken'))
  assert.ok(!s.includes('[Dienst]'))
})

test('Mailversand: nur mit Schalter und allen SMTP_*-Namen, sonst aus; kein Resend-Bezug', async () => {
  const { vormerkenMailAktiv } = await import('../lib/vormerken.mjs')
  const voll = { VORMERKEN_MAIL_AKTIV: 'true', SMTP_HOST: 'h', SMTP_PORT: '465', SMTP_USER: 'u', SMTP_PASS: 'p', SMTP_FROM: 'f' }
  assert.equal(vormerkenMailAktiv({}), false)
  assert.equal(vormerkenMailAktiv({ ...voll, VORMERKEN_MAIL_AKTIV: undefined }), false)
  assert.equal(vormerkenMailAktiv({ ...voll, SMTP_PASS: '' }), false)
  assert.equal(vormerkenMailAktiv(voll), true)
  for (const f of ['lib/vormerken.mjs', 'components/vormerken/VormerkenForm.tsx', 'docs/vormerken.md']) assert.ok(!/resend/i.test(lies(f)), f)
})
