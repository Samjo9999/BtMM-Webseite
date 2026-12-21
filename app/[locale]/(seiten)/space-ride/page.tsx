import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const url = `https://b-t-m-m.com/${params.locale}/space-ride`
  const titel = 'Space Ride – Computer per Sprache bedienen'
  const beschreibung =
    'Space Ride: Stay in the saddle. Dive the Ride. Computer und Android per Sprache bedienen – permanent agentisch, mit klaren Leitplanken, lokaler Sprache, eigener KI und eigenen Kosten. Testversion, kein Verkauf.'
  return {
    title: { absolute: `${titel} | BtMM – Back to Meaning Maximization` },
    description: beschreibung,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'BtMM – Back to Meaning Maximization', title: titel, description: beschreibung, url },
  }
}

const bereiche = [
  ['Computer bedienen', 'Programme öffnen, Dateien finden, Texte bearbeiten, im Browser arbeiten. Space Ride führt nur aus, was erlaubt ist – und fragt nach, wenn eine Aktion Folgen hat.'],
  ['Recherchieren und schreiben', 'Quellen suchen und vergleichen, Zusammenfassungen, Dokumente, Tabellen und Präsentationen im Dialog erstellen. Der Mensch entscheidet über Richtung und Freigabe.'],
  ['Projekte weiterführen', 'Space Ride arbeitet permanent agentisch und parallel im Hintergrund. Es bleibt auf dem neuesten Stand, speichert den Fortschritt jedes Projekts und setzt die Arbeit später an derselben Stelle fort.'],
  ['Android im Alltag', 'Auch das Android-Smartphone lässt sich per Sprache bedienen. Senden, Käufe und sensible Freigaben bleiben immer bestätigungspflichtig.'],
  ['Denken fördern', 'Space Ride soll zum eigenen Denken anregen: erst selbst versuchen, dann Hinweise, dann prüfen. Fragen stellen, Sichtweisen vergleichen, Werte reflektieren – mit beiden Füßen auf dem Boden.'],
  ['Gemeinsam weiterentwickeln', 'Feedback und Funktionswünsche gehen an ein offenes Gremium, nicht an eine einzelne Person. So entscheidet die Gemeinschaft über die Weiterentwicklung.'],
] as const

const faq = [
  ['Was ist Space Ride?', 'Eine Sprachsteuerung für Computer und Android. Du sagst, was du brauchst. Die gewählte KI schlägt eine klar begrenzte Aktion vor, ein lokaler Prüfungskern kontrolliert Erlaubnis, Risiko und Kosten – und erst nach deiner Bestätigung läuft genau diese eine Aktion.'],
  ['Kann Space Ride schon alles?', 'Nein. Space Ride ist eine Testversion und wächst in geprüften Stufen. Was noch nicht sicher funktioniert, wird nicht versprochen. Das Ziel bleibt: Mastering the whole PC, all programs, all software – Schritt für Schritt, ohne eine Stufe zu überspringen.'],
  ['Welche KI kann ich verwenden?', 'Anthropic, jede andere API, Google oder ein lokales Modell wie Ollama – Modell und Anbieter wählst du selbst, auch das kleinstmögliche Modell zuerst. OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium und wird nicht angeboten.'],
  ['Geht meine Stimme in die Cloud?', 'Standard ist lokale Sprache: whisper.cpp hört zu, Piper spricht – beides auf dem eigenen Gerät, ohne Minutenkosten. ElevenLabs wird nur auf ausdrücklichen Wunsch genutzt. Das Mikrofon ist nur aktiv, wenn du es startest; eine blinkende, verschiebbare Welle zeigt das an.'],
  ['Was kostet Space Ride?', 'Deine API-Kosten zahlst du direkt beim gewählten Anbieter, ohne Aufschlag und ohne Namensaufschlag wie bei anderen bekannten Marken. Später ist eine Echtheits- oder BtMM-Lizenz als Monatslizenz mit geringer Marge vorgesehen: monatlich kündbar, keine Jahrespreise, keine automatische Verlängerungsfalle. Derzeit findet kein Verkauf statt.'],
  ['Wie funktioniert der Support?', 'Das eingebaute Support-Modul ist der Standardweg. Support ist nach 14 Tagen ununterbrochener Monatslizenz inklusive; vorher ist ein einzelner Supportfall möglich. Telefonisch werden nur Fälle aufgenommen, die sich im Modul nicht klären lassen – etwa Barrierefreiheit, ein Sicherheitsvorfall oder eine falsche Abbuchung. Der Telefonagent nimmt dann Name, Nummer und Anliegen auf.'],
  ['Was darf Space Ride niemals allein tun?', 'Passwörter oder Codes eingeben, Zahlungen auslösen, Verträge schließen, Sicherheitswarnungen wegklicken, sich selbst mehr Rechte geben oder heimlich aufnehmen. Bei solchen Aufgaben erklärt Space Ride den Weg – ausführen musst du selbst.'],
  ['Was passiert bei „Stopp“?', '„Stopp“, „Nein“ und Widerruf brechen jede laufende Aktion sofort ab. Sie schlagen jede Automatik, jederzeit.'],
] as const

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  const l = (pfad: string) => `/${locale}${pfad}`

  return (
    <>
      <section className="ed-band ed-phead">
        <div className="ed-wrap">
          <div>
            <span className="ed-label">BtMM · Space Ride</span>
            <h1>Space Ride – <em>Stay in the saddle.</em> Dive the Ride</h1>
            <p className="ed-lead">
              <strong>Wirtschaften auf Augenhöhe.</strong> Space Ride bedient Computer und
              Android per Sprache. Es arbeitet permanent agentisch und parallel im
              Hintergrund, bleibt auf dem neuesten Stand – und du bleibst im Sattel:
              Jede folgenreiche Aktion braucht deine Bestätigung.
            </p>
            <div className="ed-ctas" style={{ marginTop: 32 }}>
              <a className="ed-btn ed-btn-solid" href="https://btmm-space-ride.fly.dev/download/Space-Ride-Installer.exe" download>
                Windows-Testversion herunterladen
              </a>
              <a className="ed-btn ed-btn-line" href={l('/space-ride/use-cases-pdf')} download>
                Use Cases als PDF
              </a>
              <a className="ed-btn ed-btn-line" href={l('/space-ride/leitplanken')}>
                Leitplanken-Tab
              </a>
            </div>
            <p className="ed-hint">
              Kostenlose Testversion für Windows 10/11 (64 Bit, noch unsigniert – Windows
              SmartScreen kann warnen). Eine Android-Testversion steht für Tester bereit.
              BtMM ist noch nicht gegründet; es gibt hier nichts zu kaufen und keine Einnahmen.
            </p>
            {locale !== 'de' ? (
              <p className="ed-hint">This page is currently in German.</p>
            ) : null}
          </div>
          <div className="ed-prose">
            <div style={{ background: '#2b1630', borderRadius: 16, padding: 28, textAlign: 'center' }} aria-label="Space-Ride-Symbol: Pfad mit drei Kurven durch eine Kugel aus offenem Netz">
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
              <div style={{ color: '#ffffff', opacity: 0.85 }}>Wirtschaften auf Augenhöhe</div>
              <div style={{ color: '#ffffff', opacity: 0.7, fontSize: 14 }}>Start in Freiburg, Ziel weltweit</div>
            </div>
            <p style={{ marginTop: 20 }}>
              Das Symbol zeigt den Ritt durch den offenen Raum: Internet, KI und Computer –
              mit Leitplanken, damit kein Schaden entsteht.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-facts" aria-label="Space Ride in vier Punkten">
        <div className="ed-wrap">
          <div><b>Lokale Sprache</b><span>whisper.cpp und Piper auf dem eigenen Gerät – 0 € pro Minute, ElevenLabs nur auf Wunsch</span></div>
          <div><b>Eigene KI</b><span>Anthropic, jede andere API oder lokal. Eigene Kosten direkt beim Anbieter, ohne Aufschlag</span></div>
          <div><b>Permanent agentisch</b><span>parallel im Hintergrund, immer auf dem neuesten Stand, Fortschritt sichtbar</span></div>
          <div><b>Stopp</b><span>„Stopp“ und „Nein“ brechen jede Automatik sofort ab</span></div>
        </div>
      </section>

      <section className="ed-band" id="so-funktioniert-es">
        <div className="ed-wrap">
          <span className="ed-label">So funktioniert es</span>
          <h2>Drei Schritte, keine Überraschungen</h2>
          <div className="ed-cols">
            <div>
              <h3>1. Du sagst, was du brauchst</h3>
              <p>Ein klarer Satz genügt: „Öffne Firefox“, „Finde die Rechnung von gestern“, „Fasse diese Quellen zusammen“. Getippt geht es auch – Sprechen ist der Standard, nicht die Pflicht.</p>
            </div>
            <div>
              <h3>2. Space Ride plant und prüft</h3>
              <p>Die gewählte KI schlägt eine einzelne, klar begrenzte Aktion vor. Lokal wird geprüft: Ist sie erlaubt? Was kostet sie? Was sind die Folgen? Unbekannte oder gefährliche Aktionen werden blockiert und der Grund verständlich angezeigt.</p>
            </div>
            <div>
              <h3>3. Du entscheidest, Space Ride arbeitet</h3>
              <p>Bei Folgen fragt Space Ride mit Ziel, Inhalt und Rückweg nach. Danach arbeitet es permanent agentisch und parallel im Hintergrund weiter – mit Kostenlimit, gespeichertem Stand und Notaus.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="use-cases">
        <div className="ed-wrap">
          <span className="ed-label">Use Cases</span>
          <h2>Wofür Space Ride da ist</h2>
          <div className="ed-cols">
            {bereiche.map(([titel, text]) => (
              <div key={titel}>
                <h3>{titel}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="ed-hint" style={{ marginTop: 24 }}>
            Ausführlich stehen alle Anwendungsbereiche in den{' '}
            <a href={l('/space-ride/use-cases-pdf')} download>Use Cases als PDF</a>.
            Nur Umsetzbares wird versprochen – nichts darüber hinaus.
          </p>
        </div>
      </section>

      <section className="ed-band" id="api-verwaltung">
        <div className="ed-wrap">
          <span className="ed-label">API-Verwaltung</span>
          <h2>Deine KI. Deine Kosten. Deine Entscheidung.</h2>
          <div className="ed-prose">
            <p>
              Space Ride ist an keinen Anbieter gebunden. Du wählst Modell und Anbieter
              selbst – standardmäßig das kleinstmögliche Modell für die jeweilige Aufgabe,
              ein stärkeres nur bewusst für schwierige Fälle. Anthropic, jede andere API,
              Google oder ein lokales Modell wie Ollama: Alles ist möglich. OpenAI ist
              ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium.
            </p>
            <p>
              API-Kosten zahlst du direkt beim Anbieter, mit eigenem Konto, eigenem Key
              und eigenen Limits. BtMM sammelt keine Keys und schlägt nichts auf. Lokale
              Sprache mit whisper.cpp und Piper kostet pro Minute nichts; ein lokales
              Modell braucht gar keinen Key. Vor jedem kostenpflichtigen Aufruf schätzt
              Space Ride die Kosten und stoppt am Limit, das du selbst eingetragen hast.
            </p>
            <p>
              <strong>Monatslizenz statt Kostenfalle:</strong> Später braucht ein Account
              eine Echtheits- oder BtMM-Lizenz – nur als Monatslizenz mit geringer Marge,
              monatlich kündbar, ohne Jahrespreise und ohne automatische Verlängerung.
              Tester nutzen bis dahin ihre eigenen APIs direkt beim Anbieter. Derzeit
              findet kein Verkauf und keine Abrechnung statt.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-band" id="leitplanken">
        <div className="ed-wrap">
          <span className="ed-label">Leitplanken</span>
          <h2>Nur helfen, nicht schaden</h2>
          <div className="ed-cols">
            <div>
              <h3>Mensch im Sattel</h3>
              <p>Bestätigung gilt nur für die konkret gezeigte Aktion. Stopp, Nein und Widerruf schlagen jede Automatik. Gelöscht wird in den Papierkorb, nicht endgültig.</p>
            </div>
            <div>
              <h3>Keine Werbung, keine Abhängigkeit</h3>
              <p>Keine Werbung gilt für ganz BtMM – stattdessen ein interner Katalog nach Werten und Interessen, ohne bezahlte Platzierung. Keine Suchtmechanik, keine versteckten Ziele, keine Profilbildung. Vertrauen wird verdient.</p>
            </div>
            <div>
              <h3>Klare Grenzen</h3>
              <p>Kein Handel mit Drogen, Alkohol oder Nikotin; gefährliche Stoffe nur mit Zulassung. Zeittausch ab 18 Jahren, Kinder werden in ihrer Entwicklung gefördert. Therapie nur durch Fachpersonen in Kooperation und Verbindung mit BtMM-Mittelspur – keine Diagnosen, keine Heilversprechen.</p>
            </div>
          </div>
          <div className="ed-prose" style={{ marginTop: 28 }}>
            <h3>Leitplanken – alle abgenommenen Runden</h3>
            <p>
              Alle 351 Leitplanken stehen einzeln mit Erklärung im{' '}
              <a href={l('/space-ride/leitplanken')}>Leitplanken-Tab</a>. Sie überschneiden
              sich mit den BtMM-Werten; wo mehrere Regeln gelten, gilt die strengere
              Fassung. Staatliches Recht wird nie ersetzt. Leitplanke dabei:{' '}
              „Feet on solid ground“ – nicht abheben, gefährliche Trends bremsen statt befeuern.
            </p>
            <h3>§17. Nur Millisekunden in der Cloud – trotzdem Gedächtnis</h3>
            <p>
              Wie bei Pocket bleibt das Gesamte nur Millisekunden (benötigte Zeit) auf dem
              Server oder der Cloud und wird sofort gelöscht. Cloud ist nur Durchlauf,
              kein Speicher. Das Gedächtnis liegt lokal auf dem Gerät des Menschen,
              verschlüsselt, sichtbar, korrigierbar und löschbar.
            </p>
            <p>
              Ehrliche Grenze: Bei fremden Anbietern kann Space Ride die Löschung auf
              deren Servern nicht selbst ausführen. Versprochen wird „Millisekunden und
              sofort gelöscht“ nur mit vertraglicher Zusicherung wie Zero Data Retention
              oder bei lokaler Verarbeitung. Nichts versprechen, was nicht gehalten
              werden kann.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-band" id="support">
        <div className="ed-wrap">
          <span className="ed-label">Support</span>
          <h2>Hilfe, wenn du sie brauchst</h2>
          <div className="ed-cols">
            <div>
              <h3>Support-Modul</h3>
              <p>Das eingebaute Support-Modul ist der Standardweg für Fragen und Probleme – direkt in der Software, ohne Umwege. Support ist nach 14 Tagen ununterbrochener Monatslizenz inklusive; vorher ist ein einzelner Supportfall möglich.</p>
            </div>
            <div>
              <h3>Telefon nur für Fälle</h3>
              <p>Bei BtMM und Back to Balance kannst du auf Wunsch schnell mit einem Menschen sprechen. Für Space Ride nimmt der Telefonagent nur Fälle auf, die sich im Support-Modul nicht klären lassen – etwa Barrierefreiheit, ein Sicherheitsvorfall oder eine falsche Abbuchung.</p>
            </div>
            <div>
              <h3>Ehrlich zum Stand</h3>
              <p>Space Ride ist eine Testversion eines Ein-Mann-Projekts im Aufbau. Antworten können etwas dauern. Schreib an <a href="mailto:office@b-t-m-m.com">office@b-t-m-m.com</a> – niemals mit Passwörtern, API-Keys oder privaten Screenshots.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="faq">
        <div className="ed-wrap">
          <span className="ed-label">FAQ</span>
          <h2>Häufige Fragen</h2>
          <div className="ed-faq">
            {faq.map(([frage, antwort]) => (
              <details key={frage}>
                <summary>{frage}</summary>
                <div><p>{antwort}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band" id="werte">
        <div className="ed-wrap">
          <span className="ed-label">BtMM</span>
          <h2>Warum Space Ride zu BtMM gehört</h2>
          <div className="ed-prose">
            <p>
              <strong>Wirtschaften auf Augenhöhe.</strong> Mensch vor Gewinn, ehrlich
              rechnen, kleine Schritte. Space Ride soll für möglichst viele Menschen
              zugänglich sein – ohne hohen Markenaufschlag, ohne Werbung und ohne
              Abhängigkeit. Start in Freiburg, Ziel weltweit.
            </p>
          </div>
          <div className="ed-ctas" style={{ marginTop: 28 }}>
            <a className="ed-btn ed-btn-solid" href={l('/mitmachen')}>Bei BtMM mitmachen</a>
            <a className="ed-btn ed-btn-line" href={l('/software')}>Alle Software</a>
            <a className="ed-btn ed-btn-line" href={l('/space-ride/use-cases-pdf')} download>Use Cases als PDF</a>
          </div>
        </div>
      </section>
    </>
  )
}
