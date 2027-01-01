import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { APPS, groesse, istNeuer, karteTauschen, neuesteAusHauptzweig, steckt } from '../scripts/apks-aktualisieren.mjs'

const root = join(import.meta.dirname, '..')
const app = APPS.find((a) => a.name === 'Mittelpfad')
const release = (nr) => ({ tag_name: `android-${nr}`, published_at: '2026-12-31T04:00:00Z', assets: [{ name: `Mittelpfad-1.0.${nr}.apk` }] })
const lauf = (run_number, head_branch, conclusion = 'success', event = 'push') => ({ run_number, head_branch, conclusion, event })

test('Test-APKs aus anderen Zweigen kommen nicht auf die Webseite', () => {
  const neu = neuesteAusHauptzweig(app, [release(130), release(103), release(98)],
    [lauf(130, 'test/taegliche-ziele-apk', 'success', 'workflow_dispatch'), lauf(103, 'master'), lauf(98, 'master')])
  assert.equal(neu.datei.name, 'Mittelpfad-1.0.103.apk')
})

test('Fehlgeschlagene Bauten zählen nicht', () => {
  assert.equal(neuesteAusHauptzweig(app, [release(140)], [lauf(140, 'master', 'failure')]), undefined)
})

test('POS ist nicht dabei', () => assert.ok(!APPS.some((a) => /pos/i.test(a.name))))

test('Karte tauschen ändert nur die eine App', () => {
  const html = readFileSync(join(root, 'content/editorial-html/app.html'), 'utf8')
  const alt = html.match(/download="(Allkreis-[\d.]+\.apk)"/)[1]
  const neu = { datei: 'Allkreis-9.9.9.apk', version: '9.9.9', datum: '01.01.2027', bytes: 4_249_999, summe: 'a'.repeat(64) }
  const danach = karteTauschen(html, alt, neu, true)
  assert.ok(danach.includes('<p>Version 9.9.9 · 01.01.2027 · 4,2 MB<br>Die Universe App.'))
  assert.ok(!danach.includes(alt))
  const vorher = html.split('\n')
  assert.equal(danach.split('\n').filter((z, i) => z !== vorher[i]).length, 1)
})

test('Größe je Sprache', () => {
  assert.equal(groesse(16207866, true), '16,2 MB')
  assert.equal(groesse(16207866, false), '16.2 MB')
  assert.equal(groesse(112393, true), '112 KB')
})

test('Eine ältere APK ersetzt nie eine neuere auf der Webseite', () => {
  assert.equal(istNeuer('Mittelpfad-1.0.103.apk', 'Mittelpfad-1.0.132.apk'), false)
  assert.equal(istNeuer('Mittelpfad-1.0.132.apk', 'Mittelpfad-1.0.132.apk'), false)
  assert.equal(istNeuer('Mittelpfad-1.0.133.apk', 'Mittelpfad-1.0.132.apk'), true)
  assert.equal(istNeuer('Kronenhorn-1.10.0.apk', 'Kronenhorn-1.9.9.apk'), true)
})

test('APK aus einem nicht übernommenen Zweig gilt nicht als Stand des Hauptzweigs', () => {
  assert.equal(steckt('behind'), false)
  assert.equal(steckt('diverged'), false)
  assert.equal(steckt('ahead'), true)
  assert.equal(steckt('identical'), true)
})
