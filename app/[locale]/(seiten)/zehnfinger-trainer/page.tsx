import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { SoftwareSeite, softwareMetadata } from '@/components/software/SoftwareSeite'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return softwareMetadata('zehnfingerTrainer', params.locale)
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return <SoftwareSeite softwareKey="zehnfingerTrainer" locale={locale} />
}
