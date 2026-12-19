import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')
const page = readFileSync(join(root, 'app/[locale]/(seiten)/angebote/page.tsx'), 'utf8')
const accordion = readFileSync(join(root, 'components/AngeboteAccordion.tsx'), 'utf8')

test('Angebote ist sichtbarer Tab in der oberen Navigation', () => {
  assert.match(nav, /EDITORIAL_TOP_NAV = \[\s*\{ href: '\/angebote', key: 'angebote' \}/)
  assert.equal((nav.match(/href: '\/angebote'/g) ?? []).length, 1)
})

test('Angebote-Seite zeigt Akkordeon-Liste mit allen Softwarelösungen', () => {
  assert.match(page, /id="software"/)
  assert.match(page, /<AngeboteAccordion locale=\{locale\}>/)
  assert.doesNotMatch(page, /SoftwareStart/)
  for (const name of ['Space Ride','Allkreis','Mittelspur','Taktwelle','Wahrer Preis','Energiemanager','Zehnfinger-Trainer','POS','Kronenhorn']) {
    assert.ok(accordion.includes(`'${name}'`), name)
  }
  assert.match(accordion, /kategorie: 'Software'/)
  assert.match(accordion, /aria-expanded=\{isOpen\}/)
  assert.match(accordion, /Einladungscode bleibt/)
  assert.match(accordion, /PC-Programm, keine App/)
  assert.doesNotMatch(accordion, /Universe App/)
})
