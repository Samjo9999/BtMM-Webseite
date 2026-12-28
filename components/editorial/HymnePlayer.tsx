'use client'

import { useEffect, useRef, useState } from 'react'

const TEXTE: Record<string, { label: string; titel: string; hinweis: string; download: string; ki: string }> = {
  de: {
    label: 'Die BtMM-Hymne',
    titel: 'Hör dir die Hymne an',
    hinweis: 'Dein Browser startet Ton erst nach einer Berührung oder einem Klick – tippe einmal auf die Seite oder auf Play.',
    download: 'Hymne herunterladen (MP3)',
    ki: 'Musik mit KI erstellt.',
  },
  en: {
    label: 'The BtMM anthem',
    titel: 'Listen to the anthem',
    hinweis: 'Your browser only starts sound after a tap or click – tap the page once or press Play.',
    download: 'Download the anthem (MP3)',
    ki: 'Music created with AI.',
  },
}

export function HymnePlayer({ locale }: { locale: string }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const gestartetRef = useRef(false)
  const [blockiert, setBlockiert] = useState(false)
  const t = TEXTE[locale] ?? TEXTE.en

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const starten = () => {
      if (gestartetRef.current) return
      audio
        .play()
        .then(() => {
          gestartetRef.current = true
          setBlockiert(false)
        })
        .catch(() => setBlockiert(true))
    }

    // Autoplay-Versuch beim Seitenbesuch. Browser erlauben Ton ohne
    // vorherige Interaktion meist nicht; dann startet die Hymne bei der
    // ersten Berührung / dem ersten Klick auf der Seite.
    starten()
    const beiInteraktion = () => starten()
    window.addEventListener('pointerdown', beiInteraktion)
    window.addEventListener('keydown', beiInteraktion)
    return () => {
      window.removeEventListener('pointerdown', beiInteraktion)
      window.removeEventListener('keydown', beiInteraktion)
    }
  }, [])

  return (
    <section className="ed-band ed-tint" id="hymne" aria-label={t.label}>
      <div className="ed-wrap">
        <span className="ed-label">{t.label}</span>
        <h2 style={{ marginBottom: 16 }}>{t.titel}</h2>
        <audio
          ref={audioRef}
          controls
          autoPlay
          preload="auto"
          src="/audio/hymne.mp3"
          style={{ width: '100%', maxWidth: 640, display: 'block' }}
          onPlay={() => {
            gestartetRef.current = true
            setBlockiert(false)
          }}
        />
        {blockiert ? <p className="ed-lead" style={{ marginTop: 12 }}>{t.hinweis}</p> : null}
        <p style={{ marginTop: 16 }}>
          <a href="/audio/hymne.mp3" download="BtMM-Hymne.mp3">
            {t.download}
          </a>{' '}
          · {t.ki}
        </p>
      </div>
    </section>
  )
}
