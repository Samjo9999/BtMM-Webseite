import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { MittelspurKopf, MittelspurKrise, mittelspurMetadata } from '@/components/software/MittelspurKopf'
import { SOFTWARE } from '@/components/software/SoftwareSeite'
import '../../space-ride/space-ride.css'
import '../mittelspur.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return mittelspurMetadata('/mittelspur/patienten', params.locale, 'Ihren Verlauf festhalten', 'Mittelspur für Patientinnen und Patienten: den eigenen Verlauf in Worten und Symbolen festhalten und freiwillig teilen.')
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <>
      <MittelspurKopf
        aktiv="/mittelspur/patienten"
        locale={locale}
        titel="Ihren Verlauf festhalten"
        text="Für Patientinnen und Patienten. In Ihren Worten und Symbolen, in Ihrem Tempo."
      />

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Wie ging es Ihnen wirklich?</h2>
            <p>Gestern, letzte Woche, im letzten Monat: Beim nächsten Termin ist vieles davon vergessen. Mittelspur hält es fest.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Schnell eintragen</h3><p>Stimmung, Schlaf, Ziele, körperliches Befinden, Gefühle und soziale Aktivitäten, über Skalen und Symbole.</p></div>
            <div><h3>Zusammenhänge erkennen</h3><p>Eine einfache Übersicht zeigt Ihre Verläufe, zum Beispiel wie Schlaf und Stimmung zusammenhängen.</p></div>
            <div><h3>Passend zu Ihrem Alltag</h3><p>Aktivitäten und Skalen wählen oder erstellen Sie selbst.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Sie entscheiden, was Sie teilen</h2>
            <p>Teilen ist freiwillig. Ohne Ihre Freigabe sieht niemand Ihre Einträge.</p>
          </div>
          <ol className="sr-schritte">
            <li><h3>Auswählen</h3><p>Sie bestimmen, welche Einträge Sie zeigen möchten.</p></li>
            <li><h3>Freigeben</h3><p>Ihre Therapeutin, Ihr Therapeut, Ihre Ärztin oder Ihr Arzt sieht nur das, was Sie freigeben.</p></li>
            <li><h3>Besprechen</h3><p>Im Termin haben Sie Ihren Verlauf vor sich und müssen sich nicht an alles erinnern.</p></li>
          </ol>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Wichtig zu wissen</h2>
            <p>Mittelspur ergänzt eine Behandlung. Es ersetzt keine ärztliche oder therapeutische Betreuung.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Medikamente</h3><p>Ändern Sie nichts aufgrund der App. Sprechen Sie immer zuerst mit Ihrer Ärztin oder Ihrem Arzt.</p></div>
            <div><h3>Kein Notfalldienst</h3><p>Niemand liest laufend mit. In einer Krise rufen Sie bitte die Nummern unten an.</p></div>
            <div><h3>Ihre Daten</h3><p>Sie werden nicht an andere Bereiche von BtMM weitergegeben.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap ms-schluss">
          <h2>Probieren Sie es aus</h2>
          <p>Ihre ehrliche Rückmeldung hilft, die App besser zu machen.</p>
          <div className="ed-ctas">
            <a className="ed-btn ed-btn-solid" href={SOFTWARE.mittelspur.links[0].href}>Mittelspur öffnen</a>
            <a className="ed-btn ed-btn-line" href="mailto:office@b-t-m-m.com?subject=Mittelspur">Rückmeldung geben</a>
          </div>
          <p className="ed-hint">Mittelspur ist zurzeit ein kostenloses Testprodukt. Keine Diagnose, keine Therapie, keine Heilversprechen.</p>
        </div>
      </section>

      <MittelspurKrise />
    </>
  )
}
