'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { EDITORIAL_MAIN_NAV, EDITORIAL_TOP_NAV, KONTAKT_MAIL } from '@/lib/editorial-nav'

export function EditorialFooter() {
  const t = useTranslations('editorial')
  const tc = useTranslations('common')
  const locale = useLocale()
  const l = (href: string) => `/${locale}${href}`

  return (
    <footer className="ed-footer">
      <div className="ed-footer-wrap">
        <div>
          <Image
            src="/images/editorial/btmm-logo-hell.webp"
            alt=""
            width={56}
            height={56}
          />
          <p>{t('footer.disclaimer')}</p>
        </div>
        <nav aria-label={t('aria.seiten')}>
          {EDITORIAL_MAIN_NAV.map((item) => (
            <Link key={item.href} href={l(item.href)}>
              {t(`nav.${item.key}`)}
            </Link>
          ))}
          {EDITORIAL_TOP_NAV.map((item) => (
            <Link key={item.href} href={l(item.href)}>
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>
        <nav aria-label={t('aria.kontakt')}>
          <a href={`mailto:${KONTAKT_MAIL}`}>{KONTAKT_MAIL}</a>
          <Link href={l('/kontakt')}>{t('nav.kontakt')}</Link>
          <Link href={l('/presse')}>{t('nav.presse')}</Link>
          <Link href={l('/erfahrungen')}>{t('nav.erfahrungen')}</Link>
          <Link href={l('/kombinationen')}>Kombinationen (Teststand)</Link>
          <Link href={l('/teststand')}>{t('nav.teststand')}</Link>
          <Link href={l('/einfach-erklaert')}>{t('footer.lernpfad')}</Link>
          <Link href={l('/bildung')}>{t('nav.bildung')}</Link>
          <Link href={l('/btmm-ki')}>{t('footer.btmmKi')}</Link>
          <Link href={l('/rechner')}>{tc('nav.rechner')}</Link>
          <a href="https://app.b-t-m-m.com/" target="_blank" rel="noopener noreferrer">
            {t('footer.appLogin')}
          </a>
          <Link href={l('/impressum')}>{tc('footer.impressum')}</Link>
          <Link href={l('/impressum#datenschutz')}>{t('nav.datenschutz')}</Link>
          <Link href={l('/buchungsbedingungen')}>{t('nav.buchungsbedingungen')}</Link>
        </nav>
        <p className="ed-fine">
          {t('urheber.kurz')}{' '}
          <Link href={l('/impressum#urheberrecht')}>{t('urheber.mehr')}</Link>
        </p>
        <p className="ed-fine ed-fine-meta">{t('footer.fine')}</p>
      </div>
    </footer>
  )
}
