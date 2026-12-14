import { setRequestLocale } from 'next-intl/server'
import { getTranslations } from 'next-intl/server'
import { vormerkenAktiv, vormerkenEdgeUrl } from '@/lib/vormerken.mjs'
import { VormerkenForm } from './VormerkenForm'

// Gemeinsamer Seitenrahmen im Papier-und-Tinte-Stil.
export async function VormerkenSeite({ locale, seite }: { locale: string; seite: 'vormerken' | 'warteliste' }) {
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'vormerken' })
  const warteliste = seite === 'warteliste'
  return (
    <section className="ed-band ed-phead vm-seite">
      <div className="ed-wrap">
        <div>
          <span className="ed-label">{warteliste ? t('titel_warteliste') : t('titel_vormerken')}</span>
          <h1>{warteliste ? t('text_warteliste') : t('titel_vormerken')}</h1>
          {!warteliste && <p className="ed-lead">{t('text_vormerken')}</p>}
          <VormerkenForm seite={seite} aktiv={vormerkenAktiv()} edgeUrl={vormerkenEdgeUrl()} />
        </div>
      </div>
    </section>
  )
}
