import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { SoftwareUebersicht } from '@/components/software/SoftwareSeite'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const url = `https://b-t-m-m.com/${params.locale}/software`
  const titel = 'Software – jedes Standbein eine eigene Webseite'
  const beschreibung = 'Alle Software-Standbeine von BtMM mit eigener Webseite: Allkreis, Mittelspur, Taktwelle, Wahrer Preis, Energiemanager, Zehnfinger-Trainer als PC-Programm, POS, Kronenhorn mit Ingame-Bildern und Space Ride. Wirtschaften auf Augenhöhe, Start in Freiburg, Ziel weltweit. BtMM ist noch nicht gegründet.'
  return { title: { absolute: `${titel} | BtMM – Back to Meaning Maximization` }, description: beschreibung, alternates: { canonical: url }, openGraph: { type: 'website', locale: 'de_DE', siteName: 'BtMM – Back to Meaning Maximization', title: titel, description: beschreibung, url } }
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return <SoftwareUebersicht locale={locale} />
}
