import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  KOMBINATIONEN, TROCKENWARE, BOCADILLOS, PANEER,
  baueInteresse, interesseAlsText, gemueseAenderungBis, TESTSTAND_STATUS,
} from '../lib/teststand.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

test('beide Kombinationen sind angelegt', () => {
  assert.deepEqual(KOMBINATIONEN.map((k) => k.id), ['back-to-balance-unverpackt', 'unverpackt-bocadillos'])
})

test('Unverpackt startet mit Trockenware Gewürze, Reis, Linsen, Salz', () => {
  assert.deepEqual(TROCKENWARE.map((t) => t.id), ['gewuerze', 'reis', 'linsen', 'salz'])
})

test('Bocadillo-Zutaten verweisen auf Unverpackt-Artikel und Paneer', () => {
  const bekannt = new Set([...TROCKENWARE.map((t) => t.id), 'gemuese-vorbestellung', PANEER.id])
  for (const b of BOCADILLOS) for (const z of b.zutaten) assert.ok(bekannt.has(z), `${b.id}: ${z}`)
  assert.match(PANEER.quelle, /Heumilch.*Schwarzwaldmilch/)
})

test('Interesse ist nie Bestellung oder Zahlung', () => {
  const i = baueInteresse({ kombination: 'back-to-balance-unverpackt', trockenware: ['reis', 'linsen'], gemuese: true, eigenesGlas: true, stadtteil: 'Wiehre' })
  assert.equal(i.status, TESTSTAND_STATUS)
  assert.equal(i.bestellung, false)
  assert.equal(i.zahlung, false)
  assert.equal(i.vollstaendig, true)
  assert.match(interesseAlsText(i), /keine Bestellung, keine Zahlung/)
})

test('unbekannte Artikel und Kombinationen werden verworfen', () => {
  const i = baueInteresse({ kombination: 'gibts-nicht', trockenware: ['gold'] })
  assert.equal(i.kombination, null)
  assert.equal(i.zeilen.length, 0)
  assert.equal(i.vollstaendig, false)
})

test('Gemüse-Änderung bis 2 Tage vor Abholung', () => {
  assert.equal(gemueseAenderungBis('2026-12-24'), '2026-12-22')
  assert.equal(gemueseAenderungBis('kein-datum'), null)
})

test('Teststand-Seite nennt Slogans und die Unverbindlichkeit', () => {
  const seite = readFileSync(join(root, 'app/[locale]/(seiten)/teststand/page.tsx'), 'utf8')
  assert.match(seite, /Wirtschaften auf Augenhöhe/)
  assert.doesNotMatch(seite, /Start in Freiburg, Ziel weltweit/)
  assert.match(seite, /Ganzkörper-Muskelentspannung durch sanfte Schwingungen/)
  assert.match(seite, /keine Bestellung/)
  assert.doesNotMatch(seite, /jetzt kaufen|in den Warenkorb|zur Kasse/i)
})
