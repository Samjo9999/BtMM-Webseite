import type { Metadata } from 'next'
import Link from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { TeststandForm } from '@/components/teststand/TeststandForm'
import { KOMBINATIONEN, TROCKENWARE, BOCADILLOS, PANEER, WOCHENKISTE_REGELN, JAHRESKREIS_ABO } from '@/lib/teststand.mjs'

// Teststand der Standbein-Kombinationen. Papier-und-Tinte wie der Rest der
// Seite. Bewusst nur Deutsch (wie andere Fachseiten); andere Sprachen
// bekommen denselben Stand mit Hinweis.
//
// Grenze: nur Interesse zeigen. Keine Bestellung, keine Zahlung, keine
// Zusage, solange der Start nicht geklärt ist.

type P = { params: { locale: string } }

export async function generateMetadata({ params }: P): Promise<Metadata> {
  return {
    title: 'Teststand: Back to Balance + Unverpackt, Unverpackt + Bocadillos – BtMM',
    description:
      'Der BtMM-Teststand in Freiburg: Unverpackt-Wochenkiste zur Back-to-Balance-Sitzung mitnehmen, Bocadillos aus denselben Zutaten. Unverbindlich Interesse zeigen, keine Bestellung, keine Zahlung. Wirtschaften auf Augenhöhe.',
    alternates: { canonical: `https://b-t-m-m.com/${params.locale}/teststand` },
  }
}

export default function Page({ params: { locale } }: P) {
  setRequestLocale(locale)
  return (
    <section className="ed-band ed-phead">
      <div className="ed-wrap">
        <span className="ed-label">BtMM · Teststand</span>
        <h1>Wirtschaften auf Augenhöhe – der Teststand</h1>
        <p className="ed-lead">
          Start in Freiburg, Ziel weltweit. Hier testen wir, wie unsere Standbeine zusammenpassen:
          Back to Balance mit der Unverpackt-Wochenkiste und Unverpackt mit den Bocadillos.
        </p>
        {locale !== 'de' && (
          <p className="ed-note" role="note">This test page is currently in German only.</p>
        )}
        <p className="ed-note">
          Ehrlich gesagt: Das ist ein Teststand, noch kein Start. Du kannst hier unverbindlich
          Interesse zeigen – es ist keine Bestellung, es fließt kein Geld, und es entsteht keine
          Zusage in irgendeine Richtung.
        </p>

        <div className="ed-cols ed-c2">
          <div id="back-to-balance-unverpackt">
            <h3>{KOMBINATIONEN[0].titel}</h3>
            <p>{KOMBINATIONEN[0].beschreibung}</p>
            <p className="ed-ex">
              Back to Balance: „Ganzkörper-Muskelentspannung durch sanfte Schwingungen.“{' '}
              <Link href={`/${locale}/angebote/back-to-balance`}>Zum Angebot</Link> ·{' '}
              <a href="https://backtobalance.online">backtobalance.online</a>
            </p>
          </div>
          <div id="unverpackt-bocadillos">
            <h3>{KOMBINATIONEN[1].titel}</h3>
            <p>{KOMBINATIONEN[1].beschreibung}</p>
            <p className="ed-ex">Paneer: {PANEER.quelle}.</p>
          </div>
        </div>

        <h2>Die gemeinsame Wochenkiste</h2>
        <p>
          Unverpackt startet mit Trockenware: {TROCKENWARE.map((t) => t.name).join(', ')} –
          im eigenen Glas, wöchentlich von Rinklin geliefert. Gemüse gibt es nur auf
          Vorbestellung vom Biobauer, mit Änderung bis 2 Tage vorher.
        </p>
        <ul>
          {WOCHENKISTE_REGELN.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <h2>Von der Kiste ins Bocadillo</h2>
        <div className="ed-cols">
          {BOCADILLOS.map((b) => (
            <div key={b.id}>
              <h3>{b.name}</h3>
              <p>{b.beschreibung}</p>
            </div>
          ))}
        </div>

        <h2 id="jahreskreis-abo">Jahreskreis-Abo</h2>
        <p>
          <strong>25 € im Monat.</strong> Dafür <strong>27,50 € Guthaben</strong> für Sauna,
          Retreats und den gemeinsamen Einkauf. Das trägt sich, weil wir im Großhandel
          günstiger einkaufen. Zwölf Monate, danach monatlich kündbar.{' '}
          {JAHRESKREIS_ABO.startBedingung}
        </p>
        <p className="ed-note">
          Ehrlich gesagt: Das ist noch kein Angebot und kein Verkauf. Du kannst hier nur
          unverbindlich Interesse zeigen – keine Bestellung, keine Anzahlung, keine Zahlung.
        </p>

        <h2 id="interesse">Interesse zeigen (unverbindlich)</h2>
        <p>
          Stell dir deine Kiste zusammen und schick uns die Übersicht, wenn du magst.
          Damit hilfst du uns zu sehen, ob und wo der Teststand in Freiburg gebraucht wird –
          mehr passiert nicht.
        </p>
        <TeststandForm />
      </div>
    </section>
  )
}
