import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { EditorialHtml, loadEditorialHtml } from '@/components/editorial/EditorialHtml'
import { editorialMetadata } from '@/components/editorial/EditorialPage'
import { ContactForm } from '@/components/ContactForm'
import type { Locale } from '@/i18n'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return editorialMetadata('kontakt', params.locale)
}

export default function Page({ params }: { params: { locale: string } }) {
  setRequestLocale(params.locale)
  const html = loadEditorialHtml('kontakt', params.locale as Locale)
  return (
    <>
      <EditorialHtml html={html} />
      <div className="ed-wrap ed-form">
        <ContactForm typ="kontakt" variant="editorial" />
      </div>
    </>
  )
}
