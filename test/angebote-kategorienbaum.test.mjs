import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const accordion = readFileSync(join(root, 'components/AngeboteAccordion.tsx'), 'utf8')

test('Kategorienbaum: Art -> Lebensbereich -> Angebot, nur Gefülltes', () => {
  for (const art of ['Dienstleistung','Software','Produkt','Veranstaltung & Kurs','Verleih & Teilen','Gemeinschaft & Mitgliedschaft']) {
    assert.ok(accordion.includes(`'${art}'`), art)
  }
  for (const bereich of ['Körper & Gesundheit','Essen & Versorgung','Wohnen & Energie','Arbeit & Wirtschaft','Lernen & Kultur','Natur & Landwirtschaft','Gemeinschaft & Alltag']) {
    assert.ok(accordion.includes(`'${bereich}'`), bereich)
  }
  assert.match(accordion, /Was suchst du\?/)
  assert.match(accordion, /Wofür\?/)
  assert.match(accordion, /\.filter\(x => x\.anzahl > 0\)/)
  assert.match(accordion, /localeCompare\(b\.titel, 'de'\)/)
})

test('Back to Balance gefüllt: Deutschland, Baden-Württemberg, Freiburg, Körperarbeit', () => {
  assert.match(accordion, /\['Deutschland', 'Baden-Württemberg', 'Freiburg'\]/)
  assert.match(accordion, /unterkategorie: 'Körperarbeit'/)
  assert.match(accordion, /ortPfad\.join\(' › '\)/)
})

test('Software ist Art-Spalte, ehrlicher Status, kein Universe-App-Name', () => {
  assert.match(accordion, /art: 'Software'/)
  assert.match(accordion, /Einladungscode bleibt/)
  assert.match(accordion, /PC-Programm, keine App/)
  assert.match(accordion, /In Vorbereitung/)
  assert.doesNotMatch(accordion, /Universe App/)
})
