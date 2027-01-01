/** Editorial-Hauptnavigation und Nebenlinks (Papier-und-Tinte-Struktur). */
import { MAIL } from '@/lib/mail'

export const EDITORIAL_MAIN_NAV = [
  { href: '/idee', key: 'idee' },
  { href: '/so-funktioniert-es', key: 'soFunktioniertEs' },
  { href: '/gemeinschaft', key: 'gemeinschaft' },
  { href: '/der-weg', key: 'derWeg' },
  { href: '/mitmachen', key: 'mitmachen' },
  { href: '/ehrlich-gesagt', key: 'ehrlichGesagt' },
] as const

export const EDITORIAL_TOP_NAV = [
  { href: '/angebote', key: 'angebote' },
  { href: '/software', key: 'software' },
  { href: '/space-ride', key: 'spaceRide' },
  { href: '/app', key: 'app' },
  { href: '/shop', key: 'shop' },
  { href: '/ueber-samjo', key: 'ueberSamjo' },
  { href: '/dokumente', key: 'dokumente' },
] as const

export const EDITORIAL_EXTRA_NAV = [
  { href: '/zellen', key: 'zellen' },
  { href: '/koerperarbeit', key: 'koerperarbeit' },
  { href: '/chronik', key: 'chronik' },
  { href: '/fuer-dich', key: 'fuerDich' },
  { href: '/einfach-erklaert', key: 'lernpfad' },
  { href: '/bildung', key: 'bildung' },
  { href: '/allkreis', key: 'allkreis' },
  { href: '/mittelpfad', key: 'mittelpfad' },
  { href: '/taktwelle', key: 'taktwelle' },
  { href: '/wahrer-preis', key: 'wahrerPreis' },
  { href: '/energiemanager', key: 'energiemanager' },
  { href: '/zehnfinger-trainer', key: 'zehnfingerTrainer' },
  { href: '/pos', key: 'pos' },
  { href: '/kronenhorn', key: 'kronenhorn' },
  { href: '/space-ride/leitplanken', key: 'spaceRideLeitplanken' },
  { href: '/rechner', key: 'rechner' },
  { href: '/btmm-ki', key: 'btmmKi' },
  { href: '/kontakt', key: 'kontakt' },
  { href: '/presse', key: 'presse' },
  { href: '/impressum', key: 'impressum' },
] as const

export const KONTAKT_MAIL = MAIL.kontakt
export const APP_LOGIN_URL = 'https://app.b-t-m-m.com/'

/** Alte Pfade → neue Editorial-Routen (ohne Locale-Prefix). */
export const EDITORIAL_REDIRECTS: { source: string; destination: string; permanent?: boolean }[] = [
  { source: '/faq', destination: '/ehrlich-gesagt#fragen', permanent: true },
  { source: '/offene-fragen', destination: '/ehrlich-gesagt', permanent: true },
  { source: '/konzept', destination: '/idee', permanent: true },
  { source: '/konzept/wirtschaft', destination: '/so-funktioniert-es', permanent: true },
  { source: '/konzept/gemeinschaft', destination: '/gemeinschaft', permanent: true },
  { source: '/konzept/international', destination: '/der-weg', permanent: true },
  { source: '/konzept/nachhaltigkeit', destination: '/idee', permanent: true },
  { source: '/nachhaltigkeit', destination: '/idee', permanent: true },
  { source: '/gruendung', destination: '/der-weg', permanent: true },
  { source: '/was-du-sparst', destination: '/so-funktioniert-es#ersparnis', permanent: false },
  { source: '/kosten', destination: '/mitmachen', permanent: false },
  { source: '/geldfluss', destination: '/so-funktioniert-es#verteilung', permanent: false },
  { source: '/tuer', destination: '/btmm-ki', permanent: false },
  { source: '/tuer/', destination: '/btmm-ki', permanent: false },
]
