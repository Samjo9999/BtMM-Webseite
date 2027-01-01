// Hält die APKs auf der Webseite aktuell. Läuft einmal am Tag gegen 5:00 Uhr (deutsche Zeit).
//
//   node scripts/apks-aktualisieren.mjs pruefen   zeigt nur, was zu tun wäre
//   node scripts/apks-aktualisieren.mjs bauen     startet fehlende Bauten auf dem Hauptzweig und wartet darauf
//   node scripts/apks-aktualisieren.mjs holen     lädt neue APKs und trägt Version, Datum, Größe und Prüfsumme ein
//
// Braucht `gh` mit Zugriff auf die App-Repos. Regeln:
// - Nur Bauten aus dem Hauptzweig. Test-APKs aus anderen Zweigen kommen nie auf die Webseite.
// - Stammt die APK auf der Webseite aus einem Zweig, der noch nicht im Hauptzweig ist, bleibt sie stehen:
//   Ein Bau aus dem Hauptzweig hätte eine höhere Nummer, aber weniger Funktionen. Nach dem Merge
//   (mit Merge-Commit, nicht als Squash) läuft die App von selbst wieder mit.
// - Gebaut wird nur, wenn sich seit der letzten APK etwas geändert hat, das in der APK steckt.
// - POS bleibt intern. Space Ride hat noch keinen automatischen APK-Bau und fehlt deshalb hier.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..')
const downloads = join(root, 'public/downloads')
const nichtInApk = /\.md$|^(docs|test|tests|design|\.github)\//
const launcher = (name, app) => ({
  name, repo: 'btmm-allkreis-launcher', zweig: 'main', workflow: 'launcher-apk.yml',
  tag: `${app}-android-`, eingaben: { app },
  relevant: (f) => f.startsWith('capacitor-launcher-template/')
    && !/\.md$|\/test\/|\/scripts\/smoke-/.test(f)
    && (!f.startsWith('capacitor-launcher-template/apps/') || f.startsWith(`capacitor-launcher-template/apps/${app}/`)),
})
const eigene = (name, repo, zweig, workflow, tag) => ({ name, repo, zweig, workflow, tag, eingaben: {}, relevant: (f) => !nichtInApk.test(f) })

export const APPS = [
  launcher('Allkreis', 'btmm-app'),
  eigene('Mittelpfad', 'btmm-soultrack-launcher', 'master', 'android-apk.yml', 'android-'),
  launcher('Taktwelle', 'pulsewave'),
  launcher('Wahrer-Preis', 'true-cost-scanner'),
  { ...eigene('Energiemanager', 'btmm-energiemanager-app', 'main', 'android-apk.yml', 'energiemanager-android-'), relevant: (f) => /^(android|public)\//.test(f) },
  launcher('Zehnfinger-Trainer', 'zehnfinger-trainer'),
  eigene('Kronenhorn', 'btmm-kronenhorn-app', 'main', 'android-build.yml', 'android-'),
]

const gh = (...args) => execFileSync('gh', ['api', ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
const api = (pfad) => JSON.parse(gh(`repos/samjo9999/${pfad}`))
const warte = (s) => new Promise((r) => setTimeout(r, s * 1000))
const laeufe = (app) => api(`${app.repo}/actions/workflows/${app.workflow}/runs?branch=${app.zweig}&per_page=100`).workflow_runs
  .filter((l) => l.event !== 'pull_request')

/** Neueste APK, die nachweislich aus dem Hauptzweig gebaut wurde. */
export function neuesteAusHauptzweig(app, releases, runs) {
  const gut = new Map(runs.filter((l) => l.head_branch === app.zweig && l.event !== 'pull_request' && l.conclusion === 'success').map((l) => [l.run_number, l]))
  return releases
    .filter((r) => !r.draft && r.tag_name.startsWith(app.tag))
    .map((r) => ({ lauf: gut.get(Number(r.tag_name.slice(app.tag.length))), datum: r.published_at, datei: r.assets.find((a) => a.name.startsWith(`${app.name}-`) && a.name.endsWith('.apk')) }))
    .filter((r) => r.lauf && r.datei)
    .sort((a, b) => b.lauf.run_number - a.lauf.run_number)[0]
}

/** Steckt der Stand der APK auf der Webseite im Hauptzweig? `status` kommt aus dem GitHub-Vergleich APK...Hauptzweig. */
export const steckt = (status) => status === 'ahead' || status === 'identical'

function onlineImHauptzweig(app, online, haupt) {
  const nr = Number(online.match(/(\d+)\.apk$/)[1])
  if (haupt.some((l) => l.run_number === nr && l.conclusion === 'success')) return true
  for (let seite = 1; seite <= 10; seite++) {
    const runs = api(`${app.repo}/actions/workflows/${app.workflow}/runs?per_page=100&page=${seite}`).workflow_runs
    const lauf = runs.find((l) => l.run_number === nr)
    if (lauf) return steckt(api(`${app.repo}/compare/${lauf.head_sha}...${app.zweig}`).status)
    if (runs.length < 100) break
  }
  throw new Error(`${app.name}: Herkunft von ${online} nicht gefunden`)
}

function stand(app) {
  const haupt = laeufe(app)
  const neu = neuesteAusHauptzweig(app, api(`${app.repo}/releases?per_page=100`), haupt)
  if (!neu) throw new Error(`${app.name}: keine APK aus ${app.zweig} gefunden`)
  const vergleich = api(`${app.repo}/compare/${neu.lauf.head_sha}...${app.zweig}`)
  // GitHub nennt höchstens 300 Dateien. Dann lieber einmal zu viel bauen.
  const geaendert = vergleich.files.length >= 300 || vergleich.files.some((f) => app.relevant(f.filename))
  const online = readdirSync(downloads).find((f) => f.startsWith(`${app.name}-`) && f.endsWith('.apk'))
  if (!online) throw new Error(`${app.name}: keine APK in public/downloads`)
  return { ...neu, geaendert, online, gesperrt: !onlineImHauptzweig(app, online, haupt) }
}

async function baue(app) {
  const vorher = Math.max(0, ...laeufe(app).map((l) => l.run_number))
  const felder = Object.entries(app.eingaben).flatMap(([k, v]) => ['-f', `inputs[${k}]=${v}`])
  gh('-X', 'POST', `repos/samjo9999/${app.repo}/actions/workflows/${app.workflow}/dispatches`, '-f', `ref=${app.zweig}`, ...felder)
  for (let i = 0; i < 80; i++) {
    await warte(15)
    const lauf = laeufe(app).find((l) => l.run_number > vorher && l.event === 'workflow_dispatch')
    if (lauf?.status === 'completed') {
      if (lauf.conclusion !== 'success') throw new Error(`${app.name}: Bau fehlgeschlagen, ${lauf.html_url}`)
      return console.log(`${app.name}: gebaut (Lauf ${lauf.run_number})`)
    }
  }
  throw new Error(`${app.name}: Bau nach 20 Minuten nicht fertig`)
}

/** Ist die Version neuer als die auf der Webseite? Eine von Hand veröffentlichte neuere APK bleibt stehen. */
export function istNeuer(neu, online) {
  const teile = (datei) => datei.match(/(\d+(?:\.\d+)*)\.apk$/)[1].split('.').map(Number)
  const [a, b] = [teile(neu), teile(online)]
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0)
  }
  return false
}

/** Größe wie auf der Seite: 4,2 MB auf Deutsch, 4.2 MB in den anderen Sprachen. */
export function groesse(bytes, deutsch) {
  if (bytes < 1e6) return `${Math.round(bytes / 1000)} KB`
  const mb = (bytes / 1e6).toFixed(1)
  return `${deutsch ? mb.replace('.', ',') : mb} MB`
}

/** Tauscht in einer Sprachseite genau die Karte dieser App aus. */
export function karteTauschen(html, alt, neu, deutsch) {
  let treffer = 0
  const ergebnis = html.split('\n').map((zeile) => {
    if (!zeile.includes(`href="/downloads/${alt}"`)) return zeile
    treffer++
    const fertig = zeile.replaceAll(alt, neu.datei)
      .replace(/(<p>Version )[\d.]+ · \d\d\.\d\d\.\d{4} · [\d.,]+ [KM]B/, `$1${neu.version} · ${neu.datum} · ${groesse(neu.bytes, deutsch)}`)
      .replace(/SHA-256: [0-9a-f]{64}/, `SHA-256: ${neu.summe}`)
    if (!fertig.includes(`Version ${neu.version} · ${neu.datum}`) || !fertig.includes(neu.summe)) throw new Error(`${neu.datei}: Karte hat eine unbekannte Form`)
    return fertig
  }).join('\n')
  if (treffer !== 1) throw new Error(`${alt}: ${treffer} Karten gefunden, erwartet 1`)
  return ergebnis
}

function hole(app, s) {
  const daten = execFileSync('gh', ['api', '-H', 'Accept: application/octet-stream', `repos/samjo9999/${app.repo}/releases/assets/${s.datei.id}`], { maxBuffer: 200 * 1024 * 1024 })
  const summe = createHash('sha256').update(daten).digest('hex')
  if (daten.length !== s.datei.size || (s.datei.digest && s.datei.digest !== `sha256:${summe}`)) throw new Error(`${app.name}: Download unvollständig`)
  const neu = {
    datei: s.datei.name, version: s.datei.name.slice(app.name.length + 1, -4), bytes: daten.length, summe,
    datum: new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(s.datum)),
  }
  const seiten = ['', ...readdirSync(join(root, 'content/editorial-html'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)]
    .map((sprache) => ({ sprache, pfad: join(root, 'content/editorial-html', sprache, 'app.html') }))
    .filter(({ sprache }) => sprache === '' || /^[a-z]{2}$/.test(sprache))
  // Erst alles berechnen, dann schreiben: Bei einem Fehler bleibt die App unverändert.
  const aenderungen = seiten.map(({ sprache, pfad }) => [pfad, karteTauschen(readFileSync(pfad, 'utf8'), s.online, neu, sprache === '')])
  for (const datei of ['test/apk-downloads.test.mjs', 'next.config.mjs', 'app/[locale]/(seiten)/mittelpfad/page.tsx']) {
    aenderungen.push([join(root, datei), readFileSync(join(root, datei), 'utf8').replaceAll(s.online, neu.datei)
      .replaceAll(`Android, Version ${s.online.slice(app.name.length + 1, -4)}<`, `Android, Version ${neu.version}<`)])
  }
  writeFileSync(join(downloads, neu.datei), daten)
  rmSync(join(downloads, s.online))
  for (const [pfad, text] of aenderungen) writeFileSync(pfad, text)
  console.log(`${app.name}: ${s.online} -> ${neu.datei}`)
}

async function main(modus) {
  if (!['pruefen', 'bauen', 'holen'].includes(modus)) throw new Error('Aufruf: pruefen, bauen oder holen')
  let fehler = 0
  const versuche = async (app, arbeit) => {
    try { await arbeit() } catch (e) { fehler++; console.error(`FEHLER ${app.name}: ${e.stderr || e.message}`) }
  }
  // Je Repo nacheinander: Bauten im selben Launcher-Repo brechen sich sonst gegenseitig ab.
  const repos = Object.values(Object.groupBy(APPS, (a) => a.repo))
  await Promise.all(repos.map(async (apps) => {
    for (const app of apps) await versuche(app, async () => {
      const s = stand(app)
      if (s.gesperrt) return console.log(`${app.name}: ${s.online} bleibt stehen, ihr Zweig ist noch nicht in ${app.zweig}`)
      if (modus === 'pruefen') console.log(`${app.name}: online ${s.online}, neueste ${s.datei.name}, ${s.geaendert ? 'neuer Bau nötig' : 'kein Bau nötig'}`)
      if (modus === 'bauen' && s.geaendert) await baue(app)
      if (modus === 'holen' && istNeuer(s.datei.name, s.online)) hole(app, s)
    })
  }))
  if (fehler) process.exitCode = 1
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main(process.argv[2])
