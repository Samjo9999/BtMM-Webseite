import type { Metadata } from 'next'
import { EditorialPage, editorialMetadata } from '@/components/editorial/EditorialPage'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return editorialMetadata('index', params.locale, 'start')
}

export default function HomePage({ params }: { params: { locale: string } }) {
  return <EditorialPage params={params} page="index" />
}
