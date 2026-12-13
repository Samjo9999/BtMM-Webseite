import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const start = readFileSync(join(root, 'app/[locale]/(seiten)/page.tsx'), 'utf8')
const indexHtml = readFileSync(join(root, 'content/editorial-html/index.html'), 'utf8')

test('Startseite zuerst: keine Umleitung durch die KI-Tür', () => {
  assert.doesNotMatch(start, /TuerWeiche/)
  assert.equal(existsSync(join(root, 'components/btmm/TuerWeiche.tsx')), false)
  assert.doesNotMatch(start, /location\.replace\('\/tuer/)
})

test('Hero-Slogan Wirtschaften auf Augenhöhe im Editorial-Inhalt und messages', () => {
  assert.match(indexHtml, /<h1>Wirtschaften auf <em>Augenhöhe<\/em><\/h1>/)
  assert.match(indexHtml, /\/btmm-ki/)
  assert.doesNotMatch(indexHtml, /tuer\/index\.html/)
  const de = JSON.parse(readFileSync(join(root, 'messages/de/home.json'), 'utf8'))
  assert.equal(de.hero.sloganH1, 'Wirtschaften auf Augenhöhe')
  assert.equal(de.meta.titel, 'BtMM – Wirtschaften auf Augenhöhe')
  assert.equal(de.hero.sloganEm, 'Back to Meaning Maximization')
  assert.doesNotMatch(indexHtml, /Die Wirtschaft der Zukunft/)
  assert.doesNotMatch(indexHtml, /Wirtschaften auf Augenhöhe: wie ein Ökosystem/)
  if (de.start) assert.equal(de.start.h1, 'Wirtschaften auf Augenhöhe')
})

test('Startseite nutzt Editorial-Fusion (kein alter klar-hero Block)', () => {
  assert.match(start, /EditorialPage|editorial/)
  assert.doesNotMatch(start, /klar-hero|INFINITY LOOP|LernVideoBlock/)
})

test('editorial.json existiert in allen 11 Sprachen mit gleichen Schlüsseln', () => {
  const locs = ['de', 'en', 'fr', 'es', 'pt', 'ru', 'zh', 'ja', 'hi', 'bn', 'ar']
  const keys = (o, p = '') =>
    Object.entries(o).flatMap(([k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`],
    )
  const de = keys(JSON.parse(readFileSync(join(root, 'messages/de/editorial.json'), 'utf8'))).sort()
  for (const loc of locs) {
    const path = join(root, 'messages', loc, 'editorial.json')
    assert.equal(existsSync(path), true, `${loc}/editorial.json fehlt`)
    const k = keys(JSON.parse(readFileSync(path, 'utf8'))).sort()
    assert.deepEqual(k, de, `${loc}/editorial.json`)
  }
})

test('common.json: gleiche Schlüssel in allen 11 Sprachen', () => {
  const locs = ['de', 'en', 'fr', 'es', 'pt', 'ru', 'zh', 'ja', 'hi', 'bn', 'ar']
  const keys = (o, p = '') =>
    Object.entries(o).flatMap(([k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`],
    )
  const de = keys(JSON.parse(readFileSync(join(root, 'messages/de/common.json'), 'utf8'))).sort()
  for (const loc of locs) {
    const k = keys(JSON.parse(readFileSync(join(root, 'messages', loc, 'common.json'), 'utf8'))).sort()
    assert.deepEqual(k, de, `${loc}/common.json`)
  }
})

test('alter Teaser „teilen, was allein teuer ist“ nicht mehr in messages/app/lib', () => {
  const treffer = []
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name)
      const st = statSync(p)
      if (st.isDirectory()) walk(p)
      else {
        const s = readFileSync(p, 'utf8')
        if (s.includes('Teilen, was allein teuer ist') || s.includes('teilen, was allein teuer ist')) {
          treffer.push(p.slice(root.length + 1))
        }
      }
    }
  }
  for (const folder of ['messages', 'app', 'lib']) walk(join(root, folder))
  assert.deepEqual(treffer, [])
})
