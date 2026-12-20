import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const header = readFileSync(join(root, 'components/editorial/EditorialHeader.tsx'), 'utf8')
const angebote = readFileSync(join(root, 'app/[locale]/(seiten)/angebote/page.tsx'), 'utf8')
const start = readFileSync(join(root, 'components/editorial/SoftwareStart.tsx'), 'utf8')
const accordion = readFileSync(join(root, 'components/AngeboteAccordion.tsx'), 'utf8')
const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')

test('Werbebalken zeigt nur neue Angebote mit Slogan und Link auf Angebote', () => {
  assert.match(header, /ed-top/)
  assert.match(header, /topBar\.software/)
  assert.match(header, /href=\{l\('\/angebote'\)\}/)
  for (const loc of ['de','en','es','fr','pt','ru','zh','ja','hi','bn','ar']) {
    const j = JSON.parse(readFileSync(join(root, `messages/${loc}/editorial.json`), 'utf8'))
    // Nur neue Angebote, nicht die vollständige Software-Liste
    assert.ok(!j.topBar.software.includes('Space Ride'), loc)
    assert.ok(!j.topBar.software.includes('Kronenhorn'), loc)
    assert.ok(j.topBar.status.length > 10, loc)
  }
  const de = JSON.parse(readFileSync(join(root, 'messages/de/editorial.json'), 'utf8'))
  assert.match(de.topBar.software, /Neue Angebote: Softwarelösungen/)
  assert.match(de.topBar.software, /Wirtschaften auf Augenhöhe/)
  assert.match(de.topBar.software, /Start in Freiburg, Ziel weltweit/)
  assert.match(de.topBar.status, /Genossenschaft im Aufbau · noch nicht gegründet/)
})

test('Angebote haben Software-Button und alle Softwarelösungen', () => {
  assert.match(angebote, /AngeboteAccordion locale=\{locale\}/)
  assert.match(accordion, /softwareAngebote/)
  assert.match(angebote, /angebote#software/)
  assert.match(angebote, /\/software/)
  assert.match(angebote, /Softwarelösungen ansehen/)
  for (const name of ['Space Ride','Allkreis','Mittelspur','Taktwelle','Wahrer Preis','Energiemanager','Zehnfinger-Trainer','POS','Kronenhorn']) {
    assert.ok(accordion.includes(name), name)
  }
  assert.match(angebote, /Wirtschaften auf Augenhöhe/)
  assert.doesNotMatch(accordion, /Universe App/)
  assert.match(nav, /EDITORIAL_TOP_NAV = \[\s*\{ href: '\/angebote', key: 'angebote' \}/)
})
