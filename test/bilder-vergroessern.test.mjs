// Großansicht (Samjo 29.12.2026): alle Bilder anklickbar, runde Ecken, Fotograf unten rechts im Bild.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const lies = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8')

test('die Großansicht sitzt im Layout und hat runde Ecken, der Fotograf steht unten rechts', () => {
  assert.match(lies('app/[locale]/layout.tsx'), /<BildAnsicht urheber=\{BILD_URHEBER\} privat=\{BILD_PRIVAT\} \/>/)
  const css = lies('app/editorial.css')
  assert.match(css, /\.bild-flaeche\{[^}]*border-radius:20px/)
  assert.match(css, /\.bild-foto\{position:absolute;right:12px;bottom:12px/)
})

test('das Hintergrundbild jeder Mittelpfad-Seite ist anklickbar', () => {
  assert.match(lies('app/[locale]/(seiten)/mittelpfad/page.tsx'), /data-bild=\{MITTELPFAD_BILD\}/)
  assert.match(lies('components/software/MittelpfadKopf.tsx'), /data-bild=\{MITTELPFAD_BILD\}/)
})

test('jedes Website-Foto mit bekanntem Fotografen hat Name und Quelle für die Großansicht', () => {
  const d = JSON.parse(lies('data/bildnachweise.json'))
  for (const e of d.eigene.filter((x) => x.hinweis.startsWith('Foto: '))) {
    assert.ok(e.fotograf && e.hinweis.includes(e.fotograf), e.datei)
    assert.match(e.quelle, /^https:\/\//, e.datei)
  }
})

test('alle Sprachen haben die Texte der Großansicht', () => {
  for (const l of readdirSync(new URL('../messages', import.meta.url)).filter((n) => !n.endsWith('.json'))) {
    const { ui } = JSON.parse(lies(`messages/${l}/common.json`))
    for (const k of ['bild_foto', 'bild_privat', 'bild_schliessen', 'bild_groesser', 'bild_kleiner']) assert.ok(ui[k], `${l}: ${k}`)
  }
})
