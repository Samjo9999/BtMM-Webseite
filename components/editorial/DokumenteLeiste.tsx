'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

export function DokumenteLeiste() {
  const t = useTranslations('editorial')
  const [hinweis, setHinweis] = useState<'idle' | 'ok' | 'fail'>('idle')

  useEffect(() => {
    if (hinweis === 'idle') return
    const id = window.setTimeout(() => setHinweis('idle'), 2200)
    return () => window.clearTimeout(id)
  }, [hinweis])

  async function teilen() {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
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
    <div className="ed-docs-bar">
      <p className="ed-note">{t('dokumenteSeite.hinweis')}</p>
      <button type="button" className="ed-btn ed-btn-line" onClick={teilen} aria-live="polite">
        {taste}
      </button>
    </div>
  )
}
