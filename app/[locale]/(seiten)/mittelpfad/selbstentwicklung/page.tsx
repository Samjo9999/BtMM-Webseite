import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { MittelpfadKopf, MittelpfadKrise, mittelpfadMetadata } from '@/components/software/MittelpfadKopf'
import { SOFTWARE } from '@/components/software/SoftwareSeite'
import '../../space-ride/space-ride.css'
import '../mittelpfad.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return mittelpfadMetadata('/mittelpfad/selbstentwicklung', params.locale, 'Dich selbst besser verstehen', 'Mittelpfad für Selbstbeobachtung und Selbstentwicklung: Stimmung, Schlaf, Ziele und Aktivitäten in kurzen Einträgen festhalten.')
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <>
      <MittelpfadKopf
        aktiv="/mittelpfad/selbstentwicklung"
        locale={locale}
        titel="Dich selbst besser verstehen"
        text="Für Menschen, die sich beobachten und weiterentwickeln wollen. Tag für Tag, in kleinen Einträgen."
      />

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Drei Fragen, die weiterhelfen</h2>
            <p>Du brauchst kein langes Tagebuch. Ein kurzer Blick auf den Tag reicht.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Was tut dir gut?</h3><p>Halte fest, welche Aktivitäten, Menschen und Gewohnheiten dir Kraft geben.</p></div>
            <div><h3>Was kostet dich Kraft?</h3><p>Auch das gehört dazu. Ehrlich geführt, zeigen Einträge beide Seiten.</p></div>
            <div><h3>Was verändert sich?</h3><p>Dreh an einer Gewohnheit und sieh dir nach einigen Wochen an, was sich in deinem Verlauf tut.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>So fängst du an</h2>
            <p>Klein anfangen ist erlaubt. Du kannst jederzeit etwas dazunehmen oder weglassen.</p>
          </div>
          <ol className="sr-schritte">
            <li><h3>Wähle wenige Dinge</h3><p>Zum Beispiel Schlaf, Stimmung und ein Ziel. Skalen und Symbole passt du selbst an.</p></li>
            <li><h3>Trag kurz ein</h3><p>Skala antippen, Symbol wählen. Lücken sind in Ordnung, es gibt keine Punkte und keinen Wettbewerb.</p></li>
            <li><h3>Schau zurück</h3><p>Die Übersicht zeigt deinen Verlauf gegenüber deinem eigenen Normal, nicht im Vergleich mit anderen.</p></li>
          </ol>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap ms-schluss">
          <h2>Leg los</h2>
          <p>Probier Mittelpfad im Alltag aus und sag uns ehrlich, was dir hilft und was fehlt.</p>
          <div className="ed-ctas">
            <a className="ed-btn ed-btn-solid" href={SOFTWARE.mittelpfad.links[0].href}>Mittelpfad öffnen</a>
            <a className="ed-btn ed-btn-line" href="mailto:office@b-t-m-m.com?subject=Mittelpfad">Rückmeldung geben</a>
          </div>
          <p className="ed-hint">Mittelpfad ist zurzeit ein kostenloses Testprodukt. Keine Diagnose, keine Therapie, keine Heilversprechen.</p>
        </div>
      </section>

      <MittelpfadKrise />
    </>
  )
}
