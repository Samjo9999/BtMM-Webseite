import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')
const page = readFileSync(join(root, 'components/editorial/EditorialPage.tsx'), 'utf8')
const start = readFileSync(join(root, 'components/editorial/SoftwareStart.tsx'), 'utf8')

test('Software und Space Ride stehen sichtbar in der oberen Navigation', () => {
  const topNav = nav.slice(nav.indexOf('EDITORIAL_TOP_NAV'), nav.indexOf('EDITORIAL_EXTRA_NAV'))
  assert.match(topNav, /href: '\/software', key: 'software'/)
  assert.match(topNav, /href: '\/space-ride', key: 'spaceRide'/)
  assert.equal((nav.match(/href: '\/software'/g) ?? []).length, 1)
  assert.equal((nav.match(/href: '\/space-ride'/g) ?? []).length, 1)
})

test('Startseite zeigt Software-Leiste und Software-Bereich vor den Prioritäten', () => {
  assert.match(page, /page === 'index'/)
  assert.match(page, /<SoftwareStartLeiste locale=\{locale\} \/>/)
  assert.match(page, /<SoftwareStart locale=\{locale\} \/>/)
  assert.match(page, /prioritaeten/)
})

test('Alle Softwarelösungen sind von der Startseite direkt verlinkt', () => {
  for (const [name, href] of [
    ['Space Ride', '/space-ride'],
    ['Allkreis', '/allkreis'],
    ['Mittelspur', '/mittelspur'],
    ['Taktwelle', '/taktwelle'],
    ['Wahrer Preis', '/wahrer-preis'],
    ['Energiemanager', '/energiemanager'],
    ['Zehnfinger-Trainer', '/zehnfinger-trainer'],
    ['POS', '/pos'],
    ['Kronenhorn', '/kronenhorn'],
  ]) {
    assert.ok(start.includes(`name: '${name}', href: '${href}'`), `${name} ${href}`)
  }
  assert.match(start, /href=\{l\('\/software'\)\}/)
  assert.match(start, /Einladungscode bleibt/)
  assert.match(start, /PC-Programm/)
  assert.doesNotMatch(start, /BtMM Allkreis|BtMM Mittelspur|BtMM Space Ride/)
})
