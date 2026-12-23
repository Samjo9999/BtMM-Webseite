import Link from 'next/link'
import type { Metadata } from 'next'

export const MITTELSPUR_TABS = [
  { pfad: '/mittelspur', name: 'Überblick' },
  { pfad: '/mittelspur/selbstentwicklung', name: 'Selbstentwicklung' },
  { pfad: '/mittelspur/patienten', name: 'Patientinnen und Patienten' },
  { pfad: '/mittelspur/fachpersonal', name: 'Fachpersonal' },
  { pfad: '/mittelspur/preise', name: 'Preise' },
  { pfad: '/mittelspur/philosophie', name: 'Philosophie' },
] as const

export type MittelspurPfad = (typeof MITTELSPUR_TABS)[number]['pfad']

export function mittelspurMetadata(pfad: MittelspurPfad, locale: string, titel: string, beschreibung: string): Metadata {
  const url = `https://b-t-m-m.com/${locale}${pfad}`
  return {
    title: { absolute: `${titel} | Mittelspur` },
    description: beschreibung,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'Mittelspur', title: titel, description: beschreibung, url },
  }
}

/** Reiter unter dem Kopf, auf jeder Mittelspur-Seite gleich. */
export function MittelspurTabs({ aktiv, locale }: { aktiv: MittelspurPfad; locale: string }) {
  return (
    <nav className="ms-tabs" aria-label="Mittelspur">
      <ul>
        {MITTELSPUR_TABS.map((t) => (
          <li key={t.pfad}>
            <Link href={`/${locale}${t.pfad}`} aria-current={t.pfad === aktiv ? 'page' : undefined}>{t.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function MittelspurFoto() {
  return (
    <a className="ms-foto" href="https://unsplash.com/de/fotos/waldbaume-jFCViYFYcus" target="_blank" rel="noopener noreferrer">
      Foto: Lukasz Szmigiel / Unsplash
    </a>
  )
}

/** Kompakter Kopf für die Unterseiten. */
export function MittelspurKopf({ aktiv, locale, titel, text }: { aktiv: MittelspurPfad; locale: string; titel: string; text: string }) {
  return (
    <>
      <section className="ms-hero ms-hero-klein">
        <div className="ms-hero-text">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="ms-logo"><img src="/images/mittelspur-pfeil.webp" width={253} height={598} alt="" /></div>
          <div>
            <h1>{titel}</h1>
            <p>{text}</p>
          </div>
        </div>
        <MittelspurFoto />
      </section>
      <MittelspurTabs aktiv={aktiv} locale={locale} />
    </>
  )
}

export function MittelspurKrise() {
  return (
    <section className="ed-band ed-tint ms-krise" id="krise">
      <div className="ed-wrap">
        <div className="sr-kopf">
          <h2>Hilfe in einer Krise</h2>
          <p>Mittelspur hat keine Notfallfunktion. Wenn es dringend ist, bitte hier anrufen.</p>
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
