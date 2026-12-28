import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const lies = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

test('Interessentenliste: einfach, ohne Druck, ohne Verkauf', () => {
  const cta = lies('components/editorial/InteressentenCta.tsx')
  for (const s of ['Ich bin interessiert', 'Wir kommen auf dich zu, wenn es so weit ist', 'Keine Verpflichtung', 'kein Verkauf und keine Beiträge vor Gründung und rechtlicher Klärung', 'Tester werden', 'Mitglied werden', 'Allkreis-Einladung anfragen', 'Space Ride testen', 'Back to Balance kontaktieren']) {
    assert.ok(cta.includes(s), s)
  }
})

test('CTAs sind auf Startseite, Software und Angebote eingebunden; Space Ride hat Test-CTA', () => {
  assert.ok(lies('content/editorial-html/index.html').includes('Interessentenliste, ganz einfach'))
  const spaceRide = lies('app/[locale]/(seiten)/space-ride/page.tsx')
  assert.ok(!spaceRide.includes('InteressentenCta'), 'Space Ride ohne InteressentenCta')
  assert.ok(spaceRide.includes('Space Ride testen'), 'Space Ride mit Test-CTA')
  assert.ok(spaceRide.includes('Download Android APK (Testversion)'), 'Space Ride mit APK-Download')
  assert.ok(!lies('app/[locale]/(seiten)/mittelpfad/page.tsx').includes('InteressentenCta'), 'Mittelpfad ist offen: keine Interessentenliste')
  assert.ok(lies('components/software/SoftwareSeite.tsx').includes('InteressentenCta'))
  assert.ok(lies('app/[locale]/(seiten)/angebote/page.tsx').includes('Back to Balance kontaktieren'))
})
