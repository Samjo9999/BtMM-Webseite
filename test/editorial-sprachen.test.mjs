import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')
const htmlRoot = join(root, 'content/editorial-html')
const locales = ['en', 'fr', 'es', 'pt', 'ru', 'zh', 'ja', 'hi', 'ar', 'bn']
const pages = readdirSync(htmlRoot).filter((name) => name.endsWith('.html'))

function h1Text(html) {
  const match = html.match(/<h1>([\s\S]*?)<\/h1>/)
  return match ? match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : ''
}

test('Einfach erklärt zeigt die 22 Kapitelvideos mit Poster, ohne Download und mit Urhebervermerk', () => {
  const html = readFileSync(join(htmlRoot, 'einfach-erklaert.html'), 'utf8')
  assert.match(html, /<h1>Einfach <em>erklärt<\/em><\/h1>/)
  assert.match(html, /Das Konzept in kurzen Videos/)
  assert.equal((html.match(/id="kapitel-\d+"/g) || []).length, 22)
  assert.doesNotMatch(html, /Kurzes Kapitel-Video in Produktion/)
  assert.doesNotMatch(html, /video\/lernpfad|LernVideo/)
  const videos = html.match(/<video [^>]*>/g) || []
  assert.equal(videos.length, 22)
  for (const v of videos) {
    assert.match(v, /preload="none"/)
    assert.match(v, /controlsList="nodownload"/)
    assert.match(v, /poster="\/video\/einfach-erklaert\/kapitel-\d{2}\.jpg"/)
  }
  assert.doesNotMatch(html, /<a [^>]*href="[^"]*\.mp4"/)
  assert.doesNotMatch(html, /\sdownload[\s>=]/)
  for (let n = 1; n <= 22; n++) {
    const nn = String(n).padStart(2, '0')
    assert.ok(existsSync(join(root, 'public/video/einfach-erklaert', 'kapitel-' + nn + '.mp4')), 'Video ' + nn)
    assert.ok(existsSync(join(root, 'public/video/einfach-erklaert', 'kapitel-' + nn + '.jpg')), 'Poster ' + nn)
  }
  assert.match(html, /© 2026 Johannes-Samuel Gartzke \(BtMM – Back to Meaning Maximization\)\. Alle Rechte vorbehalten\. Ansehen und Teilen des Links erwünscht\. Vervielfältigung, Bearbeitung oder kommerzielle Nutzung nur mit schriftlicher Zustimmung\./)
  const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')
  assert.match(nav, /href: '\/einfach-erklaert'/)
  const cfg = readFileSync(join(root, 'next.config.mjs'), 'utf8')
  assert.match(cfg, /source: '\/lernpfad', destination: '\/de\/einfach-erklaert'/)
  assert.match(cfg, /source: '\/:locale\/lernpfad', destination: '\/:locale\/einfach-erklaert'/)
})

test('Kontakt und Presse nennen die offiziellen Angaben und sind verlinkt', () => {
  const kontakt = readFileSync(join(htmlRoot, 'kontakt.html'), 'utf8')
  assert.match(kontakt, /kontakt@b-t-m-m\.com/)
  assert.match(kontakt, /0176 44453687/)
  assert.match(kontakt, /Hildastr\. 12/)
  assert.match(kontakt, /79102 Freiburg im Breisgau/)
  assert.match(kontakt, /href="\/de\/presse"/)
  const presse = readFileSync(join(htmlRoot, 'presse.html'), 'utf8')
  assert.match(presse, /href="\/press\/logo\.png"/)
  assert.match(presse, /href="\/audio\/hymne\.mp3"/)
  assert.match(presse, /presse@b-t-m-m\.com/)
  assert.match(presse, /noch nicht gegründet/)
  assert.match(presse, /sobald 3 Mitglieder da sind/)
  const footer = readFileSync(join(root, 'components/editorial/EditorialFooter.tsx'), 'utf8')
  assert.match(footer, /href=\{l\('\/kontakt'\)\}/)
  assert.match(footer, /href=\{l\('\/presse'\)\}/)
  const nav = readFileSync(join(root, 'lib/editorial-nav.ts'), 'utf8')
  assert.match(nav, /href: '\/kontakt'/)
  assert.match(nav, /href: '\/presse'/)
  for (const locale of locales) {
    for (const page of ['kontakt.html', 'presse.html']) {
      const local = readFileSync(join(htmlRoot, locale, page), 'utf8')
      assert.match(local, /presse@b-t-m-m\.com/, `${locale}/${page}`)
      assert.match(local, /Hildastr\. 12/, `${locale}/${page}`)
      assert.match(local, /0176 44453687|\/press\/logo\.png/, `${locale}/${page}`)
    }
    assert.match(readFileSync(join(htmlRoot, locale, 'kontakt.html'), 'utf8'), /0176 44453687/)
    assert.match(readFileSync(join(htmlRoot, locale, 'presse.html'), 'utf8'), /\/press\/logo\.png/)
    assert.match(readFileSync(join(htmlRoot, locale, 'presse.html'), 'utf8'), /\/audio\/hymne\.mp3/)
  }
})

test('Editorial-HTML und Meta sind in allen Nicht-Deutsch-Sprachen vorhanden', () => {
  assert.ok(pages.includes('einfach-erklaert.html'))
  assert.ok(pages.includes('index.html'))
  for (const locale of locales) {
    for (const page of pages) {
      const htmlPath = join(htmlRoot, locale, page)
      assert.equal(existsSync(htmlPath), true, `${locale}/${page} fehlt`)
      const local = readFileSync(htmlPath, 'utf8')
      const de = readFileSync(join(htmlRoot, page), 'utf8')
      assert.notEqual(local.trim(), de.trim(), `${locale}/${page} ist noch die deutsche Fassung`)
      assert.notEqual(h1Text(local), h1Text(de), `${locale}/${page} H1`)
      assert.doesNotMatch(local, /Wirtschaften auf <em>Augenhöhe<\/em>/, `${locale}/${page}`)
      const metaName = page.replace(/\.html$/, '.meta.json')
      const metaPath = join(htmlRoot, locale, metaName)
      assert.equal(existsSync(metaPath), true, `${locale}/${metaName} fehlt`)
      const meta = JSON.parse(readFileSync(metaPath, 'utf8'))
      const deMeta = JSON.parse(readFileSync(join(htmlRoot, metaName), 'utf8'))
      assert.equal(typeof meta.titel, 'string')
      assert.equal(typeof meta.beschreibung, 'string')
      assert.ok(meta.titel.trim().length > 8, `${locale}/${metaName} titel`)
      assert.ok(meta.beschreibung.trim().length > 40, `${locale}/${metaName} beschreibung`)
      assert.notEqual(meta.titel, deMeta.titel, `${locale}/${metaName} titel noch Deutsch`)
      assert.doesNotMatch(meta.beschreibung, /Papier und Tinte|Design-Notiz/)
    }
    const index = readFileSync(join(htmlRoot, locale, 'index.html'), 'utf8')
    assert.match(index, /<h1>[^<]*<em>[^<]+<\/em>/, `${locale} Hero-H1`)
    const einfach = readFileSync(join(htmlRoot, locale, 'einfach-erklaert.html'), 'utf8')
    assert.equal((einfach.match(/id="kapitel-\d+"/g) || []).length, 21, locale)
    assert.doesNotMatch(einfach, /Kurzes Kapitel-Video in Produktion|<video|video\/lernpfad/)
  }
})
