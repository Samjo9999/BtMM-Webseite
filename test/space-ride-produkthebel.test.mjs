import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const lies = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

test('Space Ride: Produkthebel und Vergleich ohne Konkurrenzname', () => {
  const seite = lies('app/[locale]/(seiten)/space-ride/page.tsx')
  for (const s of [
    'Produkthebel',
    '351 Leitplanken',
    'Vergleich ohne Namen',
    'Übliche Computersteuerung',
    'Sachlicher Vergleich typischer Modelle, ohne einen Anbieter zu nennen',
    'Kostenrechner mit deinen eigenen Zahlen',
    'InteressentenCta',
    'Ich bin interessiert',
    'Space Ride steuert deinen Computer oder dein Handy per Sprache',
    'Ehrlicher Teststand',
    'Sprechen, zusehen, eingreifen',
    'Wir arbeiten prinzipiell nicht mit Apple oder OpenAI zusammen',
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
})

test('Kostenrechner: eigene Zahlen, keine Preisgarantie, kein Verkauf', () => {
  const rechner = lies('components/editorial/SpaceRideKostenrechner.tsx')
  for (const s of [
    'Dein Preis pro 1 Mio. Token',
    'ohne BtMM-Aufschlag',
    'keine Preisgarantie',
    'Derzeit kein',
    'Verkauf und keine Abrechnung',
  ]) {
    assert.ok(rechner.includes(s), s)
  }
  assert.ok(!rechner.toLowerCase().includes('skydive'), 'kein Konkurrenzname')
})
