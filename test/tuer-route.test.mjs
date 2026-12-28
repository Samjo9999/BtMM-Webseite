import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function matcherMuster() {
  const src = readFileSync(join(root, 'middleware.ts'), 'utf8')
  const found = [...src.matchAll(/matcher:\s*\[[^\]]*?'([^']+)'/gs)]
  assert.equal(found.length, 1, 'genau ein Middleware-Matcher erwartet')
  return found[0][1]
}

/** Next.js-path-to-regexp für diesen Matcher: Anfangs-Lookahead plus Rest der URL. */
function localeMiddlewareGreift(pathname) {
  const raw = matcherMuster()
  const pattern = Function(`return '${raw}'`)()
  return new RegExp(`^${pattern}$`).test(pathname)
}

function redirectsAus(datei) {
  const pfad = join(root, datei)
  if (datei.endsWith('.json')) {
    const data = JSON.parse(readFileSync(pfad, 'utf8'))
    // vercel.json nutzt rewrites; wir prüfen destination btmm-ki
    return [...(data.rewrites || []), ...(data.redirects || [])]
  }
  const src = readFileSync(pfad, 'utf8')
  const paare = []
  const re = /source:\s*['"]([^'"]+)['"][\s\S]*?destination:\s*['"]([^'"]+)['"]/g
  let m
  while ((m = re.exec(src))) paare.push({ source: m[1], destination: m[2] })
  return paare
}

test('Locale-Middleware lässt /tuer-Assets aus; /tuer leitet auf BtMM-KI', () => {
  assert.match(matcherMuster(), /vorschau\|tuer|tuer\|vorschau/)

  for (const pfad of ['/tuer', '/tuer/', '/tuer/index.html', '/tuer/tuer.css', '/vorschau/foo', '/api/contact', '/favicon.ico']) {
    assert.equal(localeMiddlewareGreift(pfad), false, `Middleware darf ${pfad} nicht greifen`)
  }
  for (const pfad of ['/', '/de', '/de/faq', '/en', '/de/btmm-ki']) {
    assert.equal(localeMiddlewareGreift(pfad), true, `Middleware soll ${pfad} greifen`)
  }

  const next = redirectsAus('next.config.mjs')
  const tuerZiele = next.filter((r) => r.source === '/tuer' || r.source === '/tuer/')
  assert.ok(tuerZiele.length >= 2)
  for (const r of tuerZiele) {
    assert.match(r.destination, /btmm-ki/)
  }

  const vercel = redirectsAus('vercel.json')
  for (const r of vercel.filter((r) => r.source === '/tuer' || r.source === '/tuer/')) {
    assert.match(r.destination, /btmm-ki/)
  }

  // Startseite verweist auf integrierte BtMM-KI, nicht mehr auf /tuer
  const indexHtml = readFileSync(join(root, 'content/editorial-html/index.html'), 'utf8')
  assert.match(indexHtml, /\/btmm-ki/)
  assert.doesNotMatch(indexHtml, /tuer\/index\.html/)
})
