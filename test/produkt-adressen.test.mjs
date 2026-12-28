import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const host = readFileSync('lib/host.ts', 'utf8')
const mw = readFileSync('middleware.ts', 'utf8')
const D = 'app/[locale]/(seiten)/mittelpfad/'
const kopf = readFileSync('components/software/MittelpfadKopf.tsx', 'utf8')
const seite = readFileSync(D + 'page.tsx', 'utf8') + kopf

test('Mittelpfad und Space Ride haben eine eigene Adresse', () => {
  assert.match(host, /'mittelpfad\.b-t-m-m\.com': '\/mittelpfad'/)
  assert.match(host, /'spaceride\.b-t-m-m\.com': '\/space-ride'/)
  assert.match(mw, /produktPfad/)
})

test('Mittelpfad nennt Krisennummern und verspricht keine Heilung', () => {
  for (const nr of ['tel:112', 'tel:116117', 'tel:08001110111']) assert.ok(seite.includes(nr), nr)
  assert.ok(seite.includes('keine Heilversprechen'))
  assert.ok(seite.includes('kein Notfalldienst'))
})

test('Mittelpfad hat eigene Reiter für jede Zielgruppe und die Philosophie', () => {
  for (const name of ['selbstentwicklung', 'patienten', 'fachpersonal', 'preise', 'philosophie']) {
    assert.ok(kopf.includes(`/mittelpfad/${name}`), name)
    const text = readFileSync(`${D}${name}/page.tsx`, 'utf8')
    assert.ok(text.includes('<MittelpfadKrise />'), name)
    assert.ok(text.includes('keine Heilversprechen'), name)
  }
})

test('Alte Mittelspur-Adresse und alte Links führen weiter zu Mittelpfad', () => {
  const next = readFileSync('next.config.mjs', 'utf8')
  assert.match(host, /'mittelspur\.b-t-m-m\.com': '\/mittelpfad'/)
  assert.match(next, /source: '\/:locale\/mittelspur\/:pfad\*', destination: '\/:locale\/mittelpfad\/:pfad\*'/)
  assert.match(next, /BtMM-Mittelspur-:version\.apk/)
})
