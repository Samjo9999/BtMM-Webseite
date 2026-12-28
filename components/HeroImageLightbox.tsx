'use client'

import { useTranslations } from 'next-intl'
import { BildKnopf } from '@/components/BildKnopf'
import { bildOeffnen } from '@/lib/bildOeffnen'

interface HeroImageLightboxProps {
  src: string
  alt: string
}

export function HeroImageLightbox({ src, alt }: HeroImageLightboxProps) {
  const t = useTranslations('common')

  return (
    <>
      {/* Klickfläche über dem ganzen Kopfbild */}
      <button
        type="button"
        onClick={() => bildOeffnen({ src, alt })}
        aria-label={t('ui.bild_vergroessern', { alt })}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          zIndex: 1,
          cursor: 'zoom-in',
          background: 'transparent',
          border: 'none',
          padding: 0,
        }}
      />
      <BildKnopf src={src} alt={alt} />
    </>
  )
}
