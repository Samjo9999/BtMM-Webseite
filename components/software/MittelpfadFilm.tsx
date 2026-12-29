'use client'

import { useRef, useState } from 'react'

/** Vorstellung von Samjo im Kopf der Mittelpfad-Seite. Startet nur auf Klick, Untertitel sind im Bild. */
export function MittelpfadFilm() {
  const film = useRef<HTMLVideoElement>(null)
  const [gestartet, setGestartet] = useState(false)

  return (
    <figure className="ms-film">
      <div>
        <video
          ref={film}
          controls={gestartet}
          playsInline
          preload="none"
          poster="/video/mittelspur-vorstellung.jpg"
          onPlay={() => setGestartet(true)}
          aria-label="Video: Samjo stellt Mittelpfad vor, 66 Sekunden, mit Untertiteln."
        >
          <source src="/video/mittelpfad-vorstellung.mp4" type="video/mp4" />
        </video>
        {!gestartet && (
          <button type="button" onClick={() => { setGestartet(true); film.current?.play().catch(() => undefined) }}>
            Video ansehen
          </button>
        )}
      </div>
      <figcaption>Video und Stimme mit KI erstellt</figcaption>
    </figure>
  )
}
