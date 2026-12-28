import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { BtmmKiChat } from '@/components/BtmmKiChat'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: 'editorial' })
  return {
    title: t('ki.titel'),
    description: t('ki.lead'),
    alternates: { canonical: `https://b-t-m-m.com/${params.locale}/btmm-ki` },
  }
}

export default async function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <section className="ed-band ed-page">
      <div className="ed-wrap">
        <BtmmKiChat />
      </div>
    </section>
  )
}
