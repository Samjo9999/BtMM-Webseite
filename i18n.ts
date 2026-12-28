import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

export const locales = ['de', 'en', 'zh', 'es', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'fr'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'de'
export const rtlLocales: Locale[] = ['ar']

export default getRequestConfig(async ({ requestLocale }) => {
  // Validate locale
  const locale = await requestLocale
  if (!locale || !locales.includes(locale as Locale)) notFound()

  const loadMessages = async (ns: string) => {
    try {
      return (await import(`./messages/${locale}/${ns}.json`)).default
    } catch {
      try {
        return (await import(`./messages/en/${ns}.json`)).default
      } catch {
        return {}
      }
    }
  }

  const [
    common, home, konzept, koerperarbeit, faq, presse, angebote, app, zellen, rechner, heroBilder,
    editorial, idee, soFunktioniertEs, gemeinschaft, derWeg, mitmachen, ehrlichGesagt, shop, ueberSamjo, dokumenteSeite,
    hinweis,
  ] = await Promise.all([
    loadMessages('common'),
    loadMessages('home'),
    loadMessages('konzept'),
    loadMessages('koerperarbeit'),
    loadMessages('faq'),
    loadMessages('presse'),
    loadMessages('angebote'),
    loadMessages('app'),
    loadMessages('zellen'),
    loadMessages('rechner'),
    loadMessages('heroBilder'),
    loadMessages('editorial'),
    loadMessages('idee'),
    loadMessages('so-funktioniert-es'),
    loadMessages('gemeinschaft'),
    loadMessages('der-weg'),
    loadMessages('mitmachen'),
    loadMessages('ehrlich-gesagt'),
    loadMessages('shop'),
    loadMessages('ueber-samjo'),
    loadMessages('dokumenteSeite'),
    loadMessages('hinweis'),
  ])

  // Interessenliste: alle Sprachen in einer Datei (messages/interesse.json), Fallback Englisch
  const interesseAlle = (await import('./messages/interesse.json')).default as Record<string, Record<string, string>>
  const interesse = interesseAlle[locale] ?? interesseAlle.en
  // Vormerken und Shop-Warteliste: vorerst nur Deutsch, Fallback Deutsch
  const vormerkenAlle = (await import('./messages/vormerken.json')).default as Record<string, Record<string, string>>
  const vormerken = vormerkenAlle[locale] ?? vormerkenAlle.de

  return {
    locale,
    messages: {
      common, home, konzept, koerperarbeit, faq, presse, angebote, app, interesse, vormerken, zellen, rechner, heroBilder,
      editorial, idee, 'so-funktioniert-es': soFunktioniertEs, gemeinschaft, 'der-weg': derWeg,
      mitmachen, 'ehrlich-gesagt': ehrlichGesagt, shop, 'ueber-samjo': ueberSamjo, dokumenteSeite, hinweis,
    },
  }
})
