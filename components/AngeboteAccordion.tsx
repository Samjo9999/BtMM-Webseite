'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronDown, MapPin, Euro, ArrowRight, Star, Search, CircleCheck } from 'lucide-react'

interface ServiceData {
  id: string
  name: string
  duration_min: number
  price: number | null
  first_session_price: number | null
  bundle_size: number | null
  bundle_price: number | null
  bundle_label: string | null
  show_on_website: boolean
  website_description: string | null
  website_details: string[] | null
  website_sort_order: number
  is_featured: boolean
  category: string | null
  location: string | null
  promotion_active?: boolean
}

interface Angebot {
  id: string
  titel: string
  beschreibung: string
  details: string[]
  ort: string
  kategorie: string
  preis: string
  link: string
  verfuegbar: boolean
  hasPromotion: boolean
  extern?: boolean
  hinweis?: string
  bewertungen?: boolean
  // Kategorienbaum: Art -> Lebensbereich -> Angebot (nur Gefülltes wird gezeigt)
  art: string
  lebensbereich: string
  unterkategorie?: string
  ortPfad: string[]
  status?: string
  neu?: boolean // als neu markiert, erscheint im Werbebalken als neues Angebot
}

const BASE_COMPANY_ID = '396ad7a6-e4d1-4c7d-abc1-ef9f2c4c2da9'
const SERVICES_API_BASE = 'https://xcngmshjuqoucdlgikao.supabase.co/functions/v1/public-booking/services'

// Feste Angebote, unabhängig von der Buchungs-API (Nutzer 20.11.2026: „Mein btb Angebot steht ja.“)
const FESTE_ANGEBOTE: Angebot[] = [
  {
    id: 'back-to-balance',
    titel: 'Back to Balance – Körperarbeit',
    beschreibung: 'Back to Balance ist ganzheitliche Körperarbeit in Freiburg: Zeit für den eigenen Körper, für Wahrnehmung und Entspannung.',
    details: [
      'Einzelsitzungen in Freiburg',
      'Termine nach Absprache',
      'Buchung und Preise auf der BtB-Webseite',
    ],
    ort: 'Freiburg',
    kategorie: 'Körperarbeit',
    preis: 'Preise auf der BtB-Webseite',
    link: 'https://www.backtobalance.online',
    verfuegbar: true,
    hasPromotion: false,
    extern: true,
    art: 'Dienstleistung',
    lebensbereich: 'Körper & Gesundheit',
    unterkategorie: 'Körperarbeit',
    ortPfad: ['Deutschland', 'Baden-Württemberg', 'Freiburg'],
  },
]

// Weitere Standbeine aus dem Kategorienbaum – ehrlich als In Vorbereitung,
// kein Verkauf vor der Jobcenter-Klärung.
function geplanteAngebote(locale: string): Angebot[] {
  const eintraege: Array<[string, string, string, string, string, string[], string, string]> = [
    // id, titel, art, lebensbereich, unterkategorie, ortPfad, beschreibung, link
    ['tshirt-shop', 'T-Shirt-Shop', 'Produkt', 'Gemeinschaft & Alltag', 'Kleidung', ['Online'], 'Print-on-Demand-T-Shirts mit BtMM-Motiven.', `/${locale}/shop`],
    ['unverpackt', 'Unverpackt / Gerichtskisten', 'Produkt', 'Essen & Versorgung', 'Unverpackt', ['Deutschland', 'Baden-Württemberg', 'Freiburg'], 'Unverpackt einkaufen und Gerichtskisten in der richtigen Menge.', `/${locale}/mitmachen`],
    ['bocadillos', 'Bocadillos', 'Dienstleistung', 'Essen & Versorgung', 'Imbiss & Küche', ['Deutschland', 'Baden-Württemberg', 'Freiburg'], 'Frisch belegte Brote als Imbiss-Standbein.', `/${locale}/mitmachen`],
    ['saunawagen', 'Saunawagen', 'Verleih & Teilen', 'Wohnen & Energie', 'Sauna & Wärme', ['Deutschland', 'Baden-Württemberg', 'Freiburg'], 'Saunawagen zum Ausleihen und Teilen.', `/${locale}/mitmachen`],
    ['bildung', 'Bildung / Lernplattform', 'Veranstaltung & Kurs', 'Lernen & Kultur', 'Schule & Ausbildung', ['Online'], 'Lernen in Allkreis: Schule, Ausbildung, Studium und Berufe.', `/${locale}/bildung`],
    ['werkstatt', 'Werkstatt / Handwerk', 'Dienstleistung', 'Wohnen & Energie', 'Reparatur & Handwerk', ['Deutschland', 'Baden-Württemberg', 'Freiburg'], 'Reparieren und Handwerk in der Gemeinschaft.', `/${locale}/mitmachen`],
    ['saatgut', 'Saatgut / Landwirtschaft', 'Produkt', 'Natur & Landwirtschaft', 'Saatgut & Pflanzen', ['Deutschland', 'Baden-Württemberg', 'Freiburg'], 'Bio-Saatgut sowie altes, robustes und vielfältiges Saatgut wird bevorzugt.', `/${locale}/mitmachen`],
    ['mitglied', 'Mitglied werden / Zellen', 'Gemeinschaft & Mitgliedschaft', 'Gemeinschaft & Alltag', 'Mitgliedschaft', ['Online'], 'Mitglied werden und in Zellen gemeinsam wirtschaften.', `/${locale}/mitmachen`],
    ['zeittausch', 'Zeittausch', 'Gemeinschaft & Mitgliedschaft', 'Gemeinschaft & Alltag', 'Zeittausch', ['Online'], 'Zeit tauschen: Jede Stunde ist gleich viel wert. Ab 18 Jahren.', `/${locale}/mitmachen`],
  ]
  return eintraege.map(([id, titel, art, lebensbereich, unterkategorie, ortPfad, beschreibung, link]) => ({
    id: `geplant-${id}`,
    titel,
    beschreibung,
    details: ['In Vorbereitung', 'Kein Verkauf vor der Jobcenter-Klärung'],
    ort: ortPfad[ortPfad.length - 1],
    kategorie: unterkategorie,
    preis: 'In Vorbereitung',
    link,
    verfuegbar: false,
    hasPromotion: false,
    bewertungen: false,
    art,
    lebensbereich,
    unterkategorie,
    ortPfad,
    status: 'In Vorbereitung',
  }))
}

// Alle Softwarelösungen stehen in derselben Akkordeon-Liste wie die übrigen Angebote.
// Software ist eigene Art-Spalte im Kategorienbaum und als neues Angebot markiert.
function softwareAngebote(locale: string): Angebot[] {
  const eintraege: Array<[string, string, string, string, string[], string, string, string]> = [
    // id, titel, href, beschreibung, details, lebensbereich, unterkategorie, status
    ['space-ride', 'Space Ride', '/space-ride', 'Computer und Android per Sprache steuern – mit Leitplanken, Stimmenkatalog und Testhören.', ['Eigene Webseite mit Leitplanken-Tab', 'Windows-Testversion, Android-APK folgt', 'Support-Modul in jedem Softwareprodukt'], 'Arbeit & Wirtschaft', 'Computer & Steuerung', 'Testversion'],
    ['allkreis', 'Allkreis', '/allkreis', 'Gemeinschaft, Bildung, Zeit und Entscheidungen in einer App.', ['Einladungscode bleibt', 'Login über den Button auf der Startseite', 'Nur von Mitgliedern getestet'], 'Gemeinschaft & Alltag', 'Mitgliedschaft', 'Für Mitglieder'],
    ['mittelspur', 'Mittelspur', '/mittelspur', 'Tagebuch für Stimmung, Körper, Schlaf, Ziele und Phasen mit eigener Symbolbibliothek.', ['Testprodukt, keine Heilversprechen', 'Eigene Webseite und Test-APK', 'Support-Modul'], 'Körper & Gesundheit', 'Begleitung & Beratung', 'Testversion'],
    ['taktwelle', 'Taktwelle', '/taktwelle', 'Rhythmus, Takt und Bewegung als Web- und Android-Lösung.', ['Eigene Webseite', 'Test-APK nach App-Namen', 'Support-Modul'], 'Körper & Gesundheit', 'Bewegung & Rhythmus', 'Testversion'],
    ['wahrer-preis', 'Wahrer Preis', '/wahrer-preis', 'Zeigt ehrlich, was ein Produkt wirklich kostet.', ['Eigene Webseite', 'Test-APK nach App-Namen', 'Support-Modul'], 'Essen & Versorgung', 'Einkauf & Preise', 'Testversion'],
    ['energiemanager', 'Energiemanager', '/energiemanager', 'Strom verstehen, Zeitfenster sehen und Kosten senken.', ['Wetter, Preise, Verbraucher, Speicher und Shelly-Anbindung', 'Empfehlungen mit Bestätigung und Notaus', 'Support-Modul'], 'Wohnen & Energie', 'Energie', 'Testversion'],
    ['zehnfinger-trainer', 'Zehnfinger-Trainer', '/zehnfinger-trainer', 'Zehnfinger-Schreiben lernen am PC.', ['PC-Programm, keine App', 'Download über die Webseite', 'Support-Modul'], 'Lernen & Kultur', 'Schreiben & Sprachen', 'Testversion'],
    ['pos', 'POS', '/pos', 'Kasse für die Standbeine.', ['Bis Rollen und Zugriffsrechte geschlossen sind nur intern', 'Kein öffentlicher Download', 'Support-Modul'], 'Arbeit & Wirtschaft', 'Kasse & Verkauf', 'Intern'],
    ['kronenhorn', 'Kronenhorn', '/kronenhorn', 'Das Spiel mit Karte, Burg, Türmen und Reitern.', ['Eigene Webseite mit Ingame-Bildern', 'Launcher-Test-APK, native Spiel-APK folgt', 'Support-Modul'], 'Lernen & Kultur', 'Spiel', 'Testversion'],
  ]
  return eintraege.map(([id, titel, href, beschreibung, details, lebensbereich, unterkategorie, status]) => ({
    id: `software-${id}`,
    titel,
    beschreibung,
    details,
    ort: id === 'zehnfinger-trainer' ? 'PC' : 'Online',
    kategorie: 'Software',
    neu: true,
    preis: 'Testphase – kein Verkauf vor Klärung',
    link: `/${locale}${href}`,
    verfuegbar: false,
    hasPromotion: false,
    bewertungen: false,
    art: 'Software',
    lebensbereich,
    unterkategorie,
    ortPfad: [id === 'zehnfinger-trainer' ? 'PC-Programm' : 'Online'],
    status,
  }))
}

function servicesToAngebote(services: ServiceData[], vatEnabled: boolean, vatRate: number): Angebot[] {
  // Group services by category + location
  const groups = new Map<string, ServiceData[]>()
  for (const s of services) {
    const key = `${s.category || 'Sonstiges'}-${s.location || 'Unbekannt'}`
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(s)
  }

  return Array.from(groups.entries()).map(([key, groupServices]) => {
    const first = groupServices[0]
    const category = first.category || 'Sonstiges'
    const location = first.location || ''

    // Calculate "ab X €" from minimum price across group
    const allPrices = groupServices.flatMap(s => {
      const candidates = [s.price, s.first_session_price].filter((p): p is number => p !== null && p > 0)
      return candidates
    })
    const minPrice = allPrices.length > 0 ? Math.min(...allPrices) : null

    // Collect website_details from all services, or use descriptions
    const details = groupServices.flatMap(s => s.website_details ?? [])
    const beschreibung = groupServices
      .map(s => s.website_description)
      .filter((d): d is string => !!d)
      .join(' ')
      || `${category} in ${location}`

    const hasPromotion = groupServices.some(s => s.promotion_active === true)

    return {
      id: key,
      titel: `Back to Meaning Maximization ${category} - ${location}`,
      beschreibung,
      details: details.length > 0 ? details : [
        'Einzelsitzungen und Pakete verfügbar',
      ],
      ort: location,
      kategorie: category,
      preis: minPrice ? formatPrice(minPrice, vatEnabled, vatRate, true) : 'Preis auf Anfrage',
      link: '/koerperarbeit',
      bewertungen: true,
      verfuegbar: true,
      hasPromotion,
      art: 'Dienstleistung',
      lebensbereich: 'Körper & Gesundheit',
      unterkategorie: category,
      ortPfad: location === 'Freiburg' ? ['Deutschland', 'Baden-Württemberg', 'Freiburg'] : [location].filter(Boolean),
    }
  })
}

const pulseKeyframes = `
@keyframes pulse-badge {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
`

function formatPrice(base: number, vatEnabled: boolean, vatRate: number, isRange: boolean = false): string {
  const prefix = isRange ? 'ab ' : ''
  if (vatEnabled) {
    const brutto = base * (1 + vatRate / 100)
    return `${prefix}${brutto.toFixed(0)} € (Brutto)`
  }
  return `${prefix}${base.toFixed(0)} € (Netto, § 19 UStG)`
}

interface AngeboteAccordionProps {
  domain?: string; // 'b-t-m-m.com' (default)
  locale?: string
  children?: React.ReactNode; // weitere Angebotskarten, erscheinen unter der Liste
}

export function AngeboteAccordion({ domain = 'b-t-m-m.com', locale = 'de', children }: AngeboteAccordionProps = {}) {
  const [openId, setOpenId] = useState<string | null>('back-to-balance')
  const [apiAngebote, setApiAngebote] = useState<Angebot[]>([])
  const [suche, setSuche] = useState('')
  const [art, setArt] = useState('')
  const [lebensbereich, setLebensbereich] = useState('')
  const [ort, setOrt] = useState('')
  const [vatEnabled, setVatEnabled] = useState(false)
  const [vatRate, setVatRate] = useState(19)

  useEffect(() => {
    const apiUrl = `${SERVICES_API_BASE}?company_id=${BASE_COMPANY_ID}&domain=${domain}`
    fetch(apiUrl)
      .then(res => res.json())
      .then(data => {
        const visible = (data.services ?? [])
          .filter((s: ServiceData) => s.show_on_website)
          .sort((a: ServiceData, b: ServiceData) => (a.website_sort_order ?? 0) - (b.website_sort_order ?? 0))

        setVatEnabled(data.vat_enabled ?? false)
        setVatRate(data.vat_rate ?? 19)

        if (visible.length > 0) {
          setApiAngebote(servicesToAngebote(visible, data.vat_enabled ?? false, data.vat_rate ?? 19))
        } else {
          setApiAngebote([]) // Keine API-Angebote freigegeben
        }
      })
      .catch(() => {
        // Bei Fehler nur feste Angebote zeigen
      })
  }, [domain])

  const alle = [...FESTE_ANGEBOTE, ...softwareAngebote(locale), ...geplanteAngebote(locale), ...apiAngebote]
  // Kategorienbaum: Art -> Lebensbereich -> Angebot, alphabetisch.
  // Nur gefüllte Sortierung wird angezeigt – leere Arten/Bereiche erscheinen gar nicht.
  const ART_REIHENFOLGE = ['Dienstleistung', 'Software', 'Produkt', 'Veranstaltung & Kurs', 'Verleih & Teilen', 'Gemeinschaft & Mitgliedschaft']
  const BEREICH_REIHENFOLGE = ['Körper & Gesundheit', 'Essen & Versorgung', 'Wohnen & Energie', 'Mobilität & Reisen', 'Arbeit & Wirtschaft', 'Lernen & Kultur', 'Natur & Landwirtschaft', 'Gemeinschaft & Alltag']
  const arten = ART_REIHENFOLGE
    .map(name => ({ name, anzahl: alle.filter(a => a.art === name).length }))
    .filter(x => x.anzahl > 0)
  const bereiche = BEREICH_REIHENFOLGE
    .map(name => ({ name, anzahl: alle.filter(a => (!art || a.art === art) && a.lebensbereich === name).length }))
    .filter(x => x.anzahl > 0)
  const orte = Array.from(new Set(alle.flatMap(a => a.ortPfad))).sort()
  const term = suche.trim().toLowerCase()
  const angebote = alle
    .filter(a =>
      (!art || a.art === art) &&
      (!lebensbereich || a.lebensbereich === lebensbereich) &&
      (!ort || a.ortPfad.includes(ort)) &&
      (!term || [a.titel, a.beschreibung, a.ort, a.kategorie, a.art, a.lebensbereich, a.unterkategorie ?? '', ...a.ortPfad, ...a.details].some(x => x.toLowerCase().includes(term)))
    )
    .sort((a, b) => a.titel.localeCompare(b.titel, 'de'))
  const feldStil: React.CSSProperties = {
    padding: '0.7rem 0.9rem',
    borderRadius: 10,
    border: '1.5px solid rgba(var(--btmm-glow-rgb),0.35)',
    background: 'var(--btb-weiss)',
    fontFamily: 'inherit',
    fontSize: '0.95rem',
    color: 'var(--btb-dunkel)',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* Kategorienbaum: Was suchst du? (Art) -> Wofür? (Lebensbereich) -> Angebot */}
      <div role="search" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
        <label style={{ position: 'relative', flex: '1 1 240px' }}>
          <span className="sr-only">Angebote durchsuchen</span>
          <Search size={18} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--btb-oliv)', opacity: 0.6 }} />
          <input
            type="search"
            value={suche}
            onChange={e => setSuche(e.target.value)}
            placeholder="Angebote durchsuchen …"
            style={{ ...feldStil, width: '100%', paddingLeft: '2.4rem' }}
          />
        </label>
        <select aria-label="Nach Ort filtern" value={ort} onChange={e => setOrt(e.target.value)} style={{ ...feldStil, flex: '0 1 180px' }}>
          <option value="">Alle Orte</option>
          {orte.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <p style={{ fontWeight: 700, margin: '0.25rem 0 0.4rem', color: 'var(--btb-dunkel)' }}>Was suchst du?</p>
      <div role="group" aria-label="Art auswählen" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <button onClick={() => { setArt(''); setLebensbereich('') }} aria-pressed={art === ''} style={{ ...feldStil, cursor: 'pointer', fontWeight: art === '' ? 700 : 400, background: art === '' ? 'var(--btb-oliv)' : 'var(--btb-weiss)', color: art === '' ? 'var(--btb-weiss)' : 'var(--btb-dunkel)' }}>
          Alle ({alle.length})
        </button>
        {arten.map(x => (
          <button key={x.name} onClick={() => { setArt(x.name); setLebensbereich('') }} aria-pressed={art === x.name} style={{ ...feldStil, cursor: 'pointer', fontWeight: art === x.name ? 700 : 400, background: art === x.name ? 'var(--btb-oliv)' : 'var(--btb-weiss)', color: art === x.name ? 'var(--btb-weiss)' : 'var(--btb-dunkel)' }}>
            {x.name} ({x.anzahl})
          </button>
        ))}
      </div>
      <p style={{ fontWeight: 700, margin: '0.25rem 0 0.4rem', color: 'var(--btb-dunkel)' }}>Wofür?</p>
      <div role="group" aria-label="Lebensbereich auswählen" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <button onClick={() => setLebensbereich('')} aria-pressed={lebensbereich === ''} style={{ ...feldStil, cursor: 'pointer', fontWeight: lebensbereich === '' ? 700 : 400, background: lebensbereich === '' ? 'var(--btb-oliv)' : 'var(--btb-weiss)', color: lebensbereich === '' ? 'var(--btb-weiss)' : 'var(--btb-dunkel)' }}>
          Alle Bereiche
        </button>
        {bereiche.map(x => (
          <button key={x.name} onClick={() => setLebensbereich(x.name)} aria-pressed={lebensbereich === x.name} style={{ ...feldStil, cursor: 'pointer', fontWeight: lebensbereich === x.name ? 700 : 400, background: lebensbereich === x.name ? 'var(--btb-oliv)' : 'var(--btb-weiss)', color: lebensbereich === x.name ? 'var(--btb-weiss)' : 'var(--btb-dunkel)' }}>
            {x.name} ({x.anzahl})
          </button>
        ))}
      </div>
      <p aria-live="polite" style={{ fontSize: '0.85rem', opacity: 0.6, margin: '0 0 0.5rem' }}>
        {angebote.length === 1 ? '1 Angebot' : `${angebote.length} Angebote`}
      </p>
      {angebote.length === 0 && (
        <p style={{ textAlign: 'center', padding: '1.5rem 0', opacity: 0.7 }}>
          Kein Angebot passt zu deiner Suche.{' '}
          <button onClick={() => { setSuche(''); setArt(''); setLebensbereich(''); setOrt('') }} style={{ background: 'none', border: 'none', color: 'var(--btb-blau)', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit' }}>
            Filter zurücksetzen
          </button>
        </p>
      )}
      <style dangerouslySetInnerHTML={{ __html: pulseKeyframes }} />

      {angebote.map((angebot) => {
        const isOpen = openId === angebot.id
        return (
          <div
            key={angebot.id}
            style={{
              borderRadius: 12,
              border: `2px solid ${isOpen ? 'var(--btb-oliv)' : 'rgba(var(--btmm-glow-rgb),0.3)'}`,
              background: isOpen ? 'var(--btb-weiss)' : 'rgba(255,255,255,0.5)',
              overflow: 'hidden',
              transition: 'border-color 0.3s, background 0.3s',
            }}
          >
            {/* Header — always visible */}
            <button
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : angebot.id)}
              style={{
                width: '100%',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--btb-weiss)',
                    background: 'var(--btb-oliv)',
                    padding: '0.15rem 0.5rem',
                    borderRadius: 4,
                  }}>
                    {angebot.art} · {angebot.lebensbereich}{angebot.unterkategorie ? ` › ${angebot.unterkategorie}` : ''}
                  </span>
                  {angebot.status && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--btb-blau)', fontWeight: 600 }}>
                      {angebot.status}
                    </span>
                  )}
                  {angebot.neu && (
                    <span style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'white', background: 'var(--btmm-dunkel)', padding: '0.15rem 0.5rem', borderRadius: 4 }}>
                      Neu
                    </span>
                  )}
                  {angebot.verfuegbar && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--btb-oliv)', fontWeight: 600 }}>
                      Verfügbar
                    </span>
                  )}
                  {angebot.hasPromotion && (
                    <span style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'white',
                      background: 'var(--btmm-dunkel)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: 4,
                      animation: 'pulse-badge 2s ease-in-out infinite',
                    }}>
                      AKTION
                    </span>
                  )}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-garamond)',
                  fontSize: '1.3rem',
                  color: 'var(--btb-dunkel)',
                  margin: 0,
                }}>
                  {angebot.titel}
                </h3>
              </div>
              <ChevronDown
                size={22}
                style={{
                  color: 'var(--btb-oliv)',
                  flexShrink: 0,
                  transition: 'transform 0.3s',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                }}
              />
            </button>

            {/* Webadresse externer Angebote: immer sichtbar, auch eingeklappt */}
            {angebot.extern && (
              <a
                href={angebot.link}
                target="_blank"
                rel="noopener"
                style={{ display: 'inline-block', margin: '0 1.5rem 1rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--btb-blau)', textDecoration: 'underline' }}
              >
                {angebot.link.replace('https://', '')} ↗
              </a>
            )}

            {/* Expandable content */}
            <div style={{
              maxHeight: isOpen ? '600px' : '0',
              opacity: isOpen ? 1 : 0,
              overflow: 'hidden',
              transition: 'max-height 0.4s ease, opacity 0.3s ease',
            }}>
              <div style={{ padding: '0 1.5rem 1.5rem' }}>
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  opacity: 0.8,
                  marginBottom: '1rem',
                }}>
                  {angebot.beschreibung}
                </p>

                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}>
                  {angebot.details.map((detail, i) => (
                    <li key={i} style={{
                      fontSize: '0.9rem',
                      color: 'var(--btb-dunkel)',
                      opacity: 0.75,
                      paddingLeft: '1.75rem',
                      position: 'relative',
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: 0,
                        top: '0.05rem',
                        color: 'var(--btb-oliv)',
                        lineHeight: 0,
                      }}>
                        <CircleCheck size={20} strokeWidth={2} aria-hidden="true" />
                      </span>
                      {detail}
                    </li>
                  ))}
                </ul>

                {angebot.hinweis && (
                  <p style={{ fontSize: '0.95rem', fontStyle: 'italic', color: 'var(--btb-dunkel)', margin: '0 0 1.25rem' }}>
                    {angebot.hinweis}
                  </p>
                )}

                <div style={{
                  display: 'flex',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  fontSize: '0.9rem',
                  marginBottom: '1.25rem',
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--btb-oliv)' }}>
                    <MapPin size={16} /> {angebot.ortPfad.join(' › ')}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--btb-blau)' }}>
                    <Euro size={16} /> {angebot.preis}
                  </span>
                  {!angebot.extern && angebot.bewertungen && <Link
                    href={`${angebot.link}/bewertungen`}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--btb-oliv)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Star size={16} /> Erfahrungen
                  </Link>}
                </div>

                {angebot.extern ? (
                  <a
                    href={angebot.link}
                    target="_blank"
                    rel="noopener"
                    className="btn-primary"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Zur BtB-Webseite <ArrowRight size={16} />
                  </a>
                ) : (
                  <Link
                    href={angebot.link}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--btb-blau)',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                      textDecoration: 'none',
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Mehr erfahren <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        )
      })}

      {children && <div style={{ marginTop: '0.75rem' }}>{children}</div>}

      {/* Hinweis */}
      <div style={{
        marginTop: '1.5rem',
        padding: '1.25rem 1.5rem',
        borderRadius: 12,
        background: 'rgba(255,255,255,0.5)',
        border: '1px dashed var(--btb-oliv)',
        textAlign: 'center',
        opacity: 0.8,
      }}>
        <p style={{ fontSize: '0.95rem', color: 'var(--btb-dunkel)' }}>
          Weitere Angebote sind in Planung. Je mehr Berufe und Fähigkeiten im System vertreten sind, desto breiter wird das Sortiment.
        </p>
        <Link href="/mitmachen" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          marginTop: '0.75rem',
          color: 'var(--btb-oliv)',
          fontWeight: 600,
          fontSize: '0.9rem',
        }}>
          Mitmachen <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
