import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const slugs = ['software','allkreis','mittelpfad','taktwelle','wahrer-preis','energiemanager','zehnfinger-trainer','pos','kronenhorn']
const comp = readFileSync('components/software/SoftwareSeite.tsx', 'utf8')
const nav = readFileSync('lib/editorial-nav.ts', 'utf8')

test('jedes Software-Standbein hat eigene Seite und Tab', () => {
  for (const slug of slugs) {
    assert.ok(existsSync(`app/[locale]/(seiten)/${slug}/page.tsx`), slug)
    assert.ok(nav.includes(`href: '/${slug}'`), slug)
  }
  assert.ok(nav.includes("href: '/space-ride'"))
})

test('Allkreis ist die Universe App, Einladungscode bleibt', () => {
  assert.ok(comp.includes('Allkreis ist der gemeinsame digitale Raum'))
  assert.ok(comp.includes('Der Einladungscode bleibt'))
  assert.ok(comp.includes('Login in Allkreis'))
})

test('Zehnfinger-Trainer ist PC-Programm, keine App', () => {
  assert.ok(comp.includes('ein PC-Programm, keine App'))
})

test('Kronenhorn hat Ingame-Bilder', () => {
  assert.ok(comp.includes('Ingame-Bilder'))
  assert.ok(comp.includes('hauptmenue-lager-quer.jpg'))
  assert.ok(comp.includes('startbild-schlacht-quer.jpg'))
  assert.ok(comp.includes('burg-v3.webp'))
  assert.ok(comp.includes('Created with Grok'))
})

test('keine Heilversprechen, POS nur intern', () => {
  assert.ok(comp.includes('keine Heilversprechen'))
  assert.ok(comp.includes('Nur intern'))
})
