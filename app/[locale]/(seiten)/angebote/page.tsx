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
  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

const SOFTWARE_BUTTON: Record<string, string> = {
  de: 'Softwarelösungen ansehen',
  en: 'View software solutions',
  es: 'Ver soluciones de software',
  fr: 'Voir les solutions logicielles',
  pt: 'Ver soluções de software',
  ru: 'Смотреть программные решения',
  zh: '查看软件方案',
  ja: 'ソフトウェアソリューションを見る',
  hi: 'सॉफ़्टवेयर समाधान देखें',
  bn: 'সফটওয়্যার সমাধান দেখুন',
  ar: 'عرض حلول البرمجيات',
}

export default async function AngebotePage() {
  const tHero = await getTranslations('heroBilder')
  const t = await getTranslations('angebote')
  const locale = await getLocale()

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
            <p style={{ marginTop: '1.5rem' }}>
              <Link
                href={`/${locale}/angebote#software`}
                style={{
                  display: 'inline-block',
                  background: '#2b1630',
                  color: '#ffffff',
                  padding: '0.8rem 1.4rem',
                  borderRadius: 999,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {SOFTWARE_BUTTON[locale] ?? SOFTWARE_BUTTON.en}
              </Link>{' '}
              <Link
                href={`/${locale}/software`}
                style={{
                  display: 'inline-block',
                  background: 'transparent',
                  color: 'var(--btb-creme)',
                  border: '2px solid var(--btb-creme)',
                  padding: '0.8rem 1.4rem',
                  borderRadius: 999,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                Software
              </Link>
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Angebote als Akkordeon-Liste, Softwarelösungen sind eigene Einträge darin */}
      <section id="software" className="section" style={{ background: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
        <div className="container-btb" style={{ maxWidth: 800, position: 'relative', zIndex: 1 }}>
          <SectionReveal>
            {/* Reihenfolge: zuerst Back to Balance (Liste), darunter Shop und Trainer. */}
            <h2 style={{ fontFamily: 'var(--font-garamond)', color: 'var(--ink)', marginBottom: '0.5rem' }}>
              {locale === 'de' ? 'Alle Angebote' : 'All offerings'}
            </h2>
            <p style={{ lineHeight: 1.7, marginBottom: '1.5rem', color: 'var(--ink)' }}>
              {locale === 'de'
                ? 'Körperarbeit, Software und geplante Standbeine in einer übersichtlichen Liste – mit ehrlichem Stand zu jedem Angebot. Derzeit findet kein Verkauf statt.'
                : 'Bodywork, shop, PC program and all software solutions in one expandable list.'}
            </p>
            <AngeboteAccordion locale={locale}>
              <BtmmShopKarte />
              <ZehnfingerTrainerKarte />
            </AngeboteAccordion>
            <div style={{ marginTop: '2.5rem', borderTop: '2px solid var(--btb-oliv)', paddingTop: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-garamond)', color: 'var(--plum)', marginBottom: '0.75rem' }}>
                Ich bin interessiert
              </h2>
              <p style={{ lineHeight: 1.7, marginBottom: '1rem', color: 'var(--ink)' }}>
                Einfach kurz schreiben: „Ich bin interessiert.“ Wir kommen auf dich zu,
                wenn es so weit ist. Keine Verpflichtung, kein Verkauf und keine
                Beiträge vor Gründung und Jobcenter-Klärung.
              </p>
              <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a href="mailto:office@b-t-m-m.com?subject=Ich%20bin%20interessiert%3A%20Back%20to%20Balance&body=Hallo%2C%0A%0Aich%20bin%20interessiert%20an%20Back%20to%20Balance%20und%20h%C3%A4tte%20gern%20Kontakt.%0A%0AName%3A%0AAnliegen%3A%0A" style={{ display: 'inline-block', background: '#2b1630', color: '#ffffff', padding: '0.8rem 1.4rem', borderRadius: 999, fontWeight: 700, textDecoration: 'none' }}>
                  Back to Balance kontaktieren
                </a>
                <a href="mailto:office@b-t-m-m.com?subject=Ich%20bin%20interessiert%3A%20Tester%20werden&body=Hallo%2C%0A%0Aich%20bin%20interessiert%20und%20m%C3%B6chte%20Tester%20werden.%20Bitte%20kommt%20auf%20mich%20zu%2C%20wenn%20es%20so%20weit%20ist.%0A%0AName%3A%0AWas%20ich%20testen%20m%C3%B6chte%3A%0A" style={{ display: 'inline-block', border: '2px solid var(--ink)', color: 'var(--ink)', padding: '0.8rem 1.4rem', borderRadius: 999, fontWeight: 700, textDecoration: 'none' }}>
                  Tester werden
                </a>
                <a href="mailto:office@b-t-m-m.com?subject=Ich%20bin%20interessiert%3A%20BtMM-Mitglied%20werden&body=Hallo%2C%0A%0Aich%20bin%20interessiert%2C%20BtMM-Mitglied%20zu%20werden.%20Bitte%20kommt%20auf%20mich%20zu%2C%20wenn%20es%20so%20weit%20ist.%0A%0AName%3A%0AOrt%3A%0A" style={{ display: 'inline-block', border: '2px solid var(--ink)', color: 'var(--ink)', padding: '0.8rem 1.4rem', borderRadius: 999, fontWeight: 700, textDecoration: 'none' }}>
                  Ich bin interessiert: Mitglied werden
                </a>
              </p>
            </div>
            {/* Teststand: Kombinationen Back to Balance + Unverpackt und Unverpackt + Bocadillos.
                Nur unverbindliches Interesse, keine Bestellung, keine Zahlung. */}
            <div style={{ marginTop: '2.5rem', borderTop: '2px solid var(--btb-oliv)', paddingTop: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-garamond)', color: 'var(--plum)', marginBottom: '0.75rem' }}>
                In Vorbereitung: Standbeine kombiniert
              </h2>
              <p style={{ lineHeight: 1.7, marginBottom: '1rem', color: 'var(--ink)' }}>
                Back to Balance mit Unverpackt-Wochenkiste sowie Unverpackt mit Bocadillos werden vorbereitet. Unverbindliches Interesse ist möglich – keine Bestellung und keine Zahlung.
              </p>
              <Link href={`/${locale}/teststand`} style={{ color: 'var(--plum)', fontWeight: 500 }}>
                Zum Teststand
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
