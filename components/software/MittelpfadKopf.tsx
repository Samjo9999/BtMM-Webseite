import Link from 'next/link'
import type { Metadata } from 'next'
import { BildKnopf } from '@/components/BildKnopf'

export const MITTELPFAD_TABS = [
  { pfad: '/mittelpfad', name: 'Überblick' },
  { pfad: '/mittelpfad/selbstentwicklung', name: 'Selbstentwicklung' },
  { pfad: '/mittelpfad/patienten', name: 'Patientinnen und Patienten' },
  { pfad: '/mittelpfad/fachpersonal', name: 'Fachpersonal' },
  { pfad: '/mittelpfad/preise', name: 'Preise' },
  { pfad: '/mittelpfad/philosophie', name: 'Philosophie' },
] as const

/** Steht auf jeder Mittelpfad-Seite oben im Kopf. */
export const MITTELPFAD_HINWEIS = 'Keine Diagnose, keine Therapie, kein Heilversprechen.'

export type MittelpfadPfad = (typeof MITTELPFAD_TABS)[number]['pfad']

export function mittelpfadMetadata(pfad: MittelpfadPfad, locale: string, titel: string, beschreibung: string): Metadata {
  const url = `https://b-t-m-m.com/${locale}${pfad}`
  return {
    title: { absolute: `${titel} | Mittelpfad` },
    description: beschreibung,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'Mittelpfad', title: titel, description: beschreibung, url },
  }
}

/** Reiter unter dem Kopf, auf jeder Mittelpfad-Seite gleich. */
export function MittelpfadTabs({ aktiv, locale }: { aktiv: MittelpfadPfad; locale: string }) {
  return (
    <nav className="ms-tabs" aria-label="Mittelpfad">
      <ul>
        {MITTELPFAD_TABS.map((t) => (
          <li key={t.pfad}>
            <Link href={`/${locale}${t.pfad}`} aria-current={t.pfad === aktiv ? 'page' : undefined}>{t.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Ein Klick auf eine freie Stelle im Kopf öffnet dieses Bild groß (BildAnsicht). */
export const MITTELPFAD_BILD = '/images/mittelpfad-waldweg.webp'
const WALDWEG = { src: MITTELPFAD_BILD, alt: 'Ein Waldweg biegt zwischen hohen Bäumen ab' }

/** Hintergrundfoto des Kopfs: Knopf zur Großansicht und Name des Fotografen. */
export function MittelpfadFoto() {
  return (
    <>
    <BildKnopf {...WALDWEG} />
    <a className="ms-foto" href="https://unsplash.com/de/fotos/waldbaume-jFCViYFYcus" target="_blank" rel="noopener noreferrer">
      Foto: Lukasz Szmigiel / Unsplash
    </a>
    </>
  )
}

/** Kompakter Kopf für die Unterseiten. */
export function MittelpfadKopf({ aktiv, locale, titel, text }: { aktiv: MittelpfadPfad; locale: string; titel: string; text: string }) {
  return (
    <>
      <section className="ms-hero ms-hero-klein" data-bild={MITTELPFAD_BILD}>
        <div className="ms-hero-text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="ms-logo"><img src="/images/mittelpfad-logo.svg" width={188} height={416} alt="" /></div>
          <div>
            <h1>{titel}</h1>
            <p>{text}</p>
            <p className="ms-hinweis">{MITTELPFAD_HINWEIS}</p>
          </div>
        </div>
        <MittelpfadFoto />
      </section>
      <MittelpfadTabs aktiv={aktiv} locale={locale} />
    </>
  )
}

export function MittelpfadKrise() {
  return (
    <section className="ed-band ed-tint ms-krise" id="krise">
      <div className="ed-wrap">
        <div className="sr-kopf">
          <h2>Hilfe in einer Krise</h2>
          <p>Mittelpfad hat keine Notfallfunktion. Wenn es dringend ist, bitte hier anrufen.</p>
        </div>
        <dl>
          <div><dt>Notruf</dt><dd><a href="tel:112">112</a></dd></div>
          <div><dt>Ärztlicher Bereitschaftsdienst</dt><dd><a href="tel:116117">116 117</a></dd></div>
          <div><dt>Telefonseelsorge, kostenlos und rund um die Uhr</dt><dd><a href="tel:08001110111">0800 111 0 111</a></dd></div>
        </dl>
      </div>
    </section>
  )
}
