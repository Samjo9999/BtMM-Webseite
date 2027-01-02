import createNextIntlPlugin from 'next-intl/plugin'
import { ALT_NACH_NEU } from './lib/dokumente-web.mjs'

const withNextIntl = createNextIntlPlugin('./i18n.ts')

// Tür-KI: Oberfläche nur, wenn TUER_KI_ENABLED und WISSEN_LLM_ENABLED beim Build an sind (Default aus).
// Die Route /api/tuer-ki prüft beide Schalter zusätzlich zur Laufzeit (sofortige Notbremse).
const an = (v) => ['1', 'true', 'on', 'yes'].includes(String(v || '').trim().toLowerCase())
const TUER_KI_UI = an(process.env.TUER_KI_ENABLED) && an(process.env.WISSEN_LLM_ENABLED)

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Mittelspur heißt seit 24.12.2026 Mittelpfad. Alte Links aus Flyern, Videos und Beiträgen bleiben gültig.
    const mittelpfad = [
      { source: '/downloads/BtMM-Mittelspur-:version.apk', destination: '/downloads/Mittelpfad-1.0.134.apk', permanent: false },
      { source: '/downloads/BtMM-Mittelpfad-:version.apk', destination: '/downloads/Mittelpfad-1.0.134.apk', permanent: false },
      { source: '/mittelspur/:pfad*', destination: '/de/mittelpfad/:pfad*', permanent: true },
      { source: '/:locale/mittelspur/:pfad*', destination: '/:locale/mittelpfad/:pfad*', permanent: true },
    ]
    const datenschutz = [
      { source: '/de/datenschutz', destination: '/de/impressum#datenschutz', permanent: true },
      { source: '/datenschutz', destination: '/de/impressum#datenschutz', permanent: true },
    ]
    // Alte Dokumentseiten und PDFs (vor 25.11.2026) -> neue Dokumentseiten, damit nur eine Fassung gilt.
    const alt = Object.entries(ALT_NACH_NEU).flatMap(([alt, neu]) => [
      { source: `/:locale/dokumente/${alt}`, destination: `/:locale/dokumente/${neu}`, permanent: true },
      { source: `/dokumente/${alt}.pdf`, destination: `/de/dokumente/${neu}`, permanent: true },
    ])
    // So funktioniert's und der frühere Lernpfad führen auf „Einfach erklärt“.
    const lernpfad = [
      { source: '/so-funktionierts', destination: '/de/einfach-erklaert', permanent: false },
      { source: '/:locale/so-funktionierts', destination: '/:locale/einfach-erklaert', permanent: false },
      { source: '/lernpfad', destination: '/de/einfach-erklaert', permanent: true },
      { source: '/:locale/lernpfad', destination: '/:locale/einfach-erklaert', permanent: true },
    ]
    // Editorial-Fusion: alte Konzept-/FAQ-URLs → neue Seiten. /faq bleibt erreichbar (Redirect).
    const editorial = [
      { source: '/:locale/faq', destination: '/:locale/ehrlich-gesagt#fragen', permanent: true },
      { source: '/faq', destination: '/de/ehrlich-gesagt#fragen', permanent: true },
      { source: '/:locale/offene-fragen', destination: '/:locale/ehrlich-gesagt', permanent: true },
      { source: '/offene-fragen', destination: '/de/ehrlich-gesagt', permanent: true },
      { source: '/:locale/konzept/wirtschaft', destination: '/:locale/so-funktioniert-es', permanent: true },
      { source: '/:locale/konzept/gemeinschaft', destination: '/:locale/gemeinschaft', permanent: true },
      { source: '/:locale/konzept/international', destination: '/:locale/der-weg', permanent: true },
      { source: '/:locale/konzept/nachhaltigkeit', destination: '/:locale/idee', permanent: true },
      { source: '/:locale/konzept', destination: '/:locale/idee', permanent: true },
      { source: '/konzept', destination: '/de/idee', permanent: true },
      { source: '/:locale/nachhaltigkeit', destination: '/:locale/idee', permanent: true },
      { source: '/:locale/gruendung', destination: '/:locale/der-weg', permanent: false },
      { source: '/:locale/was-du-sparst', destination: '/:locale/so-funktioniert-es#ersparnis', permanent: false },
      { source: '/:locale/kosten', destination: '/:locale/mitmachen', permanent: false },
      { source: '/:locale/geldfluss', destination: '/:locale/so-funktioniert-es#verteilung', permanent: false },
      // Tür-KI → integrierte BtMM-KI (Scaleway, gleiche Env-Vars)
      { source: '/tuer', destination: '/de/btmm-ki', permanent: false },
      { source: '/tuer/', destination: '/de/btmm-ki', permanent: false },
      { source: '/tuer/index.html', destination: '/de/btmm-ki', permanent: false },
      { source: '/:locale/tuer', destination: '/:locale/btmm-ki', permanent: false },
      { source: '/:locale/tuer/', destination: '/:locale/btmm-ki', permanent: false },
    ]
    // Das frühere Einstiegsdokument „BtMM einfach erklärt“ ist durch den Businessplan BtMM ersetzt.
    const businessplan = [
      { source: '/dokumente/00-einfach-erklaert', destination: '/pdf/Businessplan_BtMM.pdf', permanent: true },
      { source: '/:locale/dokumente/00-einfach-erklaert', destination: '/pdf/Businessplan_BtMM.pdf', permanent: true },
      { source: '/dokumente/00-einfach-erklaert.pdf', destination: '/pdf/Businessplan_BtMM.pdf', permanent: true },
      { source: '/:locale/dokumente/00-einfach-erklaert.pdf', destination: '/pdf/Businessplan_BtMM.pdf', permanent: true },
      { source: '/pdf/00-einfach-erklaert.pdf', destination: '/pdf/Businessplan_BtMM.pdf', permanent: true },
    ]
    // Alter PDF-Pfad /dokumente/<slug>.pdf -> heutiger Ablageort /pdf/<slug>.pdf (permanent).
    // Steht nach den Umbenennungen oben, damit alte Slugs weiter auf ihre Dokumentseite fuehren.
    const pdfAlt = [
      { source: '/dokumente/:slug.pdf', destination: '/pdf/:slug.pdf', permanent: true },
      { source: '/:locale/dokumente/:slug.pdf', destination: '/pdf/:slug.pdf', permanent: true },
    ]
    return [...mittelpfad, ...datenschutz, ...businessplan, ...alt, ...pdfAlt, ...lernpfad, ...editorial]
  },
  async rewrites() {
    return [
      { source: '/dokumente/:slug.md', destination: '/api/dokumente-md/:slug' },
      {
        source: '/tuer/ki-schalter.js',
        destination: TUER_KI_UI ? '/tuer/ki-schalter-an.js' : '/tuer/ki-schalter-aus.js',
      },
      {
        source: '/vorschau/wissen-chat/index-public.json',
        destination: '/wissen/index-public.json',
      },
      {
        source: '/vorschau/bewertung-chat-feedback/index-public.json',
        destination: '/wissen/index-public.json',
      },
      // Statische Tür-Assets bleiben erreichbar; /tuer selbst leitet auf /btmm-ki um.
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xcngmshjuqoucdlgikao.supabase.co',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
}

export default withNextIntl(nextConfig)
