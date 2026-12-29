'use client'

// Großansicht für alle Bilder der Webseite. Sitzt einmal im Layout und hört auf Klicks im Inhalt,
// damit auch Bilder aus dem Editorial-HTML und aus Dokumenten ohne eigenen Code vergrößerbar sind.
// Bilder in Links und Knöpfen behalten ihre Aufgabe.
import { useCallback, useEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Minus, Plus, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { BILD_EREIGNIS, type GrossesBild } from '@/lib/bildOeffnen'
import type { Urheber } from '@/lib/bildUrheber'

const BEDIENBAR = 'a,button,label,input,select,textarea,summary,video,audio,[role="dialog"],.leaflet-container,[aria-hidden="true"]'
const TEXT = 'p,h1,h2,h3,h4,h5,h6,li,dt,dd,figcaption,table,.btmm-kopf-glas,.hero-text'
const MIN_BREITE = 48
const MAX_ZOOM = 4

/** Originaldatei statt der verkleinerten Fassung von next/image. */
function original(img: HTMLImageElement) {
  const url = new URL(img.currentSrc || img.src, window.location.href)
  const quelle = url.pathname === '/_next/image' ? url.searchParams.get('url') : null
  return quelle ?? (url.origin === window.location.origin ? url.pathname + url.search : url.href)
}

/** Farbfläche hinter dem Bild, damit helle Logos auch groß lesbar bleiben. */
function grundVon(el: Element) {
  for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
    const farbe = getComputedStyle(e).backgroundColor
    if (farbe && farbe !== 'transparent' && !/^rgba\(.*, 0(\.\d+)?\)$/.test(farbe)) return farbe
  }
  return '#f7f4ef'
}

function vergroesserbar(img: HTMLImageElement) {
  return !img.closest(BEDIENBAR) && img.getBoundingClientRect().width >= MIN_BREITE
}

function bildUnter(e: MouseEvent): GrossesBild | null {
  const ziel = e.target as Element
  if (ziel instanceof HTMLImageElement) {
    return vergroesserbar(ziel) ? { src: original(ziel), alt: ziel.alt, grund: grundVon(ziel) } : null
  }
  // Freie Stelle neben dem Text: Das Bild liegt unter einem Schleier oder ist der Hintergrund des Abschnitts.
  if (ziel.closest(BEDIENBAR) || ziel.closest(TEXT)) return null
  const hintergrund = ziel.closest<HTMLElement>('[data-bild]')
  if (hintergrund) return { src: hintergrund.dataset.bild!, alt: '' }
  const abschnitt = ziel.closest('section,figure')
  const img = document
    .elementsFromPoint(e.clientX, e.clientY)
    .find((el): el is HTMLImageElement => el instanceof HTMLImageElement && !!abschnitt?.contains(el))
  return img && vergroesserbar(img) ? { src: original(img), alt: img.alt, grund: grundVon(img) } : null
}

export function BildAnsicht({ urheber, privat }: { urheber: Record<string, Urheber>; privat: string[] }) {
  const t = useTranslations('common')
  const [bild, setBild] = useState<GrossesBild | null>(null)
  const [mass, setMass] = useState<{ b: number; h: number } | null>(null)
  const [fenster, setFenster] = useState({ b: 0, h: 0 })
  const [zoom, setZoom] = useState(1)
  const rahmen = useRef<HTMLDivElement>(null)
  const ausloeser = useRef<HTMLElement | null>(null)

  const oeffnen = useCallback((b: GrossesBild) => {
    ausloeser.current = document.activeElement as HTMLElement | null
    setFenster({ b: window.innerWidth, h: window.innerHeight })
    setMass(null)
    setZoom(1)
    setBild(b)
  }, [])

  useEffect(() => {
    const inhalt = document.getElementById('inhalt')
    if (!inhalt) return

    const klick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || window.getSelection()?.toString()) return
      const b = bildUnter(e)
      if (b) oeffnen(b)
    }
    const taste = (e: KeyboardEvent) => {
      const ziel = e.target
      if ((e.key !== 'Enter' && e.key !== ' ') || !(ziel instanceof HTMLImageElement) || !vergroesserbar(ziel)) return
      e.preventDefault()
      oeffnen({ src: original(ziel), alt: ziel.alt, grund: grundVon(ziel) })
    }
    const ereignis = (e: Event) => oeffnen((e as CustomEvent<GrossesBild>).detail)

    // Auch ohne Maus erreichbar. Kopfbilder mit eigenem Knopf brauchen keinen zweiten Halt.
    const vorbereiten = () => {
      inhalt.querySelectorAll('img:not([data-gross])').forEach((el) => {
        const img = el as HTMLImageElement
        if (img.closest(BEDIENBAR) || img.parentElement?.querySelector(':scope > .bild-knopf')) return
        img.dataset.gross = ''
        img.tabIndex = 0
        img.setAttribute('role', 'button')
        img.setAttribute('aria-label', img.alt ? t('ui.bild_vergroessern', { alt: img.alt }) : t('ui.bild_ansehen'))
      })
    }
    vorbereiten()
    const waechter = new MutationObserver(vorbereiten)
    waechter.observe(inhalt, { childList: true, subtree: true })

    inhalt.addEventListener('click', klick)
    inhalt.addEventListener('keydown', taste)
    window.addEventListener(BILD_EREIGNIS, ereignis)
    return () => {
      waechter.disconnect()
      inhalt.removeEventListener('click', klick)
      inhalt.removeEventListener('keydown', taste)
      window.removeEventListener(BILD_EREIGNIS, ereignis)
    }
  }, [oeffnen, t])

  useEffect(() => {
    const neu = () => setFenster({ b: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', neu)
    return () => window.removeEventListener('resize', neu)
  }, [])

  // Beim Vergrößern bleibt die Bildmitte in der Mitte.
  useEffect(() => {
    const r = rahmen.current
    if (r) r.scrollTo((r.scrollWidth - r.clientWidth) / 2, (r.scrollHeight - r.clientHeight) / 2)
  }, [zoom])

  // Größte Fläche, die ins Fenster passt; oben und unten bleibt Platz für die Knöpfe. Kleine Bilder höchstens doppelt so groß.
  // Beim Zoomen wächst zuerst der Rahmen bis zum Fensterrand, danach lässt sich das Bild darin verschieben.
  let groesse: { width: number; height: number } | undefined
  let bildGroesse: { width: number; height: number } | undefined
  if (mass) {
    const vektor = bild?.src.split('?')[0].endsWith('.svg')
    const platz = { b: fenster.b * 0.94, h: fenster.h - 144 }
    const faktor = Math.min(platz.b / mass.b, platz.h / mass.h, vektor ? Infinity : 2) * zoom
    bildGroesse = { width: Math.round(mass.b * faktor), height: Math.round(mass.h * faktor) }
    groesse = { width: Math.min(bildGroesse.width, Math.round(platz.b)), height: Math.min(bildGroesse.height, Math.round(platz.h)) }
  }
  const foto = bild ? urheber[bild.src] : undefined

  return (
    <Dialog.Root open={!!bild} onOpenChange={(offen) => { if (!offen) setBild(null) }}>
      <Dialog.Portal>
        <Dialog.Overlay className="bild-schleier" />
        <Dialog.Content
          className="bild-ansicht"
          aria-describedby={undefined}
          onClick={(e) => { if (e.target === e.currentTarget) setBild(null) }}
          onCloseAutoFocus={(e) => { e.preventDefault(); ausloeser.current?.focus({ preventScroll: true }) }}
        >
          <Dialog.Title className="sr-only">{bild?.alt || t('ui.bild_ansehen')}</Dialog.Title>
          {bild && (
            <div className="bild-flaeche" style={{ ...groesse, background: bild.grund, visibility: groesse ? 'visible' : 'hidden' }}>
              <div className="bild-rahmen" ref={rahmen}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={bild.src}
                  alt={bild.alt}
                  style={{ ...bildGroesse, cursor: zoom > 1 ? 'zoom-out' : 'zoom-in' }}
                  onLoad={(e) => setMass({ b: e.currentTarget.naturalWidth || 1, h: e.currentTarget.naturalHeight || 1 })}
                  onError={() => setBild(null)}
                  onClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
                />
              </div>
              {privat.includes(bild.src) && <p className="bild-foto">{t('ui.bild_foto')}: {t('ui.bild_privat')}</p>}
              {foto && (
                <p className="bild-foto">
                  {t('ui.bild_foto')}: <a href={foto.quelle} target="_blank" rel="noopener noreferrer">{foto.fotograf} / {foto.plattform}</a>
                  {foto.lizenzUrl && <>, <a href={foto.lizenzUrl} target="_blank" rel="noopener noreferrer">{foto.lizenzName}</a></>}
                </p>
              )}
            </div>
          )}
          <Dialog.Close className="bild-zu" aria-label={t('ui.bild_schliessen')}><X size={24} aria-hidden="true" /></Dialog.Close>
          <div className="bild-zoom">
            <button type="button" aria-label={t('ui.bild_kleiner')} disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - 0.5))}><Minus size={20} aria-hidden="true" /></button>
            <output aria-live="polite">{Math.round(zoom * 100)} %</output>
            <button type="button" aria-label={t('ui.bild_groesser')} disabled={zoom >= MAX_ZOOM} onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.5))}><Plus size={20} aria-hidden="true" /></button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
