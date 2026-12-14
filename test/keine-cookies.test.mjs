import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Prüft: kein NEXT_LOCALE-Cookie mehr, DSE ohne Tür-KI- und OpenStreetMap-Abschnitt.
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const lies = (p) => readFileSync(join(root, p), 'utf8')

test('middleware.ts setzt localeCookie: false', () => {
  assert.match(lies('middleware.ts'), /localeCookie:\s*false/)
})

test('DSE: Cookies-Abschnitt sagt keine Cookies, kein Tracking, Schriften selbst gehostet', () => {
  const src = lies('app/[locale]/(seiten)/impressum/page.tsx')
  const a = src.indexOf('<h4>Cookies</h4>')
  const abschnitt = src.slice(a, src.indexOf('<h4>Server-Log-Dateien</h4>'))
  assert.ok(a > 0)
  assert.match(abschnitt, /setzt keine Cookies/)
  assert.match(abschnitt, /kein Tracking/)
  assert.match(abschnitt, /selbst gehostet/)
  assert.doesNotMatch(abschnitt, /Sprachpräferenz/)
})

test('DSE: kein OpenStreetMap-/Leaflet- und kein Tür-KI-Abschnitt mehr', () => {
  const src = lies('app/[locale]/(seiten)/impressum/page.tsx')
  assert.doesNotMatch(src, /OpenStreetMap/)
  assert.doesNotMatch(src, /Gesprächs-KI auf der Eingangsseite/)
})

test('DSE: neuer Supabase-Abschnitt für Angebote und Bewertungen nennt Region und SCC', () => {
  const src = lies('app/[locale]/(seiten)/impressum/page.tsx')
  const a = src.indexOf('<h4>Supabase beim Laden von Angeboten und Bewertungen</h4>')
  assert.ok(a > 0)
  const abschnitt = src.slice(a, src.indexOf('<h4>Wissens-Assistent', a)).replace(/\s+/g, ' ')
  for (const muss of ['Supabase Pte. Ltd.', 'Art. 28 DSGVO', 'IP-Adresse', 'Art. 6 Abs. 1 lit. f DSGVO', 'eu-central-1', 'Frankfurt', 'Standardvertragsklauseln', 'Vertragspartner ist Supabase Pte. Ltd.', 'Art. 46 Abs. 2 lit. c DSGVO', 'höchstens 7 Tage']) {
    assert.ok(abschnitt.includes(muss), muss)
  }
})

// Produktions-Build: nur wenn KEINE_COOKIES_BUILD=1 gesetzt ist (npm run test:keine-cookies baut vorher).
const PORT = Number(process.env.KEINE_COOKIES_PORT || 3123)
const BASIS = `http://127.0.0.1:${PORT}`

async function warteAufServer(kind, ms = 60000) {
  const ende = Date.now() + ms
  while (Date.now() < ende) {
    if (kind.exitCode !== null) throw new Error('next start beendet: ' + kind.exitCode)
    try {
      const r = await fetch(BASIS + '/de', { redirect: 'manual' })
      if (r.status < 500) return
    } catch {}
    await new Promise((f) => setTimeout(f, 500))
  }
  throw new Error('next start nicht erreichbar')
}

test('Produktions-Build: kein Set-Cookie auf /, Sprachseiten und Impressum', { skip: process.env.KEINE_COOKIES_BUILD !== '1' }, async () => {
  assert.ok(existsSync(join(root, '.next/BUILD_ID')), 'erst npm run build')
  const kind = spawn(join(root, 'node_modules/.bin/next'), ['start', '-p', String(PORT)], { cwd: root, stdio: 'ignore' })
  try {
    await warteAufServer(kind)
    for (const pfad of ['/', '/de', '/en', '/fr', '/de/impressum', '/en/impressum']) {
      for (const sprache of ['en-US', 'de-DE', 'fr-FR']) {
        const r = await fetch(BASIS + pfad, { redirect: 'manual', headers: { 'Accept-Language': sprache } })
        assert.equal(r.headers.get('set-cookie'), null, `${pfad} (${sprache}) setzt Cookie`)
        assert.ok(r.status < 400, `${pfad}: Status ${r.status}`)
      }
    }
    // Sprachwahl über den URL-Pfad bleibt erhalten.
    const wurzel = await fetch(BASIS + '/', { redirect: 'manual', headers: { 'Accept-Language': 'en-US' } })
    assert.equal(wurzel.status, 307)
    assert.match(wurzel.headers.get('location') || '', /\/de$/)
    for (const [pfad, lang] of [['/de', 'de'], ['/en', 'en'], ['/fr', 'fr']]) {
      const html = await (await fetch(BASIS + pfad, { headers: { 'Accept-Language': 'en-US' } })).text()
      assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`), pfad)
    }
    const tuer = await fetch(BASIS + '/tuer', { redirect: 'manual' })
    assert.ok([307, 308].includes(tuer.status), '/tuer Status ' + tuer.status)
    assert.match(tuer.headers.get('location') || '', /\/de\/btmm-ki$/)
  } finally {
    kind.kill('SIGTERM')
  }
})
