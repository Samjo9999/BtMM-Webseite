import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')
const page = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/page.tsx'), 'utf8')

test('Space Ride hat eigenen Tab in der Navigation', () => {
  assert.match(nav, /href: '\/space-ride', key: 'spaceRide'/)
})

test('Nav-Label Space Ride in allen Sprachen vorhanden', () => {
  for (const loc of ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr']) {
    const j = JSON.parse(readFileSync(join(root, 'messages', loc, 'editorial.json'), 'utf8'))
    assert.equal(j.nav.spaceRide, 'Space Ride', loc)
  }
})

test('Space-Ride-Seite: Slogan, Use Cases, FAQ, API-Verwaltung, Support', () => {
  for (const marker of [
    'Stay in the saddle. Dive the Ride',
    'Wirtschaften auf Augenhöhe',
    'Use Cases',
    'Mastering the whole PC, all programs, all software',
    'anderen bekannten Marken',
    'Zeittausch ab 18',
    'Kein Handel mit Drogen, Alkohol oder Nikotin',
    'Feet on solid ground',
    'BtMM-Mittelpfad',
    'OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium',
    'Gremium',
    'API-Verwaltung',
    'Anthropic',
    'OpenAI',
    'Ollama',
    'lokal',
    'Häufige Fragen',
    'Support',
    'Telefonagent',
    'use-cases-pdf',
    'office@b-t-m-m.com',
    'Vertrauen wird verdient',
    'gibt es keine Werbung und keine bezahlte Platzierung',
    'Cloud ist nur Durchlauf, kein Speicher',
    'lokal auf dem Gerät des Menschen, verschlüsselt, sichtbar, korrigierbar',
    'Zero Data Retention',
    'Nichts versprechen,',
  ]) {
    assert.ok(page.includes(marker), marker)
  }
})

test('Use-Cases-PDF-Download-Route existiert', () => {
  assert.ok(existsSync(join(root, 'app/[locale]/(seiten)/space-ride/use-cases-pdf/route.ts')))
  const data = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/use-cases-pdf/pdf-data.ts'), 'utf8')
  assert.ok(data.length > 50000, 'PDF-Daten eingebettet')
})

const leitplankenPage = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/leitplanken/page.tsx'), 'utf8')
const leitplankenData = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/leitplanken/leitplanken-data.ts'), 'utf8')

test('Space Ride Leitplanken hat eigenen Tab in der Navigation', () => {
  assert.match(nav, /href: '\/space-ride\/leitplanken', key: 'spaceRideLeitplanken'/)
  assert.ok(page.includes('Leitplanken'))
  assert.ok(!page.includes('Leitplanken-Tab'), 'Tab heißt nur Leitplanken')
})

test('Nav-Label Space Ride Leitplanken in allen Sprachen vorhanden', () => {
  for (const loc of ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr']) {
    const j = JSON.parse(readFileSync(join(root, 'messages', loc, 'editorial.json'), 'utf8'))
    assert.ok(j.nav.spaceRideLeitplanken?.startsWith('Space Ride'), loc)
  }
})

test('Leitplanken: alle abgenommenen Punkte und Hinweise', () => {
  for (const marker of [
    'Space Ride Leitplanken',
    'überschneiden sich',
    'BtMM-Werten und BtMM-Richtlinien',
    '351',
    '231 wertverträgliche Leitplanken mit Erklärung',
    '120 weitere abgenommene Leitplanken mit Erklärung',
    'Nicht abgenommen: Nr. 9 Kontakt-Allowlist',
    'KI-Sprachraum',
    'Johnny’s Selected Seeds',
    'Bio-Saatgut wird bevorzugt',
    'Missbrauch melden und aufdecken',
    'Mediation nur, wenn die betroffene Person sie frei will',
    '§17. Nur Millisekunden in der Cloud – trotzdem Gedächtnis',
  ]) {
    assert.ok(leitplankenPage.includes(marker) || leitplankenData.includes(marker), marker)
  }
  assert.equal((leitplankenData.match(/"nr":/g) || []).length, 351)
  assert.ok(!leitplankenData.includes('"titel": "Kontakt-Allowlist"'))
})

test('Leitplanken-Suche: Komponente eingebaut und durchsuchbar', () => {
  const suche = readFileSync(join(root, 'components/editorial/LeitplankenSuche.tsx'), 'utf8')
  assert.ok(suche.includes("'use client'"))
  assert.ok(suche.includes('aria-live'))
  assert.ok(leitplankenPage.includes('LeitplankenSuche'))
  assert.ok(leitplankenPage.includes('id="leitplanken-suchen"'))
  assert.ok(leitplankenPage.includes('Leitplanken durchsuchen'))
  assert.ok(leitplankenPage.includes('href="#leitplanken-suchen"'))
  assert.ok(leitplankenPage.includes('Leitplanken suchen'))
})
