import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { SectionReveal } from '@/components/AnimatedCounter'
import { HeroImageLightbox } from '@/components/HeroImageLightbox'
import { AngeboteAccordion } from '@/components/AngeboteAccordion'
import { BtmmShopKarte } from '@/components/BtmmShopKarte'
import { ZehnfingerTrainerKarte } from '@/components/ZehnfingerTrainerKarte'
import { HERO } from '@/lib/heroBilder'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('angebote')
  const locale = await getLocale()
  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

export default async function AngebotePage() {
  const tHero = await getTranslations('heroBilder')
  const t = await getTranslations('angebote')

  return (
    <>
      {/* Hero */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#1a1505',
        padding: '5rem 1.5rem 4rem',
        textAlign: 'center',
      }}>
        <Image
          src={HERO.h07}
          alt={tHero('h07')}
          fill
          style={{ objectFit: 'cover' }}
          priority
        />
        <HeroImageLightbox
          src={HERO.h07}
          alt={tHero('h07')}
        />
        <div className="hero-text" style={{ maxWidth: 680, position: 'relative', zIndex: 2 }}>
          <SectionReveal>
            <h1 style={{
              fontFamily: 'var(--font-garamond)',
              fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
              color: 'var(--btb-creme)',
              marginBottom: '1rem',
              textShadow: '0 2px 8px rgba(0,0,0,0.4)',
            }}>
              {t('hero.titel')}
            </h1>
            <p style={{
              color: 'var(--btb-oliv)',
              fontSize: '1.1rem',
              fontFamily: 'var(--font-garamond)',
              fontStyle: 'italic',
              textShadow: '0 1px 4px rgba(0,0,0,0.4)',
            }}>
              {t('hero.untertitel')}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Angebote */}
      <section className="section" style={{ background: 'var(--btb-creme)', position: 'relative', overflow: 'hidden' }}>
        <div className="container-btb" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <SectionReveal>
            {/* Reihenfolge: zuerst Back to Balance (Liste), darunter Shop und Trainer. */}
            <AngeboteAccordion>
              <BtmmShopKarte />
              <ZehnfingerTrainerKarte />
            </AngeboteAccordion>
            {/* Teststand: Kombinationen Back to Balance + Unverpackt und Unverpackt + Bocadillos.
                Nur unverbindliches Interesse, keine Bestellung, keine Zahlung. */}
            <div style={{ marginTop: '2.5rem', borderTop: '2px solid var(--btb-oliv)', paddingTop: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-garamond)', color: 'var(--btb-oliv)', marginBottom: '0.75rem' }}>
                Teststand: Standbeine kombiniert
              </h2>
              <p style={{ lineHeight: 1.7, marginBottom: '1rem' }}>
                Back to Balance + Unverpackt-Wochenkiste und Unverpackt + Bocadillos:
                Stell dir deine Kiste zusammen und zeig unverbindlich Interesse –
                keine Bestellung, keine Zahlung.
              </p>
              <Link href={`/${locale}/teststand`} style={{ color: 'var(--btb-rot)', fontWeight: 500 }}>
                Zum Teststand
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
