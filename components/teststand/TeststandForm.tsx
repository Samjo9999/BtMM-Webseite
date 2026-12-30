'use client'

import { MAIL } from '@/lib/mail'
import { useMemo, useState } from 'react'
import { CheckCircle } from 'lucide-react'
import {
  KOMBINATIONEN, TROCKENWARE, BOCADILLOS,
  baueInteresse, interesseAlsText,
} from '@/lib/teststand.mjs'

// Testformular ohne Zahlung und ohne Bestellung: Es baut nur eine
// unverbindliche Interessen-Übersicht im Browser. Nichts wird an einen
// Server gesendet; die Person kann den Text kopieren oder selbst per
// E-Mail schicken. Keine Beträge, kein Warenkorb, keine Zusage.
const KONTAKT_MAIL = MAIL.info
const STADTTEILE = ['Wiehre', 'Vauban', 'Herdern', 'Stühlinger', 'Littenweiler', 'Zähringen', 'Altstadt', 'Anderer Stadtteil']

export function TeststandForm() {
  const [kombination, setKombination] = useState(KOMBINATIONEN[0].id)
  const [trockenware, setTrockenware] = useState<string[]>([])
  const [gemuese, setGemuese] = useState(false)
  const [bocadillo, setBocadillo] = useState<string>('')
  const [eigenesGlas, setEigenesGlas] = useState(false)
  const [stadtteil, setStadtteil] = useState('')
  const [kopiert, setKopiert] = useState(false)

  const interesse = useMemo(
    () => baueInteresse({ kombination, trockenware, gemuese, bocadillo: bocadillo || null, eigenesGlas, stadtteil }),
    [kombination, trockenware, gemuese, bocadillo, eigenesGlas, stadtteil],
  )
  const text = interesseAlsText(interesse)
  const mailto = `mailto:${KONTAKT_MAIL}?subject=${encodeURIComponent('Interesse am BtMM-Teststand (unverbindlich)')}&body=${encodeURIComponent(text)}`

  const toggle = (id: string) =>
    setTrockenware((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return (
    <div className="vm-form" data-teststand-form="true">
      <fieldset className="vm-art">
        <legend>Welche Kombination interessiert dich?</legend>
        {KOMBINATIONEN.map((k) => (
          <label key={k.id}>
            <input type="radio" name="ts-kombination" checked={kombination === k.id} onChange={() => setKombination(k.id)} />
            <span><strong>{k.titel}</strong> – {k.kurz}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="vm-art">
        <legend>Unverpackt-Wochenkiste: Trockenware im eigenen Glas</legend>
        {TROCKENWARE.map((a) => (
          <label key={a.id}>
            <input type="checkbox" checked={trockenware.includes(a.id)} onChange={() => toggle(a.id)} />
            <span>{a.name} <span className="vm-klein">({a.quelle})</span></span>
          </label>
        ))}
        <label>
          <input type="checkbox" checked={gemuese} onChange={(e) => setGemuese(e.target.checked)} />
          <span>Gemüse dazu – nur Vorbestellung, Änderung bis 2 Tage vorher möglich</span>
        </label>
        <label>
          <input type="checkbox" checked={eigenesGlas} onChange={(e) => setEigenesGlas(e.target.checked)} />
          <span>Ich bringe eigene Gläser mit (sonst: erste Beutel zum Einkaufspreis)</span>
        </label>
      </fieldset>

      <div>
        <label htmlFor="ts-bocadillo">Bocadillo, das dich interessiert (optional)</label>
        <select id="ts-bocadillo" value={bocadillo} onChange={(e) => setBocadillo(e.target.value)}
          style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--ink)', borderRadius: 0, background: 'var(--paper)', color: 'var(--ink)', font: 'inherit' }}>
          <option value="">– keines ausgewählt –</option>
          {BOCADILLOS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="ts-stadtteil">Dein Stadtteil in Freiburg (optional, für die Route)</label>
        <select id="ts-stadtteil" value={stadtteil} onChange={(e) => setStadtteil(e.target.value)}
          style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--ink)', borderRadius: 0, background: 'var(--paper)', color: 'var(--ink)', font: 'inherit' }}>
          <option value="">– nicht angegeben –</option>
          {STADTTEILE.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div aria-live="polite">
        <p><strong>Deine unverbindliche Übersicht</strong></p>
        {interesse.zeilen.length > 0 ? (
          <ul>{interesse.zeilen.map((z) => <li key={z}>{z}</li>)}</ul>
        ) : (
          <p className="vm-klein">Wähle oben mindestens eine Sache aus, dann steht hier deine Übersicht.</p>
        )}
        <p className="vm-klein">
          Das ist keine Bestellung und keine Zahlung. Es entsteht kein Vertrag und keine Zusage –
          wir sammeln nur, ob der Teststand für dich interessant wäre.
        </p>
      </div>

      <div className="ed-ctas">
        <button type="button" className="ed-btn ed-btn-line" disabled={!interesse.vollstaendig}
          onClick={async () => { await navigator.clipboard.writeText(text).catch(() => {}); setKopiert(true) }}>
          Übersicht kopieren
        </button>
        <a className="ed-btn ed-btn-solid" href={interesse.vollstaendig ? mailto : undefined}
          aria-disabled={!interesse.vollstaendig}
          style={!interesse.vollstaendig ? { opacity: 0.45, pointerEvents: 'none' } : undefined}>
          Interesse per E-Mail senden
        </a>
      </div>
      {kopiert && <p role="status" className="vm-klein"><CheckCircle size={16} aria-hidden="true" /> Kopiert.</p>}
    </div>
  )
}
