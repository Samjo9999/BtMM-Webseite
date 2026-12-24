import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { MittelpfadKopf, MittelpfadKrise, mittelpfadMetadata } from '@/components/software/MittelpfadKopf'
import { MittelpfadPreisrechner } from '@/components/software/MittelpfadPreisrechner'
import { SOFTWARE } from '@/components/software/SoftwareSeite'
import '../../space-ride/space-ride.css'
import '../mittelpfad.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return mittelpfadMetadata('/mittelpfad/preise', params.locale, 'Preise, offen gerechnet', 'So soll sich der Preis von Mittelpfad zusammensetzen: die wirklichen Kosten und 1 Euro im Monat für BtMM. In der Testphase kostenlos.')
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <>
      <MittelpfadKopf
        aktiv="/mittelpfad/preise"
        locale={locale}
        titel="Preise, offen gerechnet"
        text="Die wirklichen Kosten und 1 Euro im Monat für BtMM. Mehr nicht."
      />

      <section className="ed-band">
        <div className="ed-wrap sr-drei">
          <div>
            <h2>0 €</h2>
            <h3>Jetzt, in der Testphase</h3>
            <p>Mittelpfad ist zurzeit für alle kostenlos. Es gibt nichts zu kaufen und kein Abo, das sich von selbst verlängert.</p>
          </div>
          <div>
            <h2>0 €</h2>
            <h3>Fachpersonal, auch später</h3>
            <p>Für Therapeutinnen, Therapeuten, Ärztinnen und Ärzte soll Mittelpfad kostenlos bleiben.</p>
          </div>
          <div>
            <h2>Kosten + 1 €</h2>
            <h3>Alle anderen, geplant</h3>
            <p>Patientinnen, Patienten und Menschen in Selbstentwicklung tragen gemeinsam die wirklichen Kosten. Dazu kommt 1 Euro im Monat.</p>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Woraus der Preis besteht</h2>
            <p>Jeder Posten soll einzeln auf der Abrechnung stehen. So siehst du, wofür du zahlst.</p>
          </div>
          <div className="sr-tabelle" tabIndex={0} role="region" aria-label="Bestandteile des Preises">
            <table>
              <thead><tr><th scope="col">Posten</th><th scope="col">Was es ist</th><th scope="col">Wie es verteilt werden soll</th></tr></thead>
              <tbody>
                <tr><th scope="row">KI-Schnittstelle</th><td>Token für die Auswertung über die Anthropic-API</td><td>Nach deinem Verbrauch, ohne Aufschlag</td></tr>
                <tr><th scope="row">Server-Hosting</th><td>Betrieb, Speicher und Sicherungen</td><td>Gleicher Anteil für alle Zahlenden</td></tr>
                <tr><th scope="row">Webseite</th><td>Domain, Hosting und Pflege</td><td>Gleicher Anteil für alle Zahlenden</td></tr>
                <tr><th scope="row">Marketing</th><td>Flyer, Druck und Bekanntmachung</td><td>Gleicher Anteil für alle Zahlenden</td></tr>
                <tr><th scope="row">Lizenzen</th><td>Software und Dienste, die Mittelpfad braucht</td><td>Gleicher Anteil für alle Zahlenden</td></tr>
                <tr><th scope="row">Zulassung</th><td>Prüfungen und Nachweise auf dem Weg zum Medizinprodukt</td><td>Gleicher Anteil für alle Zahlenden</td></tr>
                <tr><th scope="row">Zahlungsgebühren</th><td>Was der Zahlungsanbieter berechnet</td><td>Je Zahlung</td></tr>
                <tr><th scope="row">Beitrag für BtMM</th><td>Unterstützt den Aufbau der Genossenschaft</td><td>1 Euro je Person im Monat</td></tr>
              </tbody>
            </table>
          </div>
          <p className="ed-hint" style={{ marginTop: 20 }}>Feste Beträge gibt es noch nicht. Sobald sie feststehen, stehen sie hier bei jedem Posten.</p>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Rechne selbst nach</h2>
            <p>Die Startwerte sind Annahmen, keine Zusage. Je mehr Menschen mitmachen, desto kleiner wird dein Anteil an den festen Kosten.</p>
          </div>
          <MittelpfadPreisrechner />
          <p className="ed-hint" style={{ marginTop: 24 }}>Steuern sind nicht eingerechnet. Echte Zahlen stehen hier, sobald sie vorliegen.</p>
        </div>
      </section>

      <section className="ed-band sr-dunkel ms-ziel" id="krankenkasse">
        <div className="ed-wrap">
          <h2>Unser Ziel: Die Krankenkasse zahlt</h2>
          <div>
            <p>Wir streben eine Zulassung als Medizinprodukt an, damit Mittelpfad später über die Krankenkasse abgerechnet werden kann.</p>
            <p>So weit ist es noch nicht. Zurzeit ist Mittelpfad kein Medizinprodukt, und die Krankenkassen übernehmen keine Kosten. Ob und wann die Zulassung kommt, können wir nicht versprechen.</p>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Worauf du dich verlassen kannst</h2>
            <p>Bevor Mittelpfad etwas kostet, erfährst du es und entscheidest neu.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Kein stiller Übergang</h3><p>Aus dem kostenlosen Test wird nicht von selbst ein bezahltes Abo.</p></div>
            <div><h3>Keine Daten als Bezahlung</h3><p>Deine Gesundheitsdaten werden nicht verkauft und nicht für Werbung genutzt.</p></div>
            <div><h3>Grenze für KI-Kosten</h3><p>Geplant ist ein Limit, das du selbst festlegst, damit keine Überraschung entsteht.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap ms-schluss">
          <h2>Fragen zum Preis?</h2>
          <p>Schreib uns, was du fair findest.</p>
          <div className="ed-ctas">
            <a className="ed-btn ed-btn-solid" href={SOFTWARE.mittelpfad.links[0].href}>Mittelpfad kostenlos testen</a>
            <a className="ed-btn ed-btn-line" href="mailto:office@b-t-m-m.com?subject=Mittelpfad%20Preise">Frage stellen</a>
          </div>
          <p className="ed-hint">Geplanter Stand vom 23. Dezember 2026, kein Angebot. BtMM ist noch nicht gegründet. Keine Diagnose, keine Therapie, keine Heilversprechen.</p>
        </div>
      </section>

      <MittelpfadKrise />
    </>
  )
}
