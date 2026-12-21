'use client'

import { useMemo, useState } from 'react'

/**
 * Ehrlicher Kostenrechner: keine erfundenen Anbieterpreise.
 * Die Person trägt ihren eigenen Preis ein; BtMM schlägt nichts auf.
 */
export function SpaceRideKostenrechner() {
  const [aufgabenProTag, setAufgabenProTag] = useState(20)
  const [tokenProAufgabe, setTokenProAufgabe] = useState(8000)
  const [preisProMillion, setPreisProMillion] = useState(1)

  const monat = useMemo(
    () => (aufgabenProTag * 30 * tokenProAufgabe * preisProMillion) / 1_000_000,
    [aufgabenProTag, tokenProAufgabe, preisProMillion],
  )
  const tag = monat / 30

  const feld = {
    display: 'block',
    width: '100%',
    marginTop: 6,
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid rgba(43,22,48,0.35)',
    fontSize: 16,
  } as const

  return (
    <div>
      <div className="ed-cols">
        <div>
          <label>
            Aufgaben pro Tag
            <input
              style={feld}
              type="number"
              min={0}
              max={1000}
              value={aufgabenProTag}
              onChange={(e) => setAufgabenProTag(Math.max(0, Number(e.target.value) || 0))}
            />
          </label>
        </div>
        <div>
          <label>
            Token pro Aufgabe (Schätzung)
            <input
              style={feld}
              type="number"
              min={0}
              step={1000}
              value={tokenProAufgabe}
              onChange={(e) => setTokenProAufgabe(Math.max(0, Number(e.target.value) || 0))}
            />
          </label>
        </div>
        <div>
          <label>
            Dein Preis pro 1 Mio. Token (€)
            <input
              style={feld}
              type="number"
              min={0}
              step={0.1}
              value={preisProMillion}
              onChange={(e) => setPreisProMillion(Math.max(0, Number(e.target.value) || 0))}
            />
          </label>
        </div>
      </div>
      <p className="ed-lead" style={{ marginTop: 24 }} aria-live="polite">
        Geschätzte API-Kosten: <strong>{tag.toFixed(2).replace('.', ',')} € pro Tag</strong>,{' '}
        <strong>{monat.toFixed(2).replace('.', ',')} € pro Monat</strong> – direkt bei deinem
        Anbieter, ohne BtMM-Aufschlag.
      </p>
      <p className="ed-hint">
        Nur eine Schätzung mit deinen eigenen Zahlen, keine Preisgarantie. Lokale Sprache mit
        whisper.cpp und Piper kostet pro Minute nichts; sie ist Ziel und Teststand. Die spätere
        Monatslizenz ist hier nicht eingerechnet, ihr Preis steht noch nicht fest. Derzeit kein
        Verkauf und keine Abrechnung.
      </p>
    </div>
  )
}
