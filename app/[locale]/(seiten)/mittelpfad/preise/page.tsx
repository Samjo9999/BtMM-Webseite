import { MAIL } from '@/lib/mail'
import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { MittelpfadKopf, MittelpfadKrise, mittelpfadMetadata } from '@/components/software/MittelpfadKopf'
import { MittelpfadPreisrechner } from '@/components/software/MittelpfadPreisrechner'
import { SOFTWARE } from '@/components/software/SoftwareSeite'
import '../../space-ride/space-ride.css'
import '../mittelpfad.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return mittelpfadMetadata('/mittelpfad/preise', params.locale, 'Preise, offen gerechnet', 'Mittelpfad für Selbstentwicklung 3,99 € im Monat, mit Begleitung durch Ärzt*innen und Therapeut*innen 7,99 €. Künftige Mitglieder von BtMM zahlen nur die Selbstkosten.')
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <>
      <MittelpfadKopf
        aktiv="/mittelpfad/preise"
        locale={locale}
        titel="Preise, offen gerechnet"
        text="Die Betriebskosten der App verteilen sich auf alle Nutzer. Künftige Mitglieder von BtMM zahlen nur diesen Anteil und damit nur einen Bruchteil des normalen Preises."
      />

      <section className="ed-band">
        <div className="ed-wrap sr-drei">
          <div>
            <h2>3,99 €</h2>
            <h3>Selbstentwicklung, im Monat</h3>
            <p>Dein Tagebuch für dich allein, mit Skalen, Symbolen und Verläufen.</p>
          </div>
          <div>
            <h2>7,99 €</h2>
            <h3>Mit Begleitung durch Ärzt*innen und Therapeut*innen, im Monat</h3>
            <p>Dazu kommt die Verbindung zu deinen Ärzt*innen und Therapeut*innen: Du gibst ausgewählte Einträge frei, sie sehen deinen Verlauf. Nur wer diese Verbindung nutzt, zahlt dafür.</p>
          </div>
          <div>
            <h2>0 €</h2>
            <h3>Fachpersonal</h3>
            <p>Anfangs kostenlos für Ärzt*innen, Therapeut*innen und Fachpersonal.</p>
            <p>Spenden nehmen wir gerne an, einmalig oder regelmäßig, ganz nach eigenem Ermessen. Eine eigene Abrechnung dafür über Stripe bereiten wir vor. Wir sind kein gemeinnütziger Verein und können deshalb leider keine Spendenquittung ausstellen.</p>
          </div>
        </div>
        <div className="ed-wrap">
          <p className="ed-hint" style={{ marginTop: 28 }}>Der Verkauf wird in wenigen Tagen freigeschaltet, wir sind dabei, es zu organisieren. Die Preise gelten ab dann. Ein Abo beginnt nur, wenn du es selbst abschließt, und ist monatlich kündbar. Gutschein- und Rabattcodes gibst du bei der Zahlung ein.</p>
        </div>
      </section>

      <section className="ed-band ed-tint" id="mitglieder">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Künftige Mitglieder von BtMM zahlen nur die Selbstkosten</h2>
            <p>Das ist dein Anteil an den Betriebskosten und das, was deine KI-Nutzung kostet. Mitglied kannst du werden, sobald BtMM gegründet ist. Jeder Posten soll einzeln auf der Abrechnung stehen. So siehst du, wofür du zahlst.</p>
          </div>
          <div className="sr-tabelle" tabIndex={0} role="region" aria-label="Bestandteile des Preises">
            <table>
              <thead><tr><th scope="col">Posten</th><th scope="col">Was es ist</th><th scope="col">Wie es verteilt werden soll</th></tr></thead>
              <tbody>
                <tr><th scope="row">KI-Schnittstelle</th><td>Token für die Auswertung über die Anthropic-API</td><td>Nach deinem Verbrauch, ohne Aufschlag</td></tr>
                <tr><th scope="row">Server-Hosting</th><td>Betrieb, Speicher und Sicherungen</td><td>Gleicher Anteil für alle Nutzer</td></tr>
                <tr><th scope="row">Webseite</th><td>Domain, Hosting und Pflege</td><td>Gleicher Anteil für alle Nutzer</td></tr>
                <tr><th scope="row">Marketing</th><td>Flyer, Druck und Bekanntmachung</td><td>Gleicher Anteil für alle Nutzer</td></tr>
                <tr><th scope="row">Lizenzen</th><td>Software und Dienste, die Mittelpfad braucht</td><td>Gleicher Anteil für alle Nutzer</td></tr>
                <tr><th scope="row">Zulassung</th><td>Prüfungen und Nachweise auf dem Weg zum Medizinprodukt</td><td>Gleicher Anteil für alle Nutzer</td></tr>
                <tr><th scope="row">Zahlungsgebühren</th><td>Was der Zahlungsanbieter berechnet</td><td>Je Zahlung</td></tr>
              </tbody>
            </table>
          </div>
          <p className="ed-hint" style={{ marginTop: 20 }}>Die Beträge der einzelnen Posten stehen noch nicht fest. Sobald sie feststehen, stehen sie hier.</p>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Rechne selbst nach</h2>
            <p>So setzt sich der Preis für künftige Mitglieder zusammen. Die Startwerte sind Annahmen, keine Zusage. Je mehr Menschen mitmachen, desto kleiner wird dein Anteil an den festen Kosten.</p>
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
            <div><h3>Kein stiller Übergang</h3><p>Ein Abo beginnt nur, wenn du es selbst abschließt. Nichts verlängert sich im Stillen.</p></div>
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
            <a className="ed-btn ed-btn-solid" href={SOFTWARE.mittelpfad.links[0].href}>Zur Mittelpfad-App</a>
            <a className="ed-btn ed-btn-line" href={`mailto:${MAIL.mittelpfad}?subject=Mittelpfad%20Preise`}>Frage stellen</a>
          </div>
          <p className="ed-hint">Geplanter Stand vom 28. Dezember 2026, kein Angebot.</p>
        </div>
      </section>

      <MittelpfadKrise />
    </>
  )
}
