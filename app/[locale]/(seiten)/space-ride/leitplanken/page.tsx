import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'

import { leitplanken120, leitplanken231, leitplankenRunden } from './leitplanken-data'
import type { LeitplankenKategorie } from './leitplanken-data'

import { LeitplankenSuche } from '@/components/editorial/LeitplankenSuche'


export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {

  const url = `https://b-t-m-m.com/${params.locale}/space-ride/leitplanken`

  const titel = 'Space Ride Leitplanken – alle abgenommenen Regeln'

  const beschreibung =

    'Alle abgenommenen Leitplanken für BtMM Space Ride: die abgenommenen Runden, §17 nur Millisekunden in der Cloud und trotzdem Gedächtnis, 231 wertverträgliche Leitplanken mit Erklärung und 120 weitere abgenommene Leitplanken. Hinweis: Die Leitplanken überschneiden sich mit den BtMM-Werten und BtMM-Richtlinien. Nicht abgenommen ist nur die Kontakt-Allowlist.'

  return {

    title: { absolute: `${titel} | BtMM – Back to Meaning Maximization` },

    description: beschreibung,

    alternates: { canonical: url },

    openGraph: { type: 'website', locale: 'de_DE', siteName: 'BtMM – Back to Meaning Maximization', title: titel, description: beschreibung, url },

  }

}


function Kategorien({ kategorien }: { kategorien: LeitplankenKategorie[] }) {

  return (

    <div className="ed-faq">

      {kategorien.map((kategorie) => (

        <details key={kategorie.kategorie}>

          <summary>{kategorie.kategorie} ({kategorie.punkte.length})</summary>

          <div>

            <ol>

              {kategorie.punkte.map((punkt) => (

                <li key={`${punkt.nr}-${punkt.original}`}>

                  <strong>Nr. {punkt.nr}. {punkt.titel}</strong>

                  <p>{punkt.text}</p>

                </li>

              ))}

            </ol>

          </div>

        </details>

      ))}

    </div>

  )

}


export default function Page({ params: { locale } }: { params: { locale: string } }) {

  setRequestLocale(locale)

  const l = (pfad: string) => `/${locale}${pfad}`

  const allePunkte = [
    ...leitplanken231.flatMap((k) =>
      k.punkte.map((punkt) => ({ ...punkt, kategorie: k.kategorie, liste: '231' })),
    ),
    ...leitplanken120.flatMap((k) =>
      k.punkte.map((punkt) => ({ ...punkt, kategorie: k.kategorie, liste: '120' })),
    ),
  ]

  return (

    <>

      <section className="ed-band ed-phead">

        <div className="ed-wrap">

          <div>

            <span className="ed-label">BtMM · Space Ride · Leitplanken</span>

            <h1>Space Ride <em>Leitplanken</em></h1>

            <p className="ed-lead">

              <strong>Wirtschaften auf Augenhöhe.</strong> Start in Freiburg, Ziel weltweit.

              Dieser eigene Tab sammelt alle abgenommenen Leitplanken für Space Ride,

              damit kein Schaden entsteht und der Mensch im Sattel bleibt.

            </p>

            <p className="ed-hint">

              <strong>Hinweis:</strong> Die Leitplanken für Space Ride überschneiden sich

              mit den BtMM-Werten und BtMM-Richtlinien und intern mit der Allkreis App.

              Wo mehrere Regeln gelten, gilt die strengere Fassung. Staatliches Recht wird

              nie ersetzt.

            </p>

            <div className="ed-ctas" style={{ marginTop: 32 }}>

              <a className="ed-btn ed-btn-solid" href="#alle-runden">Alle abgenommenen Runden</a>

              <a className="ed-btn ed-btn-line" href="#leitplanken-suchen">Leitplanken suchen</a>

              <a className="ed-btn ed-btn-line" href="#leitplanken-231">231 Leitplanken</a>

              <a className="ed-btn ed-btn-line" href="#leitplanken-120">120 weitere Leitplanken</a>

              <a className="ed-btn ed-btn-line" href={l('/space-ride')}>Zurück zu Space Ride</a>

            </div>

            {locale !== 'de' ? (

              <p className="ed-hint">This page is currently in German. More languages follow.</p>

            ) : null}

          </div>

          <div className="ed-prose">

            <div style={{ background: '#2b1630', borderRadius: 16, padding: 28, textAlign: 'center' }} aria-label="Space-Ride-Symbol: geschlängelter Pfad mit drei Kurven durch eine Kugel aus offenem Netz">

              <svg viewBox="0 0 200 200" width="220" height="220" role="img" aria-hidden="true">

                <g fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round">

                  <circle cx="100" cy="100" r="78" strokeDasharray="430 60" transform="rotate(-40 100 100)" />

                  <ellipse cx="100" cy="100" rx="38" ry="78" />

                  <ellipse cx="100" cy="100" rx="78" ry="30" />

                  <ellipse cx="100" cy="100" rx="78" ry="58" />

                  <path d="M28 168 C 70 168, 60 128, 100 126 C 140 124, 128 84, 168 60" strokeWidth="5" />

                  <path d="M168 60 l-14 2 l6 12 z" fill="#ffffff" stroke="none" />

                </g>

              </svg>

              <div style={{ color: '#ffffff', fontSize: 15, letterSpacing: 2 }}>BtMM</div>

              <div style={{ color: '#ffffff', fontSize: 34, fontWeight: 700 }}>Space Ride</div>

              <div style={{ color: '#ffffff', opacity: 0.85 }}>Leitplanken</div>

            </div>

            <p style={{ marginTop: 20 }}>

              Nur helfen, nicht schaden, auch nicht auf Kosten Einzelner. Bleibt der Mensch

              nicht sicher im Sattel, hält Space Ride an.

            </p>

          </div>

        </div>

      </section>


      <section className="ed-facts" aria-label="Leitplanken in vier Punkten">

        <div className="ed-wrap">

          <div><b>351</b><span>einzelne abgenommene Leitplanken mit Erklärung: 231 plus 120</span></div>

          <div><b>12 Runden</b><span>alle abgenommenen Runden vom 19.12.2026, plus §17</span></div>

          <div><b>1 nicht abgenommen</b><span>Nr. 9 Kontakt-Allowlist wurde ausdrücklich nicht abgenommen</span></div>

          <div><b>BtMM-Werte</b><span>Überschneidung mit BtMM-Werten und BtMM-Richtlinien</span></div>

        </div>

      </section>


      <section className="ed-band" id="entscheidungen">

        <div className="ed-wrap">

          <span className="ed-label">Entscheidungen</span>

          <h2>Abgenommen – mit diesen Hinweisen</h2>

          <div className="ed-prose">

            <p>

              Alle Leitplanken in den Listen unten wurden am 19.12.2026 abgenommen.

              Die folgenden Hinweise sind eingearbeitet:

            </p>

            <ul>

              <li><strong>Nicht abgenommen: Nr. 9 Kontakt-Allowlist.</strong> Kinder werden nicht auf eine freigegebene Kontaktliste begrenzt.</li>

              <li><strong>Zu Nr. 20:</strong> Es wird ein KI-Sprachraum erstellt. Eine KI prüft den Sprachraum nach den Space-Ride-Leitplanken und BtMM-Werten.</li>

              <li><strong>Zu Nr. 39:</strong> Bio-Saatgut wird bevorzugt, ebenso altes, robustes und vielfältiges Saatgut, zum Beispiel von Johnny’s Selected Seeds.</li>

              <li><strong>Zu Nr. 63:</strong> Space Ride meldet Hinweise auf Missbrauch und hilft, Missbrauch aufzudecken – ohne betroffene Menschen zu gefährden und ohne die mutmaßliche Täterperson zu warnen.</li>

              <li><strong>Zu Nr. 68:</strong> Bei sexueller Gewalt zählt zuerst Schutz. Mediation nur, wenn die betroffene Person sie frei will und sie sicher ist; je nach Schwere folgen Anzeige und Ahndung nach geltendem Recht.</li>

            </ul>

            <p>

              Acht Punkte, die aktuellen BtMM-Entscheidungen widersprechen, sind nicht

              übernommen. Abgenommen heißt: Diese Regeln gelten als Vorgabe. Ob jede

              einzelne Regel schon gebaut und geprüft ist, steht ehrlich beim jeweiligen

              Produktstand – nichts versprechen, was nicht gehalten werden kann.

            </p>

          </div>

        </div>

      </section>


      <section className="ed-band" id="alle-runden">

        <div className="ed-wrap">

          <span className="ed-label">Leitplanken</span>

          <h2>Alle abgenommenen Runden</h2>

          <div className="ed-prose">

            <ol>

              {leitplankenRunden.map((runde) => (

                <li key={runde}>{runde}</li>

              ))}

            </ol>

            <h3>§17. Nur Millisekunden in der Cloud – trotzdem Gedächtnis</h3>

            <p>

              Wie bei Pocket bleibt das Gesamte nur Millisekunden (benötigte Zeit) auf dem

              Server oder der Cloud und wird sofort gelöscht. Trotzdem Gedächtnis:

              lokal auf dem Gerät des Menschen, verschlüsselt, sichtbar, korrigierbar und

              löschbar. Bei fremden Anbietern darf sofortige Löschung nur versprochen

              werden, wo Zero Data Retention vertraglich zugesichert ist oder lokal

              verarbeitet wird.

            </p>

          </div>

        </div>

      </section>


      <section className="ed-band" id="leitplanken-suchen">

        <div className="ed-wrap">

          <span className="ed-label">Suche</span>

          <h2>Leitplanken durchsuchen</h2>

          <p className="ed-lead">

            Alle 351 Leitplanken stehen auf dieser Seite – durchsuchbar, ohne Download.

            Einfach einen Begriff eingeben, zum Beispiel „Notaus“, „Kinder“ oder „Werbung“.

          </p>

          <LeitplankenSuche punkte={allePunkte} />

        </div>

      </section>


      <section className="ed-band" id="leitplanken-231">

        <div className="ed-wrap">

          <span className="ed-label">231 Leitplanken</span>

          <h2>231 wertverträgliche Leitplanken mit Erklärung</h2>

          <p className="ed-lead">

            Diese 231 Punkte wurden aus 360 Ideen nach den BtMM-Werten gefiltert und

            danach abgenommen. Zum Lesen eine Kategorie öffnen.

          </p>

          <Kategorien kategorien={leitplanken231} />

        </div>

      </section>


      <section className="ed-band" id="leitplanken-120">

        <div className="ed-wrap">

          <span className="ed-label">120 weitere Leitplanken</span>

          <h2>120 weitere abgenommene Leitplanken mit Erklärung</h2>

          <p className="ed-lead">

            Diese Punkte waren zuerst als unsicher herausgefiltert und wurden danach

            abgenommen – alle außer Nr. 9 Kontakt-Allowlist. Die Nummerierung bleibt

            wie in der Entscheidungsliste, damit jeder Hinweis auffindbar bleibt.

          </p>

          <Kategorien kategorien={leitplanken120} />

        </div>

      </section>


      <section className="ed-band" id="werte">

        <div className="ed-wrap">

          <span className="ed-label">BtMM-Werte</span>

          <h2>Überschneidung mit BtMM</h2>

          <div className="ed-prose">

            <p>

              <strong>Hinweis auf dieser Space-Ride-Seite:</strong> Die Leitplanken

              überschneiden sich mit den BtMM-Werten und BtMM-Richtlinien. Sie gelten

              für Space Ride und intern auch für die Allkreis App. Mensch vor

              Gewinn, Würde ist nicht verhandelbar, keine Werbung für ganz BtMM,

              ehrlich rechnen, kleine Schritte.

            </p>

            <p>

              <strong>Merksatz:</strong> Space Ride darf den Ritt erleichtern, aber

              niemals den Reiter ersetzen. Bleibt der Mensch nicht sicher im Sattel,

              hält Space Ride an.

            </p>

          </div>

          <div className="ed-ctas" style={{ marginTop: 28 }}>

            <a className="ed-btn ed-btn-solid" href={l('/space-ride')}>Space Ride</a>

            <a className="ed-btn ed-btn-line" href={l('/space-ride/use-cases-pdf')} download>Use Cases als PDF</a>

            <a className="ed-btn ed-btn-line" href={l('/mitmachen')}>Bei BtMM mitmachen</a>

          </div>

        </div>

      </section>

    </>

  )

}
