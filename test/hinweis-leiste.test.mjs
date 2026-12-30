// Hinweisleiste: ein Streifen, Shop intern, Back to Balance extern, Slogan fest.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const lese = (rel) => fs.readFileSync(path.join(root, rel), 'utf8')

const LOCALES = ['de', 'en', 'fr', 'es', 'pt', 'ru', 'zh', 'ja', 'hi', 'ar', 'bn']
const SCHLUESSEL = [
  'region',
  'shopName',
  'shopProdukt',
  'shopSlogan',
  'shopLink',
  'balanceName',
  'balanceSlogan',
  'balanceOrt',
  'balanceLink',
  'neuTab',
  'punkte',
  'punkt',
  'schliessen',
]

const HEILVERSPRECHEN = /heilt|heilung|heilen|therapie|therapeut|krankheit|kuriert|diagnose|schmerz|medikament|behandlung/i

test('die Leiste sitzt einmal ganz oben im Locale-Layout', () => {
  const layout = lese('app/[locale]/layout.tsx')
  const treffer = layout.match(/<HinweisLeiste\s*\/>/g) || []
  assert.equal(treffer.length, 1)
  const leiste = layout.indexOf('<HinweisLeiste')
  const kopf = layout.indexOf('<EditorialHeader')
  const inhalt = layout.indexOf('<main')
  assert.ok(leiste > -1 && leiste < kopf && kopf < inhalt)
})

test('Shop-Link ist die interne Route /shop, Back to Balance öffnet extern', () => {
  const src = lese('components/editorial/HinweisLeiste.tsx')
  assert.match(src, /const SHOP_PFAD = '\/shop'/)
  assert.match(src, /const BALANCE_URL = 'https:\/\/backtobalance\.online'/)
  assert.match(src, /target=\{aktiv\.extern \? '_blank' : undefined\}/)
  assert.match(src, /rel=\{aktiv\.extern \? 'noopener noreferrer' : undefined\}/)
  assert.doesNotMatch(src, /shop\.b-t-m-m\.com|myshopify|Jetzt kaufen|Buy now/)
  assert.match(src, /prefers-reduced-motion/)
  assert.match(src, /sessionStorage/)
  assert.match(src, /WECHSEL_MS = 6500/)
  assert.match(src, /\/images\/editorial\/btmm-logo\.webp/)
  assert.match(src, /\/images\/editorial\/btmm-logo-hell\.webp/)
  assert.match(src, /\/images\/editorial\/btb-logo\.png/)
  assert.doesNotMatch(src, /BalanceZeichen|hinweis-marke/)
  assert.equal((src.match(/id: 'shop'/) || []).length, 1)
  assert.equal((src.match(/id: 'balance'/) || []).length, 1)
})

test('Deutsch nennt den festgelegten Slogan, alle Sprachen haben dieselben Schlüssel', () => {
  const de = JSON.parse(lese('messages/de/hinweis.json'))
  assert.equal(de.balanceName, 'Back to Balance')
  assert.equal(de.balanceSlogan, 'Ganzkörper-Muskelentspannung durch sanfte Schwingungen')
  assert.equal(de.balanceOrt, 'Freiburg')
  assert.equal(de.shopName, 'BtMM Shop')
  assert.equal(de.shopProdukt, 'Bio-T-Shirts')
  const claim = 'We wear what we stand for'
  assert.equal(de.shopSlogan, claim)
  const en = JSON.parse(lese('messages/en/hinweis.json'))
  assert.equal(en.shopName, 'BtMM Shop')
  assert.equal(en.shopProdukt, 'Organic T-Shirts')
  assert.equal(en.shopSlogan, claim)

  for (const locale of LOCALES) {
    const daten = JSON.parse(lese(`messages/${locale}/hinweis.json`))
    assert.equal(daten.shopSlogan, claim, locale)
    assert.deepEqual(Object.keys(daten), SCHLUESSEL, locale)
    for (const wert of Object.values(daten)) {
      assert.equal(typeof wert, 'string', locale)
      assert.ok(wert.trim().length > 0, locale)
      assert.doesNotMatch(wert, HEILVERSPRECHEN, `${locale}: ${wert}`)
    }
    assert.match(daten.punkt, /\{index\}/)
    assert.match(daten.punkt, /\{gesamt\}/)
    assert.match(daten.punkt, /\{name\}/)
    assert.match(daten.balanceOrt, /Freiburg|Fribourg|Friburgo|Фрайбург|弗赖堡|フライブルク|फ्राइबर्ग|فرايبورغ|ফ্রাইবুর্গ/)
  }
})

test('der Streifen trägt beide Markenfarben und blendet über', () => {
  const css = lese('app/editorial.css')
  assert.match(css, /\.hinweis-leiste\{/)
  assert.match(css, /data-marke=balance/)
  assert.match(css, /#f0e9b6/)
  assert.match(css, /#1a1505/)
  assert.match(css, /#2a7cab/)
  assert.match(css, /#2b1630/)
  assert.match(css, /\.hinweis-leiste\{[^}]*background-color:#f0e9b6/)
  assert.match(css, /#780268/)
  assert.match(css, /\.hinweis-slide\[data-marke=balance\] \.hinweis-slogan\{color:/)
  assert.match(css, /\.hinweis-slogan\{[^}]*font-style:italic/)
  assert.match(css, /transition:background-color \.8s ease/)
  assert.match(css, /prefers-reduced-motion:reduce/)
})
