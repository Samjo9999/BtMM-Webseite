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

test('Kein Werbebalken und kein Status-Text im Header (Samjo, 21.12.2026)', () => {
  assert.match(header, /ed-top/)
  assert.doesNotMatch(header, /topBar\.software/)
  assert.doesNotMatch(header, /topBar\.status/)
  assert.match(header, /ed-brandline">BtMM – Wirtschaften auf Augenhöhe/)
})

// Die Software-Knöpfe im Kopf der Seite sind seit 22.12.2026 bewusst entfernt (b8bbe33), die Software steht in der Liste.
test('Angebote zeigen alle Softwarelösungen in der Liste, ohne Software-Knöpfe im Kopf', () => {
  assert.match(angebote, /AngeboteAccordion locale=\{locale\}/)
  assert.match(accordion, /softwareAngebote/)
  assert.match(angebote, /<section id="software"/)
  assert.doesNotMatch(angebote, /Softwarelösungen ansehen/)
  for (const name of ['Space Ride','Allkreis','Mittelpfad','Taktwelle','Wahrer Preis','Energiemanager','Zehnfinger-Trainer','POS','Kronenhorn']) {
    assert.ok(accordion.includes(name), name)
  }
  assert.doesNotMatch(accordion, /Universe App/)
  assert.match(nav, /EDITORIAL_TOP_NAV = \[\s*\{ href: '\/angebote', key: 'angebote' \}/)
})
