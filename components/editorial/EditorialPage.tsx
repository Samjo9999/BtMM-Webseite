import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n'
import { seitenMeta } from '@/lib/seiten'
import {
  EditorialHtml,
  loadEditorialHtml,
  loadEditorialMeta,
} from '@/components/editorial/EditorialHtml'
import { HymnePlayer } from '@/components/editorial/HymnePlayer'

type Props = { params: { locale: string }; page: string; seitenKey?: Parameters<typeof seitenMeta>[0] }

export function editorialMetadata(page: string, locale: string, seitenKey?: Parameters<typeof seitenMeta>[0]): Metadata {
  const meta = loadEditorialMeta(page, locale)
  if (seitenKey) {
    return seitenMeta(seitenKey, locale, { titel: meta.titel, beschreibung: meta.beschreibung })
  }
  return {
    title: meta.titel,
    description: meta.beschreibung,
    alternates: { canonical: `https://b-t-m-m.com/${locale}${page === 'index' ? '' : `/${page}`}` },
  }
}

export function EditorialPage({ params: { locale }, page }: Props) {
  setRequestLocale(locale)
  const html = loadEditorialHtml(page, locale as Locale)
  if (page === 'mitmachen') {
    const marker = '<section class="ed-band" id="stufen">'
    const idx = html.indexOf(marker)
    if (idx >= 0) {
      return (
        <>
          <EditorialHtml html={html.slice(0, idx)} />
          <HymnePlayer locale={locale} />
          <EditorialHtml html={html.slice(idx)} />
        </>
      )
    }
    return (
      <>
        <EditorialHtml html={html} />
        <HymnePlayer locale={locale} />
      </>
    )
  }
  return <EditorialHtml html={html} />
}
