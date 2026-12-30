import { MAIL } from '@/lib/mail'
import type { Metadata } from 'next'
import Link from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { SOFTWARE, softwareMetadata } from '@/components/software/SoftwareSeite'
import { MittelpfadFilm } from '@/components/software/MittelpfadFilm'
import { MITTELPFAD_BILD, MITTELPFAD_HINWEIS, MittelpfadFoto, MittelpfadKrise, MittelpfadTabs } from '@/components/software/MittelpfadKopf'
import '../space-ride/space-ride.css'
import './mittelpfad.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return softwareMetadata('mittelpfad', params.locale)
}

const daten = [
  ['Teilen ist freiwillig', 'Ohne deine Freigabe sieht niemand deine Einträge. Du wählst aus, was du zeigst.'],
  ['Forschung und Entwicklung', 'Anonymisiert und nur mit deiner Einwilligung.'],
  ['Anzeigen statt deuten', 'Mittelpfad zeigt, was du einträgst. Es bewertet nichts, stellt keine Diagnose und sagt nichts voraus.'],
] as const

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  const haupt = `https://b-t-m-m.com/${locale}`
  const app = SOFTWARE.mittelpfad.links[0].href

  return (
    <>
      <section className="ms-hero ms-hero-film" data-bild={MITTELPFAD_BILD}>
        <div className="ms-hero-text">
          <MittelpfadFilm />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="ms-logo"><img src="/images/mittelpfad-logo.svg" width={188} height={416} alt="" /></div>
          <div>
            <h1>Mittelpfad</h1>
            <p>Dein Tagebuch für Stimmung, Schlaf, Ziele, Körper und soziale Aktivitäten. Schnell eingetragen über Skalen und Symbole statt mit langem Schreiben.</p>
            <p className="ms-hinweis">{MITTELPFAD_HINWEIS}{locale !== 'de' ? ' This page is currently in German.' : null}</p>
            <div className="ed-ctas">
              <a className="ed-btn ed-btn-solid" href="/downloads/Mittelpfad-1.0.103.apk" download>Mittelpfad herunterladen</a>
              <a className="ed-btn ed-btn-line" href={app}>Im Browser öffnen</a>
            </div>
            <p className="ms-klein">Download für Android, Version 1.0.103</p>
          </div>
        </div>
        <MittelpfadFoto />
      </section>

      <MittelpfadTabs aktiv="/mittelpfad" locale={locale} />

      <section className="ed-band ed-tint" aria-label="Hinweis zum Verkauf">
        <div className="ed-wrap">
          <h2>Der Verkauf startet in Kürze</h2>
          <p>Der Verkauf wird in wenigen Tagen freigeschaltet. Wir sind dabei, es zu organisieren. Tut uns leid. Bleib dran oder trag dich ein, wir informieren dich, sobald es live geht.</p>
          <div className="ed-ctas">
            <a className="ed-btn ed-btn-solid" href={`mailto:${MAIL.mittelpfad}?subject=Mittelpfad%3A%20Bitte%20informiert%20mich%20zum%20Verkaufsstart&body=Hallo%2C%0A%0Abitte%20tragt%20mich%20ein%20und%20informiert%20mich%2C%20sobald%20der%20Verkauf%20von%20Mittelpfad%20freigeschaltet%20ist.%0A%0AName%3A%0A`}>Eintragen und informiert werden</a>
          </div>
        </div>
      </section>

      <section className="ed-band" id="so-funktioniert-es">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Tag für Tag dich selbst besser verstehen</h2>
            <p>Was tut dir gut? Was kostet dich Kraft? Und was verändert sich, wenn du an deinen Gewohnheiten drehst?</p>
          </div>
          <ol className="sr-schritte">
            <li><h3>Selbst einrichten</h3><p>Du wählst oder erstellst Aktivitäten und Skalen, passend zu deinem Leben. 285 Symbole in 21 Kategorien stehen bereit.</p></li>
            <li><h3>Kurz eintragen</h3><p>Skala antippen, Symbol wählen, fertig. Ein Satz dazu geht auch, muss aber nicht sein.</p></li>
            <li><h3>Verlauf ansehen</h3><p>Eine einfache Übersicht zeigt deine Verläufe. Was sie bedeuten, entscheidest du.</p></li>
          </ol>
        </div>
      </section>

      <section className="ed-band ed-tint" aria-label="Für wen Mittelpfad gedacht ist">
        <div className="ed-wrap sr-drei">
          <div>
            <h2>Selbstentwicklung</h2>
            <p>Zur Selbstbeobachtung und Selbstentwicklung. Kleine Einträge, ehrlich geführt, machen Entwicklung sichtbar.</p>
            <p className="ms-mehr"><Link href={`/${locale}/mittelpfad/selbstentwicklung`}>Mehr zur Selbstentwicklung</Link></p>
          </div>
          <div>
            <h2>In Behandlung</h2>
            <p>Du hältst deinen Verlauf in deinen Worten und Symbolen fest und zeigst ausgewählte Einträge, wenn du möchtest. Mittelpfad ergänzt eine Behandlung, ersetzt sie aber nicht.</p>
            <p className="ms-mehr"><Link href={`/${locale}/mittelpfad/patienten`}>Mehr für Patientinnen und Patienten</Link></p>
          </div>
          <div>
            <h2>In der Praxis</h2>
            <p>Therapeutinnen, Therapeuten, Ärztinnen und Ärzte sehen freigegebene Verläufe auch zwischen zwei Terminen. Das ist optional: Niemand muss laufend mitlesen, und es ist kein Notfalldienst.</p>
            <p className="ms-mehr"><Link href={`/${locale}/mittelpfad/fachpersonal`}>Mehr für Fachpersonal</Link></p>
          </div>
        </div>
      </section>

      <section className="ed-band" id="daten">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Deine Daten gehören dir</h2>
            <p>Gesundheitsdaten brauchen besonderen Schutz. Deshalb entscheidest du über jede Freigabe selbst.</p>
          </div>
          <div className="ed-cols">
            {daten.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <MittelpfadKrise />

      <section className="ed-band" id="programme">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Vorteil für künftige Mitglieder</h2>
            <p>Die Betriebskosten der App verteilen sich auf alle Nutzer. Künftige Mitglieder von BtMM zahlen nur diesen Anteil und damit nur einen Bruchteil des normalen Preises.</p>
          </div>
          <p className="ms-mehr"><Link href={`/${locale}/mittelpfad/preise`}>So setzt sich der Preis zusammen</Link></p>
        </div>
        <div className="ed-wrap ed-ctas" style={{ marginTop: 28 }}>
          <a className="ed-btn ed-btn-line" href={`${haupt}/software`}>Alle Programme und Apps von BtMM</a>
        </div>
      </section>
    </>
  )
}
