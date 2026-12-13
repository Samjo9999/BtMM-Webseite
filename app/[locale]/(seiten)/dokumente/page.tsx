import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { DokumenteLeiste } from '@/components/editorial/DokumenteLeiste'
import { EditorialHtml, loadEditorialHtml } from '@/components/editorial/EditorialHtml'
import { editorialMetadata } from '@/components/editorial/EditorialPage'
import type { Locale } from '@/i18n'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return editorialMetadata('dokumente', params.locale)
}

export default function Page({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale)
  const html = loadEditorialHtml('dokumente', params.locale as Locale)
  const [kopf, rest] = html.split('<!-- dok-bar -->')
  return (
    <>
      <EditorialHtml html={kopf} />
      <section className="ed-band" id="hinweis" style={{ paddingTop: 0 }}>
        <DokumenteLeiste />
      </section>
      {rest ? <EditorialHtml html={rest} /> : null}
    </>
  )
}
