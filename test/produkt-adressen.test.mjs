import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const host = readFileSync('lib/host.ts', 'utf8')
const mw = readFileSync('middleware.ts', 'utf8')
const seite = readFileSync('app/[locale]/(seiten)/mittelspur/page.tsx', 'utf8')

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
