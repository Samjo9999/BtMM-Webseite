// Teststand der Standbein-Kombinationen (Back to Balance + Unverpackt,
// Unverpackt + Bocadillos). Reine Logik ohne Netzwerk, damit testbar.
//
// Grenze: Das ist ein Teststand. Es werden KEINE Bestellungen angenommen,
// KEINE Zahlungen ausgelöst und keine Zusagen gemacht. Das Formular baut
// nur eine unverbindliche Interessen-Übersicht, die die Person selbst
// kopieren oder per eigener E-Mail senden kann.

export const TESTSTAND_STATUS = 'unverbindliches-interesse'

export const KOMBINATIONEN = [
  {
    id: 'back-to-balance-unverpackt',
    titel: 'Back to Balance + Unverpackt-Kiste',
    kurz: 'Nach der Sitzung die Wochenkiste mitnehmen',
    beschreibung:
      'Wer zu Back to Balance kommt, kann künftig gleich die Unverpackt-Wochenkiste mitnehmen: ein Weg statt zwei, Trockenware im eigenen Glas, Gemüse nur auf Vorbestellung.',
  },
  {
    id: 'unverpackt-bocadillos',
    titel: 'Unverpackt + Bocadillos',
    kurz: 'Aus denselben Zutaten wird das Bocadillo',
    beschreibung:
      'Reis, Linsen, Gewürze und Salz kommen aus dem Unverpackt-Regal, der Paneer aus Heumilch direkt von der Schwarzwaldmilch. Was in der Kiste liegt, liegt auch im Bocadillo.',
  },
]

// Unverpackt startet mit Trockenware. Gemüse gibt es nur auf Vorbestellung.
export const TROCKENWARE = [
  { id: 'gewuerze', name: 'Gewürze', einheit: 'im eigenen Glas', quelle: 'Rinklin, wöchentliche Lieferung' },
  { id: 'reis', name: 'Reis', einheit: 'im eigenen Glas', quelle: 'Rinklin, wöchentliche Lieferung' },
  { id: 'linsen', name: 'Linsen', einheit: 'im eigenen Glas', quelle: 'Rinklin, wöchentliche Lieferung' },
  { id: 'salz', name: 'Salz', einheit: 'im eigenen Glas', quelle: 'Rinklin, wöchentliche Lieferung' },
]

export const GEMUESE = {
  id: 'gemuese-vorbestellung',
  name: 'Gemüse (nur Vorbestellung)',
  quelle: 'Biobauer, Änderung bis 2 Tage vorher möglich',
  aenderungTageVorher: 2,
}

export const PANEER = {
  id: 'paneer',
  name: 'Paneer',
  quelle: 'Heumilch direkt von der Schwarzwaldmilch',
}

// Bocadillo-Menü: Zutaten verweisen auf die Unverpackt-Artikel oben,
// damit Kiste und Küche dieselbe Warenliste teilen.
export const BOCADILLOS = [
  {
    id: 'paneer-klassisch',
    name: 'Bocadillo Paneer klassisch',
    zutaten: ['paneer', 'gewuerze', 'salz'],
    beschreibung: 'Paneer aus Heumilch, gewürzt aus dem Unverpackt-Regal.',
  },
  {
    id: 'linsen-reis',
    name: 'Bocadillo Linsen & Reis',
    zutaten: ['linsen', 'reis', 'gewuerze', 'salz'],
    beschreibung: 'Die Trockenware der Wochenkiste, warm im Brötchen.',
  },
  {
    id: 'paneer-gemuese',
    name: 'Bocadillo Paneer & Gemüse',
    zutaten: ['paneer', 'gemuese-vorbestellung', 'gewuerze'],
    beschreibung: 'Mit dem Gemüse der Woche, nur solange die Vorbestellung reicht.',
  },
]

export const WOCHENKISTE_REGELN = [
  'Eigene Gläser mitbringen; die ersten Beutel gibt es zum Einkaufspreis.',
  'Trockenware (Gewürze, Reis, Linsen, Salz) steht im Regal, Gemüse nur auf Vorbestellung.',
  'Rinklin liefert wöchentlich; beim Biobauer ist eine Änderung bis 2 Tage vorher möglich.',
  'Kleine Schadstellen werden offen gekennzeichnet und nur mit Rabatt weitergegeben, fair rotiert mit Vorwochenprüfung im POS.',
  'Bei knapper Ware wird fair geteilt, Stammkundschaft leicht bevorzugt.',
]

const ARTIKEL = new Map(
  [...TROCKENWARE, GEMUESE, PANEER].map((a) => [a.id, a]),
)

/** @param {string} abholtagISO
 * Letzter Änderungstag für Gemüse: 2 Tage vor dem Abholtag (ISO-Datum). */
export function gemueseAenderungBis(abholtagISO) {
  const d = new Date(`${abholtagISO}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return null
  d.setUTCDate(d.getUTCDate() - GEMUESE.aenderungTageVorher)
  return d.toISOString().slice(0, 10)
}

/**
 * Baut die unverbindliche Interessen-Übersicht. Nimmt keine Bestellung an:
 * status bleibt immer TESTSTAND_STATUS, zahlung/bestellung immer false.
 * @param {{ kombination?: string, trockenware?: string[], gemuese?: boolean,
 *   bocadillo?: string | null, eigenesGlas?: boolean, stadtteil?: string }} [eingabe]
 */
export function baueInteresse({ kombination, trockenware = [], gemuese = false, bocadillo = null, eigenesGlas = false, stadtteil = '' } = {}) {
  const kombi = KOMBINATIONEN.find((k) => k.id === kombination) || null
  const zeilen = []
  for (const id of trockenware) {
    const a = ARTIKEL.get(id)
    if (a && TROCKENWARE.some((t) => t.id === id)) zeilen.push(`Unverpackt: ${a.name} (${a.einheit})`)
  }
  if (gemuese) zeilen.push(`Unverpackt: ${GEMUESE.name} – ${GEMUESE.quelle}`)
  const boc = BOCADILLOS.find((b) => b.id === bocadillo) || null
  if (boc) {
    const zutaten = boc.zutaten.map((id) => ARTIKEL.get(id)?.name || id).join(', ')
    zeilen.push(`Bocadillos: ${boc.name} (Zutaten: ${zutaten})`)
  }
  const hinweise = [
    'Unverbindliches Interesse am Teststand – keine Bestellung, keine Zahlung, keine Zusage.',
    eigenesGlas
      ? 'Eigenes Glas vorhanden.'
      : 'Noch kein eigenes Glas: erste Beutel zum Einkaufspreis.',
  ]
  if (gemuese) hinweise.push('Gemüse nur auf Vorbestellung, Änderung bis 2 Tage vorher möglich.')
  return {
    status: TESTSTAND_STATUS,
    bestellung: false,
    zahlung: false,
    kombination: kombi ? kombi.titel : null,
    stadtteil: String(stadtteil || '').trim().slice(0, 60) || null,
    zeilen,
    hinweise,
    vollstaendig: Boolean(kombi && zeilen.length > 0),
  }
}

/** @param {ReturnType<typeof baueInteresse>} interesse
 * Klartext für Kopieren oder die eigene E-Mail der interessierten Person. */
export function interesseAlsText(interesse) {
  const kopf = [
    'Interesse am BtMM-Teststand (unverbindlich, keine Bestellung, keine Zahlung)',
    interesse.kombination ? `Kombination: ${interesse.kombination}` : null,
    interesse.stadtteil ? `Stadtteil Freiburg: ${interesse.stadtteil}` : null,
  ].filter(Boolean)
  return [...kopf, '', ...interesse.zeilen.map((z) => `- ${z}`), '', ...interesse.hinweise].join('\n')
}

// Jahreskreis-Abo: geplant, kein Verkauf. 25 EUR/Monat, 27,50 EUR Guthaben
// fuer Sauna, Retreats und gemeinsamen Einkauf. Zwoelf Monate, danach
// monatlich kuendbar. Start erst, wenn Ort und Ausstattung bereitstehen.
export const JAHRESKREIS_ABO = {
  id: 'jahreskreis-abo',
  titel: 'Jahreskreis-Abo',
  beitragMonat: 25,
  guthabenMonat: 27.5,
  laufzeitMonate: 12,
  danachKuendbar: 'monatlich',
  startBedingung: 'Startet erst, wenn Ort und Ausstattung bereitstehen.',
  status: TESTSTAND_STATUS,
  bestellung: false,
  zahlung: false,
}

/**
 * Ehrliche Szenario-Rechnung je Monat. Nicht eingeloestes Guthaben bleibt
 * Verbindlichkeit und wird hier nicht als Gewinn gezaehlt.
 */
export function rechneJahreskreis({ mitglieder = 50, einloesung = 0.9, einkaufAnteil = 0.6, grosshandelsRabatt = 0.2, saunaKostenQuote = 0.4, variableKostenJeMitglied = 2.5, fixkostenMonat = 200 } = {}) {
  const guthabenKosten = JAHRESKREIS_ABO.guthabenMonat * einloesung *
    (einkaufAnteil * (1 - grosshandelsRabatt) + (1 - einkaufAnteil) * saunaKostenQuote)
  const deckungJeMitglied = JAHRESKREIS_ABO.beitragMonat - guthabenKosten - variableKostenJeMitglied
  return {
    mitglieder,
    beitragMonat: mitglieder * JAHRESKREIS_ABO.beitragMonat,
    guthabenKostenJeMitglied: Math.round(guthabenKosten * 100) / 100,
    deckungJeMitglied: Math.round(deckungJeMitglied * 100) / 100,
    ergebnisMonat: Math.round((mitglieder * deckungJeMitglied - fixkostenMonat) * 100) / 100,
    gewinnschwelleMitglieder: deckungJeMitglied > 0 ? Math.ceil(fixkostenMonat / deckungJeMitglied) : null,
    bestellung: false,
    zahlung: false,
  }
}
