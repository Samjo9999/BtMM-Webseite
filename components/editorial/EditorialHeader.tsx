'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { locales, type Locale } from '@/i18n'
import { BRAND_LONG } from '@/lib/brand'
import {
  EDITORIAL_EXTRA_NAV,
  EDITORIAL_MAIN_NAV,
  EDITORIAL_TOP_NAV,
} from '@/lib/editorial-nav'

function barePath(pathname: string): string {
  for (const loc of locales) {
    if (pathname === `/${loc}`) return '/'
    if (pathname.startsWith(`/${loc}/`)) return pathname.slice(loc.length + 1)
  }
  return pathname
}

function isCurrent(pathname: string, href: string): boolean {
  const bare = barePath(pathname)
  if (href === '/') return bare === '/'
  return bare === href || bare.startsWith(`${href}/`) || bare.startsWith(`${href}#`)
}

export function EditorialHeader({ locale }: { locale: Locale }) {
  const t = useTranslations('common')
  const te = useTranslations('editorial')
  const pathname = usePathname()
  const [langOpen, setLangOpen] = useState(false)
  const menuRef = useRef<HTMLDetailsElement>(null)
  const currentLocale = (useLocale() || locale) as Locale

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false
    setLangOpen(false)
  }, [pathname])

  const l = (href: string) => `/${currentLocale}${href === '/' ? '' : href}`

  const getLocalizedHref = (targetLocale: string) => {
    const rest = barePath(pathname)
    return `/${targetLocale}${rest === '/' ? '' : rest}`
  }

  const menuItems = [
    { href: '/', key: 'start' as const },
    ...EDITORIAL_MAIN_NAV,
    ...EDITORIAL_TOP_NAV,
    ...EDITORIAL_EXTRA_NAV,
  ]

  return (
    <>
      <div className="ed-top">
        <span>{te('topBar.status')}</span>
        <nav aria-label={te('aria.weitereSeiten')}>
          {EDITORIAL_TOP_NAV.map((item) => (
            <Link
              key={item.href}
              href={l(item.href)}
              aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
            >
              {te(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>
      </div>

      <header className="ed-nav">
        <div className="ed-nav-wrap">
          <Link className="ed-brand" href={l('/')} aria-label={te('aria.zurStartseite')}>
            <Image
              src="/images/editorial/btmm-logo.webp"
              alt=""
              width={48}
              height={48}
              priority
            />
            <span>
              Back to Meaning
              <br />
              Maximization
            </span>
          </Link>

          <nav className="ed-main" aria-label={te('aria.hauptnavigation')}>
            {EDITORIAL_MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={l(item.href)}
                aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
              >
                {te(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>

          <Link className="ed-btn ed-btn-solid ed-nav-cta" href={l('/mitmachen#abend')}>
            {te('cta.kennenlernen')}
          </Link>

          <div className="ed-lang">
            <button
              type="button"
              className="ed-lang-btn"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-label={t('ui.sprache_waehlen')}
            >
              {currentLocale.toUpperCase()}
            </button>
            {langOpen && (
              <div className="ed-lang-menu" role="listbox">
                {locales.map((loc) => (
                  <Link
                    key={loc}
                    href={getLocalizedHref(loc)}
                    onClick={() => setLangOpen(false)}
                    aria-current={loc === currentLocale ? 'true' : undefined}
                  >
                    {t(`language.${loc}`)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <details className="ed-menu" ref={menuRef}>
            <summary>{te('cta.menue')}</summary>
            <nav aria-label={te('aria.menue')}>
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={l(item.href)}
                  aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                  onClick={() => {
                    if (menuRef.current) menuRef.current.open = false
                  }}
                >
                  {item.key === 'start' ? te('nav.start') : te(`nav.${item.key}`)}
                </Link>
              ))}
              <a href="https://app.b-t-m-m.com/" target="_blank" rel="noopener noreferrer">
                {t('nav.login')}
              </a>
            </nav>
          </details>
        </div>
      </header>
      <span className="sr-only">{BRAND_LONG}</span>
    </>
  )
}
