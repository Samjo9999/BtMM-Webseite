'use client'

import { useState } from 'react'

const euro = (n: number) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })
const BEITRAG = 1

const FELDER = [
  { key: 'nutzer', label: 'Zahlende Nutzerinnen und Nutzer', min: 10, max: 1000, step: 10, einheit: '' },
  { key: 'fix', label: 'Alle gemeinsamen Kosten im Monat, zusammen', min: 0, max: 2000, step: 10, einheit: ' €' },
  { key: 'ki', label: 'KI-Kosten je Person im Monat', min: 0, max: 5, step: 0.1, einheit: ' €' },
] as const

/** Rechnet offen vor, wie sich der geplante Monatspreis zusammensetzt. */
export function MittelpfadPreisrechner() {
  const [w, setW] = useState({ nutzer: 100, fix: 50, ki: 0.9 })
  const anteil = w.fix / w.nutzer
  return (
    <div className="ms-rechner">
      <div>
        {FELDER.map((f) => (
          <label key={f.key}>
            <span>{f.label}</span>
            <strong>{w[f.key].toLocaleString('de-DE', { minimumFractionDigits: f.key === 'ki' ? 2 : 0 })}{f.einheit}</strong>
            <input type="range" min={f.min} max={f.max} step={f.step} value={w[f.key]}
              onChange={(e) => setW({ ...w, [f.key]: Number(e.target.value) })} />
          </label>
        ))}
      </div>
      <table aria-live="polite">
        <tbody>
          <tr><th scope="row">Dein Anteil an den gemeinsamen Kosten</th><td>{euro(anteil)}</td></tr>
          <tr><th scope="row">Deine KI-Nutzung</th><td>{euro(w.ki)}</td></tr>
          <tr><th scope="row">Beitrag für BtMM</th><td>{euro(BEITRAG)}</td></tr>
          <tr className="ms-summe"><th scope="row">Zusammen im Monat</th><td>{euro(anteil + w.ki + BEITRAG)}</td></tr>
        </tbody>
      </table>
    </div>
  )
}
