'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { EDGE_REGION, baueVormerkNutzlast, vormerkFehlerSchluessel } from '@/lib/vormerken.mjs'

// Formular fuer Vormerken (seite='vormerken') und Shop-Warteliste (seite='warteliste').
// Sendet direkt an die Edge Function. Nichts vorangekreuzt. Kein Zahlungsfeld, kein Betrag.
type Props = { seite: 'vormerken' | 'warteliste'; aktiv: boolean; edgeUrl: string }

export function VormerkenForm({ seite, aktiv, edgeUrl }: Props) {
  const t = useTranslations('vormerken')
  const locale = useLocale()
  const startedAt = useRef(0)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])
  const [email, setEmail] = useState('')
  const [vorname, setVorname] = useState('')
  const [artikel, setArtikel] = useState(false)
  const [angabe, setAngabe] = useState('')
  const [benachrichtigung, setBenachrichtigung] = useState(false)
  const [mindestalter16, setMindestalter16] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [fehler, setFehler] = useState<string | null>(null)

  const art = seite === 'warteliste' ? 'shop_warteliste' : artikel ? 'shop_artikel' : 'geld'
  const einwilligung = seite === 'warteliste' || artikel ? t('c_shop') : t('c_geld')

  function fail(schluessel: string) {
    setFehler(schluessel)
    setStatus('error')
  }

  async function absenden(e: React.FormEvent) {
    e.preventDefault()
    setFehler(null)
    if (!aktiv) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return fail('fehler_email')
    if (!benachrichtigung) return fail('fehler_benachrichtigung')
    if (!mindestalter16) return fail('fehler_alter')
    setStatus('loading')
    try {
      const res = await fetch(edgeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-region': EDGE_REGION },
        body: JSON.stringify(baueVormerkNutzlast({
          email, vorname, art, angabe, benachrichtigung, mindestalter16,
          sprache: locale, website, startedAt: startedAt.current,
        })),
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      })
      const antwort = await res.json().catch(() => null)
      if (res.ok && antwort?.ok === true) {
        setStatus('success')
        setEmail(''); setVorname(''); setAngabe(''); setBenachrichtigung(false); setMindestalter16(false)
      } else {
        fail(vormerkFehlerSchluessel(res.status, antwort?.fehler))
      }
    } catch {
      fail('fehler_allgemein')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="vm-danke">
        <CheckCircle size={24} aria-hidden="true" />
        <div>
          <p><strong>{t('danke_titel')}</strong></p>
          <p>{t('danke_text')}</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={absenden} noValidate className="vm-form" data-vormerken-form={seite} data-aktiv={aktiv ? 'true' : 'false'}>
      <fieldset disabled={!aktiv} className="vm-felder">
        <div className="vm-raster">
          <div>
            <label htmlFor="vm-email">{t('f_email')} *</label>
            <input id="vm-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} autoComplete="email" required />
          </div>
          <div>
            <label htmlFor="vm-vorname">{t('f_vorname')}</label>
            <input id="vm-vorname" type="text" value={vorname} onChange={(e) => setVorname(e.target.value)} maxLength={80} autoComplete="given-name" />
          </div>
        </div>

        {seite === 'vormerken' && (
          <fieldset className="vm-art">
            <legend>{t('art_legende')}</legend>
            <label><input type="radio" name="vm-art" checked={!artikel} onChange={() => setArtikel(false)} /> {t('art_geld')}</label>
            <label><input type="radio" name="vm-art" checked={artikel} onChange={() => setArtikel(true)} /> {t('art_shop_artikel')}</label>
            {artikel && (
              <div>
                <label htmlFor="vm-angabe">{t('f_artikel')}</label>
                <input id="vm-angabe" type="text" value={angabe} onChange={(e) => setAngabe(e.target.value)} maxLength={120} />
              </div>
            )}
          </fieldset>
        )}

        {/* Honeypot: fuer Menschen unsichtbar */}
        <div aria-hidden="true" className="vm-hp">
          <label htmlFor="vm-website">Website</label>
          <input id="vm-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>

        {/* Eigenes Haekchen je Zweck, keine Sammel-Einwilligung */}
        <label className="vm-check">
          <input id="vm-benachrichtigung" type="checkbox" checked={benachrichtigung} onChange={(e) => setBenachrichtigung(e.target.checked)} />
          <span>{einwilligung} *</span>
        </label>
        <label className="vm-check">
          <input id="vm-alter" type="checkbox" checked={mindestalter16} onChange={(e) => setMindestalter16(e.target.checked)} required />
          <span>{t('alter')} *</span>
        </label>
      </fieldset>

      <p className="vm-klein">
        {t('hinweis_formular')}{' '}
        <Link href={`/${locale}/impressum#interessenliste`}>{t('dse_link')}</Link>
      </p>

      {!aktiv && <p className="ed-note vm-note">{t('noch_nicht')}</p>}

      {status === 'error' && fehler && (
        <p role="alert" className="vm-fehler"><AlertCircle size={18} aria-hidden="true" /> {t(fehler)}</p>
      )}

      <button type="submit" disabled={!aktiv || status === 'loading'} className="ed-btn ed-btn-solid vm-senden">
        {status === 'loading' ? t('laden') : seite === 'warteliste' ? t('senden_warteliste') : t('senden_vormerken')}
      </button>
    </form>
  )
}
