'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState, useSyncExternalStore } from 'react'

/**
 * Ein schmaler Streifen ganz oben, zwei Inhalte.
 *
 * Shop-Ziel ist die interne Seite /shop. Der Shop ist noch nicht geöffnet:
 * die Shop-Seite führt „Zum Shop“ auf die Warteliste (docs/vormerken.md).
 *
 * Back to Balance öffnet https://backtobalance.online in einem neuen Tab.
 *
 * Ein weiterer Hinweis: Eintrag in HINWEISE und die Schlüssel
 * shopName/shopProdukt/shopSlogan/shopLink (oder das neue Präfix) in messages/<locale>/hinweis.json.
 */

const WECHSEL_MS = 6500
const SPEICHER = 'btmm-hinweis-leiste'
const SHOP_PFAD = '/shop'
const BALANCE_URL = 'https://backtobalance.online'

const HINWEISE = [
  { id: 'shop', extern: false },
  { id: 'balance', extern: true },
] as const

type HinweisId = (typeof HINWEISE)[number]['id']

const hoerer = new Set<() => void>()

function abonnieren(cb: () => void) {
  hoerer.add(cb)
  return () => {
    hoerer.delete(cb)
  }
}

function istWeg() {
  try {
    return window.sessionStorage.getItem(SPEICHER) === '1'
  } catch {
    return false
  }
}

function ausblenden() {
  try {
    window.sessionStorage.setItem(SPEICHER, '1')
  } catch {
    /* Session-Speicher kann gesperrt sein. */
  }
  hoerer.forEach((cb) => cb())
}

function useAusgeblendet() {
  return useSyncExternalStore(abonnieren, istWeg, () => false)
}

function Logo({ id }: { id: HinweisId }) {
  if (id === 'shop') {
    return (
      <span className="hinweis-logos">
        <Image
          className="hinweis-zeichen hinweis-logo-dunkel"
          src="/images/editorial/btmm-logo.webp"
          alt=""
          width={36}
          height={36}
          sizes="36px"
        />
        <Image
          className="hinweis-zeichen hinweis-logo-hell"
          src="/images/editorial/btmm-logo-hell.webp"
          alt=""
          width={36}
          height={36}
          sizes="36px"
        />
      </span>
    )
  }
  return (
    <Image
      className="hinweis-zeichen"
      src="/images/editorial/btb-logo.png"
      alt=""
      width={36}
      height={36}
      sizes="36px"
    />
  )
}

export function HinweisLeiste() {
  const t = useTranslations('hinweis')
  const locale = useLocale()
  const [index, setIndex] = useState(0)
  const [zeiger, setZeiger] = useState(false)
  const [fokus, setFokus] = useState(false)
  const weg = useAusgeblendet()

  const texte: Record<HinweisId, { name: string; slogan: string; link: string; produkt?: string; ort?: string }> = {
    shop: {
      name: t('shopName'),
      produkt: t('shopProdukt'),
      slogan: t('shopSlogan'),
      link: t('shopLink'),
    },
    balance: {
      name: t('balanceName'),
      slogan: t('balanceSlogan'),
      link: t('balanceLink'),
      ort: t('balanceOrt'),
    },
  }

  useEffect(() => {
    if (weg || zeiger || fokus) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer = 0
    const stop = () => {
      if (timer) window.clearInterval(timer)
      timer = 0
    }
    const start = () => {
      stop()
      if (mq.matches) return
      timer = window.setInterval(() => {
        if (document.hidden || mq.matches) return
        setIndex((aktuell) => (aktuell + 1) % HINWEISE.length)
      }, WECHSEL_MS)
    }
    start()
    mq.addEventListener('change', start)
    return () => {
      stop()
      mq.removeEventListener('change', start)
    }
  }, [weg, zeiger, fokus, index])

  if (weg) return null

  const aktiv = HINWEISE[index]
  const aktivText = texte[aktiv.id]
  const label = aktiv.extern
    ? `${aktivText.link}. ${aktivText.ort}. ${aktivText.slogan}. ${t('neuTab')}`
    : `${aktivText.link}. ${aktivText.produkt}. ${aktivText.slogan}`

  function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    const ziel = event.target
    if (!(ziel instanceof Element) || !ziel.closest('a, button')) return
    event.preventDefault()
    const richtung = event.key === 'ArrowRight' ? 1 : -1
    const rtl = document.documentElement.dir === 'rtl'
    setIndex((aktuell) => (aktuell + (rtl ? -richtung : richtung) + HINWEISE.length) % HINWEISE.length)
  }

  return (
    <div
      className="hinweis-leiste"
      data-marke={aktiv.id}
      data-hinweis-leiste=""
      role="region"
      aria-label={t('region')}
      onMouseEnter={() => setZeiger(true)}
      onMouseLeave={() => setZeiger(false)}
      onFocusCapture={() => setFokus(true)}
      onBlurCapture={(event) => {
        const next = event.relatedTarget
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) setFokus(false)
      }}
      onKeyDown={onKeyDown}
    >
      <Link
        className="hinweis-link"
        href={aktiv.extern ? BALANCE_URL : `/${locale}${SHOP_PFAD}`}
        target={aktiv.extern ? '_blank' : undefined}
        rel={aktiv.extern ? 'noopener noreferrer' : undefined}
        prefetch={aktiv.extern ? false : undefined}
        aria-label={label}
      >
        <span className="hinweis-buehne">
          {HINWEISE.map((hinweis, i) => {
            const text = texte[hinweis.id]
            return (
              <span
                key={hinweis.id}
                className="hinweis-slide"
                data-marke={hinweis.id}
                data-aktiv={i === index ? 'true' : 'false'}
                aria-hidden={i === index ? undefined : true}
              >
                <Logo id={hinweis.id} />
                <span className="hinweis-text">
                  <span className="hinweis-kopf">
                    <span className="hinweis-name">{text.name}</span>
                    {text.ort ? <span className="hinweis-ort">{text.ort}</span> : null}
                  </span>
                  <span className="hinweis-aussage">
                    {text.produkt ? (
                      <>
                        <span className="hinweis-produkt">{text.produkt}</span>
                        <span className="hinweis-trenner" aria-hidden="true">·</span>
                      </>
                    ) : null}
                    <span className="hinweis-slogan">{text.slogan}</span>
                  </span>
                </span>
              </span>
            )
          })}
        </span>
      </Link>

      <div className="hinweis-steuerung">
        <div className="hinweis-punkte" role="group" aria-label={t('punkte')}>
          {HINWEISE.map((hinweis, i) => (
            <button
              key={hinweis.id}
              type="button"
              className="hinweis-punkt"
              aria-current={i === index ? 'true' : undefined}
              aria-label={t('punkt', {
                index: i + 1,
                gesamt: HINWEISE.length,
                name: texte[hinweis.id].name,
              })}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button type="button" className="hinweis-schliessen" aria-label={t('schliessen')} onClick={ausblenden}>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path
              d="M3.2 3.2l9.6 9.6M12.8 3.2L3.2 12.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
