import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { SoftwareSeite, softwareMetadata } from '@/components/software/SoftwareSeite'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return softwareMetadata('energiemanager', params.locale)
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return <SoftwareSeite softwareKey="energiemanager" locale={locale} />
}
