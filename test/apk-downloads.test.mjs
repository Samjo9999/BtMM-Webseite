import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const deApp = readFileSync(join(root, 'content/editorial-html/app.html'), 'utf8')
const enApp = readFileSync(join(root, 'content/editorial-html/en/app.html'), 'utf8')
const index = readFileSync(join(root, 'content/editorial-html/index.html'), 'utf8')

// Neueste Version jeder App. Die Versionsnummer steht immer im Dateinamen.
const apkFiles = [
  'Allkreis-1.0.111.apk',
  'Mittelpfad-1.0.103.apk',
  'Taktwelle-1.0.112.apk',
  'Wahrer-Preis-1.0.113.apk',
  'Energiemanager-0.2.12.apk',
  'Zehnfinger-Trainer-1.0.114.apk',
  'Kronenhorn-1.2.70.apk',
]
const sha256 = (daten) => createHash('sha256').update(daten).digest('hex')
const sprachen = ['ar', 'bn', 'en', 'es', 'fr', 'hi', 'ja', 'pt', 'ru', 'zh']
const alleSeiten = [deApp, ...sprachen.map((s) => readFileSync(join(root, `content/editorial-html/${s}/app.html`), 'utf8'))]

test('APKs liegen mit Version im Dateinamen auf der Webseite, Links und Prüfsummen stimmen in allen Sprachen', () => {
  for (const file of apkFiles) {
    const summe = sha256(readFileSync(join(root, 'public/downloads', file)))
    for (const html of alleSeiten) {
      assert.ok(html.includes(`href="/downloads/${file}" download="${file}"`), file)
      assert.ok(html.includes(summe), `Prüfsumme ${file}`)
    }
  }
  for (const html of alleSeiten) {
    assert.ok(html.includes('id="apk-downloads"'))
    assert.ok(!html.includes('github.com/Samjo9999'), 'kein Download aus privatem Repo')
    assert.ok(!html.includes('/app-debug.apk'), 'kein app-debug.apk-Downloadlink')
  }
  const liegen = readdirSync(join(root, 'public/downloads')).filter((f) => f.endsWith('.apk')).sort()
  assert.deepEqual(liegen, [...apkFiles].sort(), 'nur die neueste Version je App')
})

test('Allkreis ist die Universe App, Einladungscode bleibt', () => {
  assert.ok(deApp.includes('Allkreis ist die Universe App'))
  assert.ok(deApp.includes('Der Einladungscode bei Allkreis bleibt'))
  assert.ok(deApp.includes('Login in Allkreis'))
  assert.ok(enApp.includes('Allkreis is the Universe app'))
  assert.ok(enApp.includes('invitation code for Allkreis stays'))
})

test('Login-Button auf der Startseite führt in Allkreis', () => {
  assert.ok(index.includes('href="https://app.b-t-m-m.com/">Login in Allkreis</a>'))
})

test('POS bleibt intern', () => {
  assert.ok(deApp.includes('Nur intern, kein öffentlicher Download'))
  for (const html of alleSeiten) assert.ok(!/href="[^"]*POS[^"]*\.apk"/i.test(html), 'kein öffentlicher POS-Link')
})

test('Space-Ride-APK ist verlinkt, Prüfsumme stimmt', () => {
  const quelle = readFileSync(join(root, 'app/[locale]/(seiten)/space-ride/download-apk/apk-data.ts'), 'utf8')
  const base64 = [...quelle.slice(quelle.indexOf('=')).matchAll(/'([A-Za-z0-9+/=]+)'/g)].map((m) => m[1]).join('')
  const summe = sha256(Buffer.from(base64, 'base64'))
  for (const html of alleSeiten) {
    assert.match(html, /href="\/(de|en)\/space-ride\/download-apk" download="Space-Ride-0\.1\.4\.apk"/)
    assert.ok(html.includes(summe))
  }
})

test('Mittelpfad-Seite und alte Links führen zur neuesten APK', () => {
  const seite = readFileSync(join(root, 'app/[locale]/(seiten)/mittelpfad/page.tsx'), 'utf8')
  const next = readFileSync(join(root, 'next.config.mjs'), 'utf8')
  assert.ok(seite.includes('href="/downloads/Mittelpfad-1.0.103.apk"'))
  for (const alt of ['Mittelspur', 'Mittelpfad']) {
    assert.ok(next.includes(`source: '/downloads/BtMM-${alt}-:version.apk', destination: '/downloads/Mittelpfad-1.0.103.apk'`), alt)
  }
})
