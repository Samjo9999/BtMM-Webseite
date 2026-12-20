'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { locales, type Locale } from '@/i18n'
import { BRAND_LONG } from '@/lib/brand'
import {
  APP_LOGIN_URL,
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

function LanguageSwitcher({ locale }: { locale: Locale }) {
  const t = useTranslations('common')
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const getLocalizedHref = (targetLocale: string) => {
    const rest = barePath(pathname)
    return `/${targetLocale}${rest === '/' ? '' : rest}`
  }

  return (
    <div className="ed-lang">
      <button
        type="button"
        className="ed-lang-btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t('ui.sprache_waehlen')}
      >
        {locale.toUpperCase()}
      </button>
      {open ? (
        <div className="ed-lang-menu" role="listbox">
          {locales.map((loc) => (
            <Link
              key={loc}
              href={getLocalizedHref(loc)}
              onClick={() => setOpen(false)}
              aria-current={loc === locale ? 'true' : undefined}
            >
              {t(`language.${loc}`)}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function EditorialHeader({ locale }: { locale: Locale }) {
  const t = useTranslations('common')
  const te = useTranslations('editorial')
  const pathname = usePathname()
  const currentLocale = (useLocale() || locale) as Locale

  const l = (href: string) => `/${currentLocale}${href === '/' ? '' : href}`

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
        {/* Werbebalken: nur neue Angebote sichtbar machen (Samjo, 20.12.2026),
            nicht die vollständige Software-Liste. Neue Angebote sind in der
            Angebote-Liste als „Neu“ markiert. */}
        <Link
          href={l('/angebote')}
          aria-current={isCurrent(pathname, '/angebote') ? 'page' : undefined}
          style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          {te('topBar.software')}
        </Link>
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
          <a
            className="ed-login-top"
            href={APP_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('nav.login')}
          </a>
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

          <LanguageSwitcher key={pathname} locale={currentLocale} />

          <details className="ed-menu" key={`menu-${pathname}`}>
            <summary>{te('cta.menue')}</summary>
            <nav aria-label={te('aria.menue')}>
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={l(item.href)}
                  aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                >
                  {item.key === 'start' ? te('nav.start') : te(`nav.${item.key}`)}
                </Link>
              ))}
              <a href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer">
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
