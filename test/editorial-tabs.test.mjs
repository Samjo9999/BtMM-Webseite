import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')
const header = readFileSync(join(root, 'components/editorial/EditorialHeader.tsx'), 'utf8')
const footer = readFileSync(join(root, 'components/editorial/EditorialFooter.tsx'), 'utf8')

test('Menü-Tabs: Angebote, Zellen, Körperarbeit, Chronik, Für dich; Wissen bleibt in der App', () => {
  for (const href of ['/angebote', '/zellen', '/koerperarbeit', '/chronik', '/fuer-dich']) {
    assert.match(nav, new RegExp(`href: '${href}'`), href)
  }
  assert.doesNotMatch(nav, /href: '\/wissen'/)
  // Neue Haupttabs und Namen bleiben: Idee, Ehrlich gesagt, Einfach erklärt.
  for (const href of ['/idee', '/so-funktioniert-es', '/gemeinschaft', '/der-weg', '/ehrlich-gesagt', '/einfach-erklaert', '/shop', '/btmm-ki']) {
    assert.match(nav, new RegExp(`href: '${href}'`), href)
  }
})

test('Footer: Erfahrungen, Datenschutz, Buchungsbedingungen und Testseiten sichtbar', () => {
  for (const href of ['/erfahrungen', '/impressum#datenschutz', '/buchungsbedingungen', '/kombinationen', '/teststand']) {
    assert.ok(footer.includes(`l('${href}')`), href)
  }
})

test('Login als sichtbarer Button oben', () => {
  assert.match(header, /className="ed-login-top"/)
  assert.match(header, /href=\{APP_LOGIN_URL\}/)
})

test('Nav-Labels in allen Sprachen vorhanden', () => {
  for (const loc of ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr']) {
    const j = JSON.parse(readFileSync(join(root, 'messages', loc, 'editorial.json'), 'utf8'))
    for (const key of ['angebote', 'zellen', 'koerperarbeit', 'chronik', 'fuerDich', 'erfahrungen', 'datenschutz', 'buchungsbedingungen', 'teststand']) {
      assert.ok(j.nav[key], `${loc}/${key}`)
    }
  }
})
