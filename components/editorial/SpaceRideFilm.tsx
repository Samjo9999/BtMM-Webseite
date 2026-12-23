'use client'

import { useEffect, useRef, useState } from 'react'

/** Film im Kopf der Space-Ride-Seite: stumm, mit Pause-Knopf. Wer weniger
 *  Bewegung eingestellt hat, sieht zuerst das Standbild. */
export function SpaceRideFilm() {
  const film = useRef<HTMLVideoElement>(null)
  const [laeuft, setLaeuft] = useState(false)

  useEffect(() => {
    const v = film.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.play().catch(() => undefined)
  }, [])

  const umschalten = () => {
    const v = film.current
    if (!v) return
    if (v.paused) v.play().catch(() => undefined)
    else v.pause()
  }

  return (
    <div className="sr-film">
      <video
        ref={film}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/space-ride-film-poster.webp"
        onPlay={() => setLaeuft(true)}
        onPause={() => setLaeuft(false)}
        aria-label="Film: Ein Astronaut reitet auf einem Pferd durchs All. Das Pferd bäumt sich auf, der Reiter bleibt im Sattel, taucht in den Ritt ein und wird von einem Netz aus Leitplanken auf einen guten Weg gelenkt."
      >
        <source src="/videos/space-ride-film-720.mp4" type="video/mp4" media="(max-width: 900px)" />
        <source src="/videos/space-ride-film.mp4" type="video/mp4" />
      </video>
      <button type="button" className="sr-pause" onClick={umschalten}>
        {laeuft ? 'Film anhalten' : 'Film abspielen'}
      </button>
    </div>
  )
}
