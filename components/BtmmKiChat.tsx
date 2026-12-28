'use client'

/**
 * BtMM-KI: integrierter Frage-Assistent im Editorial-Stil.
 * Ruft /api/btmm-ki auf (Alias von /api/tuer-ki) → Scaleway über bestehende Env-Vars.
 */
import { FormEvent, useEffect, useRef, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'

type Rolle = 'user' | 'assistant'
type Nachricht = { rolle: Rolle; text: string }

type ApiAntwort = {
  status: string
  text?: string
  antwort?: string
  weiterleitung?: string
}

const MAX_ZEICHEN = 600

function statusText(
  status: string,
  t: ReturnType<typeof useTranslations<'editorial'>>,
): string {
  switch (status) {
    case 'aus':
      return t('ki.statusAus')
    case 'limit':
      return t('ki.statusLimit')
    case 'deckel':
      return t('ki.statusDeckel')
    case 'zu_lang':
      return t('ki.statusZuLang')
    case 'sensibel':
      return t('ki.statusSensibel')
    case 'ende':
      return t('ki.statusEnde')
    case 'ungueltig':
      return t('ki.statusUngueltig')
    default:
      return t('ki.statusFehler')
  }
}

/** Einfache Darstellung: Markdown-Links [Titel](/pfad) → lokalisiert. */
function AntwortMitLinks({ text, locale }: { text: string; locale: string }) {
  const teile = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {teile.map((teil, i) => {
        const m = teil.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!m) return <span key={i}>{teil}</span>
        const titel = m[1]
        let pfad = m[2]
        if (pfad.startsWith('http')) {
          try {
            const u = new URL(pfad)
            if (u.hostname.replace(/^www\./, '') === 'b-t-m-m.com') pfad = u.pathname
            else return <span key={i}>{titel}</span>
          } catch {
            return <span key={i}>{titel}</span>
          }
        }
        if (!pfad.startsWith('/')) return <span key={i}>{titel}</span>
        const ohneLocale = pfad.replace(/^\/(de|en|zh|es|hi|ar|bn|pt|ru|ja|fr)(?=\/|$)/, '') || '/'
        const href = `/${locale}${ohneLocale === '/' ? '' : ohneLocale}`
        return (
          <Link key={i} href={href} className="ed-ki-link">
            {titel}
          </Link>
        )
      })}
    </>
  )
}

export function BtmmKiChat() {
  const t = useTranslations('editorial')
  const locale = useLocale()
  const [nachrichten, setNachrichten] = useState<Nachricht[]>([])
  const [eingabe, setEingabe] = useState('')
  const [laden, setLaden] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const endeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [nachrichten, laden])

  async function senden(e?: FormEvent) {
    e?.preventDefault()
    const text = eingabe.trim()
    if (!text || laden) return
    if (text.length > MAX_ZEICHEN) return

    const verlauf: Nachricht[] = [...nachrichten, { rolle: 'user', text }]
    setNachrichten(verlauf)
    setEingabe('')
    setLaden(true)

    try {
      const res = await fetch('/api/btmm-ki', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nachrichten: verlauf,
          sprache: locale,
          website: honeypot || undefined,
        }),
      })
      const data = (await res.json()) as ApiAntwort
      const antwortText =
        data.status === 'ok'
          ? (data.text || data.antwort || t('ki.statusFehler'))
          : statusText(data.status, t)
      setNachrichten((prev) => [...prev, { rolle: 'assistant', text: antwortText }])
    } catch {
      setNachrichten((prev) => [...prev, { rolle: 'assistant', text: t('ki.statusFehler') }])
    } finally {
      setLaden(false)
    }
  }

  return (
    <section className="ed-ki" aria-labelledby="btmm-ki-titel">
      <div className="ed-ki-kopf">
        <span className="ed-label">{t('ki.label')}</span>
        <h2 id="btmm-ki-titel">{t('ki.titel')}</h2>
        <p className="ed-lead">{t('ki.lead')}</p>
      </div>

      <div className="ed-ki-fenster" role="log" aria-live="polite">
        {nachrichten.length === 0 && (
          <p className="ed-ki-begruessung">{t('ki.begruessung')}</p>
        )}
        {nachrichten.map((n, i) => (
          <div key={i} className={`ed-ki-blase ed-ki-${n.rolle}`}>
            <span className="ed-ki-rolle">
              {n.rolle === 'user' ? t('ki.du') : t('ki.bot')}
            </span>
            <p>
              {n.rolle === 'assistant' ? (
                <AntwortMitLinks text={n.text} locale={locale} />
              ) : (
                n.text
              )}
            </p>
          </div>
        ))}
        {laden && <p className="ed-ki-warten">{t('ki.warten')}</p>}
        <div ref={endeRef} />
      </div>

      <form className="ed-ki-form" onSubmit={senden}>
        {/* Honeypot – muss leer bleiben (wie Tür-KI website-Feld) */}
        <label className="ed-hp" aria-hidden="true">
          <span>Website</span>
          <input
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
        <label className="ed-ki-label" htmlFor="btmm-ki-frage">
          {t('ki.frageLabel')}
        </label>
        <div className="ed-ki-zeile">
          <textarea
            id="btmm-ki-frage"
            rows={2}
            maxLength={MAX_ZEICHEN}
            value={eingabe}
            onChange={(e) => setEingabe(e.target.value)}
            placeholder={t('ki.placeholder')}
            disabled={laden}
          />
          <button type="submit" className="ed-btn ed-btn-solid" disabled={laden || !eingabe.trim()}>
            {t('ki.senden')}
          </button>
        </div>
        <p className="ed-ki-hinweis">{t('ki.hinweis')}</p>
      </form>
    </section>
  )
}
