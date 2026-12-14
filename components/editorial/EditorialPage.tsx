import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import type { Locale } from '@/i18n'
import { seitenMeta } from '@/lib/seiten'
import {
  EditorialHtml,
  loadEditorialHtml,
  loadEditorialMeta,
} from '@/components/editorial/EditorialHtml'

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
  return <EditorialHtml html={html} />
}
