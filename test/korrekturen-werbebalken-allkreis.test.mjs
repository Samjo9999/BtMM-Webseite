import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const accordion = readFileSync(join(root, 'components/AngeboteAccordion.tsx'), 'utf8')
const spaceRide = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/page.tsx'), 'utf8')
const leitplanken = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/leitplanken/page.tsx'), 'utf8')
const leitplankenData = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/leitplanken/leitplanken-data.ts'), 'utf8')

test('Kategorienbaum bleibt: Art, Lebensbereich, Angebot, nur Gefülltes', () => {
  assert.match(accordion, /Was suchst du\?/)
  assert.match(accordion, /Wofür\?/)
  for (const art of ['Dienstleistung','Software','Produkt','Veranstaltung & Kurs','Verleih & Teilen','Gemeinschaft & Mitgliedschaft']) {
    assert.ok(accordion.includes(`'${art}'`), art)
  }
  assert.match(accordion, /\['Deutschland', 'Baden-Württemberg', 'Freiburg'\]/)
})

test('Software als neu markiert, Allkreis ohne Universe-App-Wortlaut', () => {
  assert.match(accordion, /kategorie: 'Software',\s*\n\s*neu: true/)
  assert.match(accordion, /angebot\.neu/)
  assert.match(accordion, /Einladungscode bleibt/)
  assert.doesNotMatch(accordion, /Universe App/)
})

test('Space-Ride-Hinweis mit Allkreis App statt Universe App', () => {
  const hinweis = 'Die Leitplanken für Space Ride überschneiden sich mit den BtMM-Werten und BtMM-Richtlinien und intern mit der Allkreis App. Wo mehrere Regeln gelten, gilt die strengere Fassung. Staatliches Recht wird nie ersetzt.'
  const norm = (s) => s.replace(/\s+/g, ' ')
  // Seit dem Neubau der Seite (06c74fe) steht der Hinweis nur noch auf der Leitplanken-Seite, die Space-Ride-Seite verlinkt sie.
  assert.match(spaceRide, /l\('\/space-ride\/leitplanken'\)/)
  assert.ok(norm(leitplanken).includes(hinweis), 'leitplanken/page.tsx')
  assert.doesNotMatch(spaceRide, /Universe App/)
  assert.doesNotMatch(leitplanken, /Universe App/)
  assert.doesNotMatch(leitplankenData, /Universe App/)
})
