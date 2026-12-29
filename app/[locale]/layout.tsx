import type { Metadata } from 'next'
import { EB_Garamond, Space_Mono } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales, rtlLocales, type Locale } from '@/i18n'
import { EditorialHeader } from '@/components/editorial/EditorialHeader'
import { HinweisLeiste } from '@/components/editorial/HinweisLeiste'
import { EditorialFooter } from '@/components/editorial/EditorialFooter'
import { BildAnsicht } from '@/components/BildAnsicht'
import { BILD_PRIVAT, BILD_URHEBER } from '@/lib/bildUrheber'
import { ScrollToTop } from '@/components/ScrollToTop'
import { BRAND_FULL } from '@/lib/brand'
import { ZumInhalt } from '@/components/btmm/ZumInhalt'
import { HreflangLinks } from '@/components/btmm/HreflangLinks'
import { OG_BILD, SITE_ICONS, twitterFuer } from '@/lib/seiten'

import '../globals.css'
import '../editorial.css'

const garamond = EB_Garamond({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-eb-garamond',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-mono',
  weight: ['400', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${BRAND_FULL} – Wirtschaften auf Augenhöhe`,
    template: `%s | ${BRAND_FULL}`,
  },
  description:
    'BtMM – Back to Meaning Maximization: Wirtschaften auf Augenhöhe. Geplante Genossenschaft mit Start in Freiburg. Teilen, gleiche Stundenlöhne, gemeinsame Entscheidungen.',
  metadataBase: new URL('https://b-t-m-m.com'),
  icons: SITE_ICONS,
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: BRAND_FULL,
    images: [OG_BILD],
  },
  twitter: twitterFuer(),
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!locales.includes(locale as Locale)) notFound()

  setRequestLocale(locale)

  const messages = await getMessages()
  const isRtl = rtlLocales.includes(locale as Locale)

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      data-theme="light"
      className={`${garamond.variable} ${spaceMono.variable}`}
    >
      <head>
        <HreflangLinks />
      </head>
      <body className="ed-body">
        <NextIntlClientProvider messages={messages}>
          <ZumInhalt locale={locale} />
          <HinweisLeiste />
          <EditorialHeader locale={locale as Locale} />
          <ScrollToTop />
          <main id="inhalt" tabIndex={-1}>
            {children}
          </main>
          <EditorialFooter />
          <BildAnsicht urheber={BILD_URHEBER} privat={BILD_PRIVAT} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
