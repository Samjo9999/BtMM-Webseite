'use client'

import { useMemo, useState } from 'react'

export type LeitplankenSuchPunkt = {
  nr: number
  original: number
  titel: string
  text: string
  kategorie: string
  liste: string
}

/**
 * Durchsuchbare Leitplanken: filtert alle 351 abgenommenen Punkte live
 * auf der Seite – kein Download nötig. Gesucht wird in Titel, Erklärung,
 * Kategorie und Nummer.
 */
export function LeitplankenSuche({ punkte }: { punkte: LeitplankenSuchPunkt[] }) {
  const [suche, setSuche] = useState('')

  const treffer = useMemo(() => {
    const q = suche.trim().toLowerCase()
    if (!q) return []
    return punkte.filter(
      (punkt) =>
        punkt.titel.toLowerCase().includes(q) ||
        punkt.text.toLowerCase().includes(q) ||
        punkt.kategorie.toLowerCase().includes(q) ||
        String(punkt.nr) === q,
    )
  }, [punkte, suche])

  const feld = {
    display: 'block',
    width: '100%',
    marginTop: 6,
    padding: '10px 12px',
    borderRadius: 10,
    border: '1px solid rgba(43,22,48,0.35)',
    fontSize: 16,
  } as const

  const gesucht = suche.trim().length > 0

  return (
    <div>
      <label>
        Suchbegriff
        <input
          style={feld}
          type="search"
          value={suche}
          onChange={(e) => setSuche(e.target.value)}
          placeholder="z. B. Notaus, Kinder, Werbung"
        />
      </label>
      <p className="ed-lead" style={{ marginTop: 24 }} aria-live="polite">
        {gesucht
          ? treffer.length === 1
            ? '1 Leitplanke gefunden'
            : `${treffer.length} Leitplanken gefunden`
          : `${punkte.length} Leitplanken durchsuchbar`}
      </p>
      {gesucht && treffer.length === 0 ? (
        <p className="ed-hint">
          Keine Leitplanke zu diesem Begriff gefunden. Ein anderes Wort versuchen – oder unten
          in den Kategorien blättern.
        </p>
      ) : null}
      {treffer.length > 0 ? (
        <ol>
          {treffer.map((punkt) => (
            <li key={`${punkt.liste}-${punkt.nr}-${punkt.original}`}>
              <strong>
                Nr. {punkt.nr}. {punkt.titel}
              </strong>{' '}
              <span>({punkt.kategorie})</span>
              <p>{punkt.text}</p>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  )
}
