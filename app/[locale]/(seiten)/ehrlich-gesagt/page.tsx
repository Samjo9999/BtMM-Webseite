import type { Metadata } from 'next'
import { EditorialPage, editorialMetadata } from '@/components/editorial/EditorialPage'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return editorialMetadata('ehrlich-gesagt', params.locale)
}

export default function Page({ params }: { params: { locale: string } }) {
  return <EditorialPage params={params} page="ehrlich-gesagt" />
}
