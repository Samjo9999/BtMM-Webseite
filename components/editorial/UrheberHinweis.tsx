'use client'

import { MAIL } from '@/lib/mail'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

function LinkTeilen() {
  const t = useTranslations('editorial')
  const [hinweis, setHinweis] = useState<'idle' | 'ok' | 'fail'>('idle')

  useEffect(() => {
    if (hinweis === 'idle') return
    const id = window.setTimeout(() => setHinweis('idle'), 2200)
    return () => window.clearTimeout(id)
  }, [hinweis])

  async function teilen() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setHinweis('ok')
    } catch {
      setHinweis('fail')
    }
  }

  const taste = hinweis === 'ok'
    ? t('dokumenteSeite.kopiert')
    : hinweis === 'fail'
      ? t('dokumenteSeite.fehler')
      : t('dokumenteSeite.teilen')

  return (
    <button type="button" className="ed-btn ed-btn-line" onClick={teilen} aria-live="polite">
      {taste}
    </button>
  )
}

export function UrheberHinweis({ mitTeilen = false }: { mitTeilen?: boolean }) {
  const t = useTranslations('editorial')
  return (
    <div className="ed-urheber">
      <h2>{t('urheber.titel')}</h2>
      <p>{t('urheber.rechte')}</p>
      <p>{t('urheber.lesen')}</p>
      <p>{t('urheber.zustimmung')}</p>
      <p>
        {t('urheber.anfragen')}{' '}
        <a href={`mailto:${MAIL.kontakt}`}>{MAIL.kontakt}</a>
      </p>
      {mitTeilen ? <LinkTeilen /> : null}
    </div>
  )
}
