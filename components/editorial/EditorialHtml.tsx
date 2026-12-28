import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import { locales, type Locale } from '@/i18n'

const ROOT = join(process.cwd(), 'content/editorial-html')

function rewriteLocaleLinks(html: string, locale: string): string {
  let out = html
  // Absolute locale links /de/... → current locale
  for (const loc of locales) {
    out = out.replaceAll(`href="/${loc}/`, `href="/${locale}/`)
    out = out.replaceAll(`href="/${loc}"`, `href="/${locale}"`)
  }
  // BtMM-KI deep links without locale
  out = out.replaceAll('href="/btmm-ki"', `href="/${locale}/btmm-ki"`)
  // Mailto and external left as-is
  return out
}

/** Lädt den Editorial-Hauptinhalt (vertrauenswürdiges Repo-HTML). */
export function loadEditorialHtml(page: string, locale: Locale): string {
  const localized = join(ROOT, locale, `${page}.html`)
  const fallback = join(ROOT, `${page}.html`)
  const path = existsSync(localized) ? localized : fallback
  const raw = readFileSync(path, 'utf8')
  return rewriteLocaleLinks(raw, locale)
}

export function loadEditorialMeta(page: string, locale?: string): { titel: string; beschreibung: string } {
  const localized = locale ? join(ROOT, locale, `${page}.meta.json`) : ''
  const fallback = join(ROOT, `${page}.meta.json`)
  const path = localized && existsSync(localized) ? localized : fallback
  if (!existsSync(path)) return { titel: 'BtMM', beschreibung: '' }
  return JSON.parse(readFileSync(path, 'utf8')) as { titel: string; beschreibung: string }
}

export function EditorialHtml({ html }: { html: string }) {
  return <div className="ed-content" dangerouslySetInnerHTML={{ __html: html }} />
}
