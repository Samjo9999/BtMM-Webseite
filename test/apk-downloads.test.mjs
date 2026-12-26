import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const deApp = readFileSync(join(root, 'content/editorial-html/app.html'), 'utf8')
const enApp = readFileSync(join(root, 'content/editorial-html/en/app.html'), 'utf8')
const index = readFileSync(join(root, 'content/editorial-html/index.html'), 'utf8')

const apkFiles = [
  'BtMM-Allkreis.apk',
  'BtMM-Mittelpfad-75.apk',
  'BtMM-Taktwelle.apk',
  'BtMM-Wahrer-Preis.apk',
  'BtMM-Energiemanager.apk',
  'BtMM-Zehnfinger-Trainer.apk',
  'BtMM-Kronenhorn.apk',
  'BtMM-POS.apk',
  'BtMM-Space-Ride.apk',
]

test('APKs heißen nach App-Namen, nicht app-debug.apk als Download', () => {
  for (const file of apkFiles) {
    assert.ok(deApp.includes(file), file)
    assert.ok(enApp.includes(file), file)
  }
  assert.ok(!deApp.includes('/app-debug.apk'), 'kein app-debug.apk-Downloadlink')
  assert.ok(deApp.includes('id="apk-downloads"'))
  assert.ok(deApp.includes('SHA-256:'))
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

test('POS intern und Space-Ride-APK ehrlich noch nicht verfügbar', () => {
  assert.ok(deApp.includes('nur intern, kein öffentlicher Download'))
  assert.ok(!deApp.includes('btmm-pos/releases/download'), 'kein öffentlicher POS-Link')
  assert.ok(deApp.includes('Android-APK ist noch nicht verfügbar'))
})

test('Mittelpfad-APK liegt auf der Webseite, Prüfsumme und Links stimmen', async () => {
  const { createHash } = await import('node:crypto')
  const datei = 'downloads/BtMM-Mittelpfad-75.apk'
  const summe = createHash('sha256').update(readFileSync(join(root, 'public', datei))).digest('hex')
  for (const html of [deApp, enApp]) {
    assert.ok(html.includes(`href="/${datei}"`))
    assert.ok(html.includes(summe))
    assert.ok(!html.includes('soultrack-launcher/releases'))
  }
  const seite = readFileSync(join(root, 'app/[locale]/(seiten)/mittelpfad/page.tsx'), 'utf8')
  assert.ok(seite.includes(`href="/${datei}"`))
})
