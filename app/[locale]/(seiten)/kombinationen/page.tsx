import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { KombinationenTest } from '@/components/KombinationenTest'

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  return {
    title: 'Kombinationen – Teststand',
    description:
      'BtMM-Kombinationen als Teststand: Shop und Kapitelvideos mit Messung, Silberhorn, True Cost Scanner und Unverpackt, POS und Buchungsassistent, Guardian-Siegel, SoulTrack-Light, Motivtest, Raumnetz Freiburg und Sauna-Test. Wirtschaften auf Augenhöhe, Start in Freiburg, Ziel weltweit. Kein Verkauf, keine Buchung.',
    alternates: { canonical: `https://b-t-m-m.com/${params.locale}/kombinationen` },
  }
}

export default function Page({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale)
  return <KombinationenTest />
}
