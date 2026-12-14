import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

// Vorschau /vorschau/wissen-mitmacher: noindex und Zugangstoken nur kurz im sessionStorage.
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const html = readFileSync(join(root, 'public/vorschau/wissen-mitmacher/index.html'), 'utf8')

test('wissen-mitmacher: noindex, nofollow im HTML', () => {
  assert.match(html, /<meta name="robots" content="noindex,\s*nofollow">/)
})

test('wissen-mitmacher: Token nicht mehr im localStorage ablegen', () => {
  assert.doesNotMatch(html, /localStorage\.setItem\(\s*(TOKEN_KEY|'btmm_wissen_access_token')/)
  assert.match(html, /sessionStorage\.setItem\(TOKEN_KEY/)
  assert.match(html, /localStorage\.removeItem\(TOKEN_KEY\)/)
})

function speicher() {
  const m = new Map()
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
  }
}

function lade(localStorage, sessionStorage, jetzt) {
  const start = html.indexOf('const TOKEN_KEY')
  const ende = html.indexOf('function token()')
  assert.ok(start > 0 && ende > start)
  const ctx = { localStorage, sessionStorage, Date: { now: () => jetzt }, JSON }
  vm.createContext(ctx)
  vm.runInContext(html.slice(start, ende) + '\nthis.g = gespeichertesToken; this.m = tokenMerken;', ctx)
  return ctx
}

test('wissen-mitmacher: Token liegt im sessionStorage mit Zeitstempel, altes localStorage wird geleert', () => {
  const ls = speicher()
  const ss = speicher()
  ls.setItem('btmm_wissen_access_token', 'altes-token-aus-localstorage')
  const ctx = lade(ls, ss, 1_000_000)
  assert.equal(ctx.g(), '')
  assert.equal(ls.getItem('btmm_wissen_access_token'), null)
  ctx.m('neues-token-mit-mehr-als-zwanzig-zeichen')
  assert.equal(ls.getItem('btmm_wissen_access_token'), null)
  assert.equal(ctx.g(), 'neues-token-mit-mehr-als-zwanzig-zeichen')
  const eintrag = JSON.parse(ss.getItem('btmm_wissen_access_token'))
  assert.equal(eintrag.zeit, 1_000_000)
})

test('wissen-mitmacher: Token läuft nach 12 Stunden ab', () => {
  const ss = speicher()
  const h = 60 * 60 * 1000
  lade(speicher(), ss, 0).m('token-mit-mehr-als-zwanzig-zeichen')
  assert.equal(lade(speicher(), ss, 11 * h).g(), 'token-mit-mehr-als-zwanzig-zeichen')
  assert.equal(lade(speicher(), ss, 13 * h).g(), '')
  assert.equal(ss.getItem('btmm_wissen_access_token'), null)
})

test('wissen-mitmacher: kaputter Eintrag wird verworfen', () => {
  const ss = speicher()
  ss.setItem('btmm_wissen_access_token', 'kein-json')
  assert.equal(lade(speicher(), ss, 0).g(), '')
})
