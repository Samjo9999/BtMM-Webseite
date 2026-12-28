'use client'

import { Maximize2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { bildOeffnen } from '@/lib/bildOeffnen'

/** Sichtbarer Knopf oben rechts im Kopfbild, auch mit der Tastatur erreichbar. */
export function BildKnopf({ src, alt }: { src: string; alt: string }) {
  const t = useTranslations('common')
  return (
    <button type="button" className="bild-knopf" onClick={() => bildOeffnen({ src, alt })}>
      <Maximize2 size={14} aria-hidden="true" />
      <span>{t('ui.bild_ansehen')}</span>
    </button>
  )
}
