// /kombinationen: Teststand aller BtMM-Kombinationen, ohne Verkauf/Buchung/Abo/Spende.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const komponente = fs.readFileSync(path.join(root, 'components/KombinationenTest.tsx'), 'utf8')
const seite = fs.readFileSync(
  path.join(root, 'app/[locale]/(seiten)/kombinationen/page.tsx'),
  'utf8',
)
const sitemap = fs.readFileSync(path.join(root, 'lib/sitemap-daten.mjs'), 'utf8')
const shop = fs.readFileSync(path.join(root, 'content/editorial-html/shop.html'), 'utf8')

const IDEEN = [
  'Shop + Kapitelvideos mit Messung',
  'Silberhorn + Shop',
  'True Cost Scanner + Unverpackt',
  'POS + Buchungsassistent als Paket',
  'Guardian als Vertrauenssiegel',
  'Mittelpfad-Light für Gruppen',
  'Silberhorn-Beta-Club',
  'True-Cost-Etikett für Partner',
  'Bocadillos-Catering, klein',
  'Back-to-Balance-Betriebspause',
  'Motivtest vor Produktion',
  'Raumnetz Freiburg',
  'Sauna-Test mit Partner',
]

test('alle 13 Kombinationen stehen auf der Seite', () => {
  for (const idee of IDEEN) assert.ok(komponente.includes(idee), idee)
})

test('Hauptslogan und Unterzeile stehen auf der Seite', () => {
  assert.match(komponente, /Wirtschaften auf/)
  assert.doesNotMatch(komponente, /Start in Freiburg, Ziel weltweit/)
})

test('Teststand ohne Verkauf, Buchung, Abo oder Spende', () => {
  assert.match(komponente, /Nichts wird hier verkauft, gebucht/)
  for (const verboten of ['Jetzt kaufen', 'myshopify.com', 'xgmcfy-rv', 'Spenden-Button', 'Google Ads']) {
    assert.ok(!komponente.includes(verboten), verboten)
    assert.ok(!seite.includes(verboten), verboten)
  }
})

test('UTM-Messung bleibt lokal und wird nur freiwillig per Mail geteilt', () => {
  assert.match(komponente, /utm_source/)
  assert.match(komponente, /localStorage/)
  assert.match(komponente, /freiwillig/)
  assert.ok(!komponente.includes('fetch('), 'kein externes Tracking')
})

test('Motivtest, Guardian-Siegel-Entwurf und True-Cost-Muster sind enthalten', () => {
  assert.match(komponente, /Motivtest/)
  assert.match(komponente, /GUARDIAN · ENTWURF/)
  assert.match(komponente, /True-Cost-Etikett · Muster/)
  assert.match(komponente, /Keine Zahl ohne Quelle/)
})

test('Seite ist in Sitemap und vom Shop aus verlinkt', () => {
  assert.ok(sitemap.includes("'/kombinationen'"))
  assert.ok(shop.includes('/de/kombinationen'))
})
