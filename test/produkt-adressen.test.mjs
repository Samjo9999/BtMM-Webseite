import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const host = readFileSync('lib/host.ts', 'utf8')
const mw = readFileSync('middleware.ts', 'utf8')
const D = 'app/[locale]/(seiten)/mittelspur/'
const kopf = readFileSync('components/software/MittelspurKopf.tsx', 'utf8')
const seite = readFileSync(D + 'page.tsx', 'utf8') + kopf

test('Mittelspur und Space Ride haben eine eigene Adresse', () => {
  assert.match(host, /'mittelspur\.b-t-m-m\.com': '\/mittelspur'/)
  assert.match(host, /'spaceride\.b-t-m-m\.com': '\/space-ride'/)
  assert.match(mw, /produktPfad/)
})

test('Mittelspur nennt Krisennummern und verspricht keine Heilung', () => {
  for (const nr of ['tel:112', 'tel:116117', 'tel:08001110111']) assert.ok(seite.includes(nr), nr)
  assert.ok(seite.includes('keine Heilversprechen'))
  assert.ok(seite.includes('kein Notfalldienst'))
})

test('Mittelspur hat eigene Reiter für jede Zielgruppe und die Philosophie', () => {
  for (const name of ['selbstentwicklung', 'patienten', 'fachpersonal', 'preise', 'philosophie']) {
    assert.ok(kopf.includes(`/mittelspur/${name}`), name)
    const text = readFileSync(`${D}${name}/page.tsx`, 'utf8')
    assert.ok(text.includes('<MittelspurKrise />'), name)
    assert.ok(text.includes('keine Heilversprechen'), name)
  }
})
