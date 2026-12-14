// Regressionstest: Hero-H1 hell auf dunklem Overlay, EB Garamond ohne Selbstbezug, Notizen mit Rahmen oben und unten.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const lies = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8')

test('Hero-H1 auf dunklem Overlay ist hell (Papier) und schlägt main h1 !important', () => {
  const css = lies('app/editorial.css')
  assert.match(css, /body\.ed-body main \.ed-hero\.ed-full h1\{color:#f7f4ef!important\}/)
})

test('--font-garamond verweist auf die next/font-Variable, nicht auf sich selbst', () => {
  const globals = lies('app/globals.css')
  const layout = lies('app/[locale]/layout.tsx')
  assert.match(layout, /variable: '--font-eb-garamond'/)
  assert.doesNotMatch(globals, /--font-garamond:\s*var\(--font-garamond\)/)
  assert.match(globals, /--font-garamond:\s*var\(--font-eb-garamond\)/)
  assert.match(lies('app/editorial.css'), /--serif:var\(--font-garamond\)/)
})

test('Notizen .ed-note haben Rahmen oben und unten, keinen Rahmen links, eckig', () => {
  const regel = lies('app/editorial.css').match(/\.ed-note\{[^}]*\}/)[0]
  assert.match(regel, /border-top:2px solid var\(--violet\)/)
  assert.match(regel, /border-bottom:2px solid var\(--violet\)/)
  assert.match(regel, /border-left:0/)
  assert.match(regel, /border-radius:0/)
})
