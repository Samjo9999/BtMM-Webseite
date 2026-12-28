import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { VormerkenSeite } from '@/components/vormerken/VormerkenSeite'

// Schalter VORMERKEN_AKTIV aus (Standard): Seite zeigt nur den Hinweis, das Formular sendet nichts.
export const dynamic = 'force-dynamic'

type P = { params: { locale: string } }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'vormerken' })
  return { title: t('meta_warteliste'), robots: { index: false, follow: true } }
}

export default function Page({ params: { locale } }: P) {
  return <VormerkenSeite locale={locale} seite="warteliste" />
}
