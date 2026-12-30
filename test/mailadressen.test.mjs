import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const erlaubt = new Set(Object.values(JSON.parse(readFileSync(join(root, 'data/mailadressen.json'), 'utf8'))))
// Eigenes Postfach: Empfänger des Formulars und Wortlaut der Einwilligung. noreply: nur Absender.
const ausnahmen = {
  'app/api/contact/route.ts': ['office@b-t-m-m.com', 'noreply@b-t-m-m.com'],
  'messages/interesse.json': ['office@b-t-m-m.com'],
}

function dateien(ordner) {
  return readdirSync(join(root, ordner), { withFileTypes: true }).flatMap((e) => {
    const p = `${ordner}/${e.name}`
    return e.isDirectory() ? dateien(p) : /\.(tsx?|json|html)$/.test(e.name) ? [p] : []
  })
}

test('Texte nennen nur Adressen aus data/mailadressen.json', () => {
  for (const datei of ['app', 'components', 'lib', 'messages', 'content/editorial-html'].flatMap(dateien)) {
    const funde = readFileSync(join(root, datei), 'utf8').match(/[a-z0-9.+-]+@b-t-m-m\.com/gi) ?? []
    for (const adresse of funde) {
      assert.ok(erlaubt.has(adresse) || ausnahmen[datei]?.includes(adresse), `${datei}: ${adresse}`)
    }
  }
})

test('Code nimmt die Adressen aus lib/mail.ts statt sie auszuschreiben', () => {
  for (const datei of ['app', 'components', 'lib'].flatMap(dateien).filter((d) => !(d in ausnahmen))) {
    assert.doesNotMatch(readFileSync(join(root, datei), 'utf8'), /[a-z0-9.+-]+@b-t-m-m\.com/i, datei)
  }
})
