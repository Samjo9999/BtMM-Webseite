import type { Metadata } from 'next'
import Link from 'next/link'
import { setRequestLocale } from 'next-intl/server'
import { InteressentenCta } from '@/components/editorial/InteressentenCta'
import { SOFTWARE, softwareMetadata } from '@/components/software/SoftwareSeite'
import { MittelspurFilm } from '@/components/software/MittelspurFilm'
import { MittelspurFoto, MittelspurKrise, MittelspurTabs } from '@/components/software/MittelspurKopf'
import '../space-ride/space-ride.css'
import './mittelspur.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return softwareMetadata('mittelspur', params.locale)
}

const daten = [
  ['Teilen ist freiwillig', 'Ohne deine Freigabe sieht niemand deine Einträge. Du wählst aus, was du zeigst.'],
  ['Keine Weitergabe innerhalb von BtMM', 'Deine Gesundheitsdaten gehen nicht an Back to Balance oder andere Bereiche.'],
  ['Hinweise statt Urteile', 'Die KI zeigt mögliche Zusammenhänge. Sie stellt keine Diagnose und sagt nichts voraus.'],
] as const

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  const haupt = `https://b-t-m-m.com/${locale}`
  const app = SOFTWARE.mittelspur.links[0].href

  return (
    <>
      <section className="ms-hero ms-hero-film">
        <div className="ms-hero-text">
          <MittelspurFilm />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="ms-logo"><img src="/images/mittelspur-pfeil.webp" width={253} height={598} alt="" /></div>
          <div>
            <h1>Mittelspur</h1>
            <p>Dein Tagebuch für Stimmung, Schlaf, Ziele, Körper und soziale Aktivitäten. Schnell eingetragen über Skalen und Symbole statt mit langem Schreiben.</p>
            <div className="ed-ctas">
              <a className="ed-btn ed-btn-solid" href={app}>Mittelspur öffnen</a>
              <a className="ed-btn ed-btn-line" href="#so-funktioniert-es">So funktioniert es</a>
            </div>
          </div>
        </div>
        <MittelspurFoto />
      </section>

      <MittelspurTabs aktiv="/mittelspur" locale={locale} />

      <section className="ed-band" id="so-funktioniert-es">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Tag für Tag dich selbst besser verstehen</h2>
            <p>Was tut dir gut? Was kostet dich Kraft? Und was verändert sich, wenn du an deinen Gewohnheiten drehst?</p>
          </div>
          <ol className="sr-schritte">
            <li><h3>Selbst einrichten</h3><p>Du wählst oder erstellst Aktivitäten und Skalen, passend zu deinem Leben. 285 Symbole in 21 Kategorien stehen bereit.</p></li>
            <li><h3>Kurz eintragen</h3><p>Skala antippen, Symbol wählen, fertig. Ein Satz dazu geht auch, muss aber nicht sein.</p></li>
            <li><h3>Verlauf ansehen</h3><p>Eine einfache Übersicht zeigt deine Verläufe. Mit KI-Unterstützung werden Zusammenhänge sichtbar, zum Beispiel zwischen Schlaf und Stimmung.</p></li>
          </ol>
        </div>
      </section>

      <section className="ed-band ed-tint" aria-label="Für wen Mittelspur gedacht ist">
        <div className="ed-wrap sr-drei">
          <div>
            <h2>Selbstentwicklung</h2>
            <p>Zur Selbstbeobachtung und Selbstentwicklung. Kleine Einträge, ehrlich geführt, machen Entwicklung sichtbar.</p>
            <p className="ms-mehr"><Link href={`/${locale}/mittelspur/selbstentwicklung`}>Mehr zur Selbstentwicklung</Link></p>
          </div>
          <div>
            <h2>In Behandlung</h2>
            <p>Du hältst deinen Verlauf in deinen Worten und Symbolen fest und zeigst ausgewählte Einträge, wenn du möchtest. Mittelspur ergänzt eine Behandlung, ersetzt sie aber nicht.</p>
            <p className="ms-mehr"><Link href={`/${locale}/mittelspur/patienten`}>Mehr für Patientinnen und Patienten</Link></p>
          </div>
          <div>
            <h2>In der Praxis</h2>
            <p>Therapeutinnen, Therapeuten, Ärztinnen und Ärzte sehen freigegebene Verläufe auch zwischen zwei Terminen. Das ist optional: Niemand muss laufend mitlesen, und es ist kein Notfalldienst.</p>
            <p className="ms-mehr"><Link href={`/${locale}/mittelspur/fachpersonal`}>Mehr für Fachpersonal</Link></p>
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

      <MittelspurKrise />

      <section className="ed-band" id="stand">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Ehrlicher Stand</h2>
            <p>
              Mittelspur ist zurzeit ein kostenloses Testprodukt. Keine Diagnose, keine Therapie, keine Heilversprechen.
              BtMM ist noch nicht gegründet, zu kaufen gibt es nichts.{locale !== 'de' ? ' This page is currently in German.' : null}
            </p>
          </div>
          <div className="ed-ctas">
            <a className="ed-btn ed-btn-line" href={`${haupt}/app#apk-downloads`}>Android-Testversion</a>
            <a className="ed-btn ed-btn-line" href={`${haupt}/software`}>Alle Programme von BtMM</a>
          </div>
        </div>
      </section>

      <InteressentenCta wege={['tester', 'allkreis', 'mitglied', 'spaceRide']} />
    </>
  )
}
