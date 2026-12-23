import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { MittelspurKopf, MittelspurKrise, mittelspurMetadata } from '@/components/software/MittelspurKopf'
import { SOFTWARE } from '@/components/software/SoftwareSeite'
import '../../space-ride/space-ride.css'
import '../mittelspur.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return mittelspurMetadata('/mittelspur/fachpersonal', params.locale, 'Verläufe sichtbar machen', 'Mittelspur für Therapeutinnen, Therapeuten, Ärztinnen und Ärzte: freigegebene Verläufe auch zwischen den Terminen sehen.')
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <>
      <MittelspurKopf
        aktiv="/mittelspur/fachpersonal"
        locale={locale}
        titel="Verläufe sichtbar machen"
        text="Für Therapeutinnen und Therapeuten, Ärztinnen und Ärzte. Auch zwischen Sitzung und Arzttermin."
      />

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Was zwischen zwei Terminen passiert</h2>
            <p>Es geht oft verloren: Beschwerden, Schmerzen, Wirkung und Nebenwirkungen von Medikamenten, Schlaf und Stimmung werden nur lückenhaft erinnert.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Im Alltag festgehalten</h3><p>Ihre Patientinnen und Patienten tragen schnell ein, über Skalen und Symbole, die sie selbst wählen oder erstellen.</p></div>
            <div><h3>Als Verlauf lesbar</h3><p>Eine einfache Übersicht zeigt die Entwicklung. Mit KI-Unterstützung werden mögliche Zusammenhänge sichtbar.</p></div>
            <div><h3>Nur mit Freigabe</h3><p>Sie sehen ausschließlich, was die Person ausdrücklich freigibt.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Live begleiten, wenn Sie möchten</h2>
            <p>Das ist ein Angebot, keine Pflicht. Sie müssen nicht laufend mitlesen.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Aktueller Stand</h3><p>Freigegebene Einträge sehen Sie sofort, nicht erst beim nächsten Termin.</p></div>
            <div><h3>Sie entscheiden, wann</h3><p>Sie können sich melden, wenn es jemandem nicht gut geht. Eine Überwachung ist das nicht.</p></div>
            <div><h3>Kein Notfalldienst</h3><p>Vereinbaren Sie mit Ihren Patientinnen und Patienten, an wen sie sich in einer Krise wenden.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Was Mittelspur nicht ist</h2>
            <p>Klare Grenzen gehören zu einem ehrlichen Werkzeug.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Keine Diagnose</h3><p>Hinweise der App dienen Ihrer Prüfung. Die fachliche Beurteilung liegt bei Ihnen.</p></div>
            <div><h3>Noch kein Medizinprodukt</h3><p>Mittelspur ist ein Testprodukt. Eine Zulassung ist angestrebt, aber noch nicht vorhanden.</p></div>
            <div><h3>Datenschutz vor Einsatz</h3><p>Bitte klären Sie vor der Nutzung in Ihrer Praxis Einwilligung, Schweigepflicht und Datenschutz.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap ms-schluss">
          <h2>Arbeiten Sie mit Mittelspur</h2>
          <p>Testen Sie es mit Ihren Patientinnen und Patienten und sagen Sie uns ehrlich, was in der Praxis hilft und was fehlt.</p>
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
