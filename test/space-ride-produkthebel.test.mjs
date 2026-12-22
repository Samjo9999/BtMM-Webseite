import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const lies = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

test('Space Ride: Unterschiede und Vergleich ohne Konkurrenzname', () => {
  const seite = lies('app/[locale]/(seiten)/space-ride/page.tsx')
  for (const s of [
    'Was Space Ride anders macht',
    'Extern wirbt BtMM, damit BtMM überhaupt bekannt wird',
    '351 Leitplanken',
    'Vergleich ohne Namen',
    'Übliche Computersteuerung',
    'Sachlicher Vergleich typischer Modelle, ohne einen Anbieter zu nennen',
    'Kostenrechner mit deinen eigenen Zahlen',
    'Was die Lizenz beinhaltet',
    'Später nur monatlich, monatlich kündbar, keine Jahrespreise und keine Verlängerungsfalle',
    'Der Support ist nach 14 Tagen ununterbrochener Lizenz inklusive',
    'Ohne Lizenz gilt mindestens 14 Tage Wartezeit auf Support',
    'Space Ride testen',
    'Download Windows (Testversion)',
    'Download Android APK (Testversion)',
    'mit Unternehmen wie Apple oder OpenAI',
    'Space Ride steuert deinen Computer oder dein Handy per Sprache',
    'Ehrlicher Teststand',
    'Sprechen, zusehen, eingreifen',
    'Wir arbeiten prinzipiell nicht mit Unternehmen wie Apple oder OpenAI zusammen',
    'OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium',
    'Kriterien statt Firmenliste',
    'Parallel im Hintergrund',
    'Stand und Kosten sichtbar',
    'Anbieter und Modell selbst',
    'Kosten direkt beim Anbieter',
    'Lokale Modelle',
    'Deine Kontrolle.',
    'geschlossenes Ökosystem',
  ]) {
    assert.ok(seite.includes(s), s)
  }
  assert.ok(!seite.toLowerCase().includes('skydive'), 'kein Konkurrenzname')
  assert.ok(!seite.includes('Ich bin interessiert'), 'keine Interessenten-CTA auf der Space-Ride-Seite')
  assert.ok(!seite.includes('InteressentenCta'), 'keine InteressentenCta auf der Space-Ride-Seite')
  assert.ok(!seite.includes('Leitplanken-Tab'), 'Tab heißt nur Leitplanken')
  assert.ok(!seite.includes('Produkthebel'), 'Begriff Produkthebel entfernt')
  assert.ok(!seite.includes('Keine laute Werbung'), 'Formulierung entfernt')
  assert.ok(!seite.includes('BtMM ohne Aufschlag'), 'Formulierung entfernt')
  assert.ok(!seite.includes('Keine Werbung für ganz BtMM'), 'Werbe-Satz richtiggestellt')
  assert.ok(!seite.includes('Keine Werbung gilt für ganz BtMM'), 'Werbe-Satz richtiggestellt')
  assert.ok(!seite.includes('ohne BtMM-Aufschlag'), 'Formulierung entfernt')
  assert.ok(!seite.includes('schlägt nichts auf'), 'Formulierung entfernt')
  assert.ok(seite.includes('standardmäßig wird immer das sparsamste für den Anwendungsfall genutzt.'), 'exakter Modellsatz')
})

test('Kostenrechner: eigene Zahlen, keine Preisgarantie, kein Verkauf', () => {
  const rechner = lies('components/editorial/SpaceRideKostenrechner.tsx')
  for (const s of [
    'Dein Preis pro 1 Mio. Token',
    'direkt bei deinem',
    'keine Preisgarantie',
    'Derzeit kein',
    'Verkauf und keine Abrechnung',
  ]) {
    assert.ok(rechner.includes(s), s)
  }
  assert.ok(!rechner.toLowerCase().includes('skydive'), 'kein Konkurrenzname')
  assert.ok(!rechner.includes('BtMM-Aufschlag'), 'Formulierung entfernt')
})
