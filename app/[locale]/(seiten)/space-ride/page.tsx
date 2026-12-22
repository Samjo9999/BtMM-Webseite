import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { SpaceRideKostenrechner } from '@/components/editorial/SpaceRideKostenrechner'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const url = `https://b-t-m-m.com/${params.locale}/space-ride`
  const titel = 'Space Ride – Sprechen. Zusehen. Eingreifen.'
  const beschreibung =
    'Space Ride steuert deinen Computer oder dein Handy per Sprache. Stay in the saddle. Dive the Ride. Arbeit live verfolgen und jederzeit übernehmen. Eigene KI, eigene Kosten, klare Leitplanken. Ehrlicher Teststand, kein Verkauf.'
  return {
    title: { absolute: `${titel} | BtMM – Back to Meaning Maximization` },
    description: beschreibung,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'BtMM – Back to Meaning Maximization', title: titel, description: beschreibung, url },
  }
}

const nutzen = [
  ['Sprechen statt klicken', 'Du beschreibst das Ziel in einem Satz. Space Ride übersetzt es in einzelne, prüfbare Schritte – in Programmen, Dateien und im Browser. Tippen bleibt möglich, ist aber nicht der Engpass.'],
  ['Live dabei bleiben', 'Du siehst, was geplant ist, was gerade läuft und was als Nächstes kommt. Rückmeldung mitten in der Aufgabe ändert die Richtung, ohne von vorn zu beginnen.'],
  ['Jederzeit übernehmen', 'Maus, Tastatur, „Stopp“ oder „Nein“: Deine Eingabe hat immer Vorrang. Space Ride pausiert, erklärt den Stand und wartet auf deine Entscheidung.'],
  ['Lernen statt nur ausführen', 'Auf Wunsch zeigt Space Ride den Weg, markiert die passende Stelle und erklärt den Schritt. So bleibt die Fähigkeit bei dir – Denken wird gefördert, nicht verlernt.'],
] as const

const useCases = [
  ['Dokumente und Tabellen', 'Unübersichtliche Tabellen ordnen, Texte strukturieren, Quellen vergleichen, Zusammenfassungen und Entwürfe im Dialog erstellen. Freigabe und Endfassung bleiben deine Entscheidung.'],
  ['Recherche mit Quellen', 'Fragen klären, Angebote und Dokumente gegenüberstellen, Widersprüche sichtbar machen. Space Ride nennt Quellen und Unsicherheit, statt Sicherheit vorzutäuschen.'],
  ['Routine am Computer', 'Dateien finden und sortieren, Termine vorbereiten, Informationen zwischen Programmen übertragen, wiederkehrende Schritte als geprüften Ablauf speichern.'],
  ['Kreative Arbeit', 'Ideen entwickeln, Varianten vergleichen, Bilder, Texte und Präsentationen schrittweise verfeinern – mit deiner Rückmeldung bei jedem Zwischenschritt.'],
  ['Barrierefreiheit', 'Computerbedienung mit weniger Maus- und Tastaturarbeit. Sprache, große Ziele, klare Bestätigungen und ein sichtbarer Notaus senken Hürden im Alltag.'],
  ['Projekte im Hintergrund', 'Space Ride arbeitet parallel im Hintergrund. Stand und Kosten bleiben sichtbar, Entscheidungen und offene Punkte gespeichert.'],
] as const

const sicherheit = [
  ['Pause vor Folgen', 'Senden, Löschen, Käufe, Verträge und andere folgenreiche Aktionen laufen nie still durch. Space Ride zeigt Ziel, Inhalt, Kosten und Rückweg – und wartet auf dein Ja.'],
  ['Klare Verbote', 'Keine Passwörter oder Codes, keine Zahlungen, keine Sicherheitswarnungen wegklicken, keine heimliche Aufnahme, keine Rechteausweitung. Solche Schritte erklärt Space Ride, ausführen musst du selbst.'],
  ['Daten bleiben deine', 'Gedächtnis liegt lokal und verschlüsselt auf deinem Gerät: sichtbar, korrigierbar, löschbar. Bildschirm, Kamera und Mikrofon nur nach ausdrücklichem Ja für den konkreten Zweck.'],
  ['Kosten unter Kontrolle', 'Vor kostenpflichtigen Aufrufen stehen Schätzung, Modell und Limit. Du trägst deine Bremse selbst ein; Tageslimits zählen pro Kalendertag, nicht rollierend.'],
] as const

const produkthebel = [
  ['351 Leitplanken', 'Jede Regel einzeln erklärt und unter Leitplanken prüfbar. Nicht ein Versprechen, sondern ein nachlesbares Regelwerk: Pause vor Folgen, klare Verbote, Notaus.'],
  ['Eigene KI, eigene Kosten', 'Anbieter und Modell wählst du. Tester zahlen direkt beim Anbieter, BtMM sammelt keine Keys.'],
  ['Lokale Sprache als Ziel', 'Hören mit whisper.cpp, Sprechen mit Piper, auf dem eigenen Gerät und ohne Minutenkosten. Ehrlich: Einrichtung und Gerätetest laufen noch.'],
  ['Faire Monatslizenz', 'Später nur monatlich, monatlich kündbar, keine Jahrespreise und keine Verlängerungsfalle. Support nach 14 Tagen ununterbrochener Lizenz inklusive.'],
  ['Werbung nur nach außen', 'Extern wirbt BtMM, damit BtMM überhaupt bekannt wird. Intern – im eigenen Katalog und bei der Platzierung – gibt es keine Werbung und keine bezahlte Platzierung. Kein hoher Markenaufschlag; Vertrauen wird durch geprüfte Arbeit verdient, nicht gekauft.'],
] as const

const vergleich = [
  ['Kostenmodell', 'Gebündeltes Paket, Preis und Modell vom Anbieter festgelegt', 'Eigene API direkt beim Anbieter; Lizenz später nur monatlich'],
  ['Kontrolle', 'Aktionen laufen oft durch, Korrektur hinterher', 'Pause vor Folgen: Ziel, Inhalt, Kosten und Rückweg werden gezeigt, dein Ja entscheidet'],
  ['Daten', 'Konto und Verlauf in der Cloud des Anbieters', 'Gedächtnis lokal und verschlüsselt, sichtbar, korrigierbar, löschbar; Cloud nur Durchlauf (§17)'],
  ['Sprache', 'Cloud-Sprache nach Minuten abgerechnet', 'Lokale Sprache als Ziel: whisper.cpp und Piper ohne Minutenkosten, Teststand ehrlich benannt'],
  ['Weiterentwicklung', 'Anbieter entscheidet allein über Funktionen', 'Offenes Gremium: Rückmeldung, Wünsche und Abstimmungen über neue Funktionen'],
  ['Aufmerksamkeit', 'Werbung und Markenaufschlag finanzieren das Produkt', 'Werbung nur extern, intern keine Werbung und keine bezahlte Platzierung; geringer Aufschlag, ehrlich gerechnet'],
] as const

const faq = [
  ['Was ist Space Ride?', 'Eine Sprachsteuerung für den Computer, die Aufgaben in einzelne geprüfte Schritte zerlegt. Du sprichst, siehst die Arbeit live und kannst jederzeit eingreifen oder übernehmen.'],
  ['Kann Space Ride schon alles?', 'Nein. Es ist eine Testversion in geprüften Stufen. Ziel bleibt: Mastering the whole PC, all programs, all software – sichere Bedienung des ganzen Computers und aller Programme – versprochen wird nur, was getestet ist.'],
  ['Welche KI kann ich verwenden?', 'Anthropic, andere APIs, Google oder ein lokales Modell wie Ollama. Anbieter und Modell wählst du selbst, standardmäßig das kleinstmögliche Modell für die Aufgabe. OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium und wird nicht angeboten.'],
  ['Wie funktioniert die Sprache?', 'Ziel ist lokale Sprache auf dem eigenen Gerät: whisper.cpp zum Hören, Piper zum Sprechen, ohne Minutenkosten. Einrichtung und Gerätetest laufen noch; bis dahin gilt dieser Teil als Teststand, nicht als fertige Zusage. ElevenLabs ist nur eine ausdrückliche Wunsch-Option.'],
  ['Geht Android schon?', 'Android-Bedienung ist Teil des Ziels und der Testversion. Vollständige Steuerung aller Apps ist noch nicht getestet und wird nicht versprochen. Senden, Käufe und sensible Freigaben bleiben bestätigungspflichtig.'],
  ['Was kostet Space Ride?', 'Tester nutzen ihre eigenen APIs und zahlen direkt beim Anbieter. Später ist eine Echtheits- oder BtMM-Lizenz als Monatslizenz mit geringer Marge vorgesehen: monatlich kündbar, keine Jahrespreise. Preis steht noch nicht fest; derzeit kein Verkauf und keine Abrechnung.'],
  ['Wie funktioniert Support?', 'Das eingebaute Support-Modul ist der Standardweg. Support ist nach 14 Tagen ununterbrochener Monatslizenz inklusive; vorher ist ein einzelner Supportfall möglich. Telefonisch werden nur Fälle aufgenommen, etwa Barrierefreiheit, Sicherheitsvorfall oder falsche Abbuchung.'],
  ['Warum kein Apple oder OpenAI?', 'Aus ethischen Gründen und nach prüfbaren Kriterien: OpenAI ist wegen der Kooperation mit dem Verteidigungsministerium ausgeschlossen. Apple steht für ein geschlossenes Ökosystem mit starker Anbieterbindung und hohem Markenaufschlag; BtMM will offene Schnittstellen, eigene Wahl und Android und Web zuerst. Für andere Firmen gelten dieselben Kriterien statt einer pauschalen Liste.'],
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
            <span className="ed-label">BtMM – Wirtschaften auf Augenhöhe</span>
            <h1>Space Ride – <em>Stay in the saddle.</em> Dive the Ride</h1>
            <p className="ed-lead" style={{ maxWidth: '42rem', lineHeight: 1.65 }}>
              <strong style={{ display: 'block', marginBottom: 12 }}>
                Sprechen, zusehen, eingreifen.
              </strong>
              Space Ride steuert deinen Computer oder dein Handy per Sprache und arbeitet
              parallel im Hintergrund. Jederzeit stoppbar. Du gibst die Richtung vor.
              Space Ride macht die Schritte sichtbar.
            </p>
            <div className="ed-ctas" style={{ marginTop: 32 }}>
              <a className="ed-btn ed-btn-solid" href="https://btmm-spaceride.fly.dev/download/Space-Ride-Installer.exe" download>
                Windows-Testversion herunterladen
              </a>
              <a className="ed-btn ed-btn-line" href={l('/space-ride/use-cases-pdf')} download>
                Use Cases als PDF
              </a>
              <a className="ed-btn ed-btn-line" href={l('/space-ride/leitplanken')}>
                Leitplanken
              </a>
              <a className="ed-btn ed-btn-line" href="#testen">
                Space Ride testen
              </a>
            </div>
            <p className="ed-hint">
              Ehrlicher Teststand: Windows-Testversion, noch unsigniert. Lokale Sprache
              und Android-Bedienung werden eingerichtet und auf Geräten getestet.
              BtMM ist noch nicht gegründet; hier gibt es nichts zu kaufen.
            </p>

            <p className="ed-lead" style={{ marginTop: 24 }}>
              Wir arbeiten prinzipiell nicht mit Unternehmen wie Apple oder OpenAI zusammen –
              aus ethischen Gründen. Es gibt weitere Firmen, mit denen BtMM nicht
              zusammenarbeitet. Entscheidend sind nicht Namen, sondern prüfbare Kriterien
              aus unseren Werten und Leitplanken.
            </p>
            {locale !== 'de' ? <p className="ed-hint">This page is currently in German.</p> : null}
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
              Der Ritt durch den offenen Raum: Internet, KI und Computer – schnell,
              aber mit Leitplanken und beiden Füßen auf dem Boden.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-facts" aria-label="Space Ride USPs auf einen Blick">
        <div className="ed-wrap">
          <h2 style={{ gridColumn: '1 / -1', lineHeight: 1.25, margin: 0 }}>
            <span style={{ display: 'block' }}>Deine KI.</span>
            <span style={{ display: 'block' }}>Deine Kosten.</span>
            <span style={{ display: 'block' }}>Deine Kontrolle.</span>
          </h2>
          <div style={{ textAlign: 'center', padding: '2px 6px' }}><b style={{ display: 'block', fontSize: '1.02rem', lineHeight: 1.3, textAlign: 'center', marginBottom: 8, overflowWrap: 'break-word' }}>Anbieter und Modell selbst</b><span style={{ display: 'block', lineHeight: 1.55 }}>Du wählst KI-Anbieter und Modell, standardmäßig wird immer das sparsamste für den Anwendungsfall genutzt.</span></div>
          <div style={{ textAlign: 'center', padding: '2px 6px' }}><b style={{ display: 'block', fontSize: '1.02rem', lineHeight: 1.3, textAlign: 'center', marginBottom: 8, overflowWrap: 'break-word' }}>Kosten direkt beim Anbieter</b><span style={{ display: 'block', lineHeight: 1.55 }}>Eigene API, Rechnung direkt dort</span></div>
          <div style={{ textAlign: 'center', padding: '2px 6px' }}><b style={{ display: 'block', fontSize: '1.02rem', lineHeight: 1.3, textAlign: 'center', marginBottom: 8, overflowWrap: 'break-word' }}>Lokale Modelle</b><span style={{ display: 'block', lineHeight: 1.55 }}>whisper.cpp, Piper und lokale KI als Ziel – ehrlich als Teststand benannt</span></div>
          <div style={{ textAlign: 'center', padding: '2px 6px' }}><b style={{ display: 'block', fontSize: '1.02rem', lineHeight: 1.3, textAlign: 'center', marginBottom: 8, overflowWrap: 'break-word' }}>Parallel im Hintergrund</b><span style={{ display: 'block', lineHeight: 1.55 }}>Stand und Kosten sichtbar, jederzeit stoppbar</span></div>
        </div>
      </section>


      <section className="ed-band" id="produkthebel">
        <div className="ed-wrap">
          <h2>Was Space Ride anders macht – ruhig gezeigt</h2>
          <div className="ed-cols">
            {produkthebel.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band" id="vergleich">
        <div className="ed-wrap">
          <span className="ed-label">Vergleich ohne Namen</span>
          <h2>Typische Modelle, sachlich gegenübergestellt</h2>
          <div style={{ overflowX: 'auto', marginTop: 24 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '2px solid rgba(43,22,48,0.35)' }}>Bereich</th>
                  <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '2px solid rgba(43,22,48,0.35)' }}>Übliche Computersteuerung</th>
                  <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '2px solid rgba(43,22,48,0.35)' }}>Space Ride</th>
                </tr>
              </thead>
              <tbody>
                {vergleich.map(([bereich, ueblich, spaceRide]) => (
                  <tr key={bereich}>
                    <th style={{ textAlign: 'left', padding: '12px 16px', borderBottom: '1px solid rgba(43,22,48,0.18)', verticalAlign: 'top' }}>{bereich}</th>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid rgba(43,22,48,0.18)', verticalAlign: 'top' }}>{ueblich}</td>
                    <td style={{ padding: '12px 16px', borderBottom: '1px solid rgba(43,22,48,0.18)', verticalAlign: 'top' }}>{spaceRide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ed-hint" style={{ marginTop: 20 }}>
            Sachlicher Vergleich typischer Modelle, ohne einen Anbieter zu nennen und ohne
            Abwertung. Space Ride ist eine Testversion; versprochen wird nur, was getestet ist.
            Alle Leitplanken stehen unter <a href={l('/space-ride/leitplanken')}>Leitplanken</a>.
          </p>
          <div className="ed-ctas" style={{ marginTop: 24 }}>
            <a className="ed-btn ed-btn-solid" href="#testen">Space Ride testen</a>
            <a className="ed-btn ed-btn-line" href="#kostenrechner">Kosten selbst schätzen</a>
          </div>
        </div>
      </section>

      <section className="ed-band" id="nutzen">
        <div className="ed-wrap">
          <span className="ed-label">Nutzen</span>
          <h2>Arbeiten im Tempo deiner Gedanken</h2>
          <div className="ed-cols">
            {nutzen.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band" id="so-funktioniert-es">
        <div className="ed-wrap">
          <span className="ed-label">So funktioniert es</span>
          <h2>Ein Satz. Sichtbare Schritte. Deine Freigabe.</h2>
          <div className="ed-cols">
            <div><h3>1. Ziel sagen</h3><p>„Ordne diese Tabelle“, „Finde die Einstellung“, „Bereite den Termin vor“. Space Ride fragt nur nach, wenn eine Entscheidung wirklich nötig ist.</p></div>
            <div><h3>2. Plan prüfen</h3><p>Jeder Schritt zeigt Aktion, Ziel, Risiko und geschätzte Kosten. Erlaubte Routine läuft weiter, Folgen pausieren für deine Bestätigung.</p></div>
            <div><h3>3. Ergebnis kontrollieren</h3><p>Du siehst Zwischenschritte und Ergebnis, kannst korrigieren, rückgängig machen oder übernehmen. Gelöscht wird in den Papierkorb, nicht endgültig.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="use-cases">
        <div className="ed-wrap">
          <span className="ed-label">Use Cases</span>
          <h2>Konkrete Aufgaben, keine Show</h2>
          <div className="ed-cols">
            {useCases.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
          <div className="ed-ctas" style={{ marginTop: 24 }}>
            <a className="ed-btn ed-btn-line" href={l('/space-ride/use-cases-pdf')} download>
              Use Cases als PDF herunterladen
            </a>
          </div>
          <p className="ed-hint" style={{ marginTop: 16 }}>
            Ausführlich als PDF mit allen Kernfällen. Nur Umsetzbares wird versprochen.
          </p>
        </div>
      </section>

      <section className="ed-band" id="android">
        <div className="ed-wrap">
          <span className="ed-label">Android</span>
          <h2>Space Ride auch auf Android</h2>
          <div className="ed-cols">
            <div><h3>Handy per Sprache</h3><p>Ziel ist, auch das Android-Smartphone per Sprache zu bedienen: Apps öffnen, Informationen finden, Aufgaben vorbereiten und Schritte live verfolgen.</p></div>
            <div><h3>Du bleibst im Sattel</h3><p>Senden, Käufe, Berechtigungen und sensible Freigaben bleiben bestätigungspflichtig. „Stopp“ und Übernahme auf dem Gerät haben immer Vorrang.</p></div>
            <div><h3>Ehrlicher Teststand</h3><p>Eine Android-Testversion ist gebaut. Der Gerätetest auf Samjos Fairphone steht noch aus; vollständige Steuerung aller Apps ist noch nicht getestet und wird nicht versprochen.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="sicherheit">
        <div className="ed-wrap">
          <span className="ed-label">Sicherheit</span>
          <h2>Schnell, aber nie außer Kontrolle</h2>
          <div className="ed-cols">
            {sicherheit.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
          <div className="ed-prose" style={{ marginTop: 28 }}>
            <p>
              Alle 351 Leitplanken stehen einzeln mit Erklärung unter{' '}
              <a href={l('/space-ride/leitplanken')}>Leitplanken</a>. Wo Regeln sich
              überschneiden, gilt die strengere Fassung. Staatliches Recht wird nie ersetzt.
            </p>
            <p>
              <strong>§17:</strong> Cloud ist nur Durchlauf für Millisekunden, kein Speicher.
              Das Gedächtnis bleibt lokal und verschlüsselt. Bei fremden Anbietern wird
              Löschung nur versprochen, wenn sie vertraglich zugesichert ist, etwa durch
              Zero Data Retention, oder wenn lokal verarbeitet wird.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-band" id="preise">
        <div className="ed-wrap">
          <span className="ed-label">API-Verwaltung · Preise und Limits</span>
          <h2>Eigene Kosten. Keine Kostenfalle.</h2>
          <div className="ed-cols">
            <div><h3>Testversion</h3><p>Kostenlos testen. Tester nutzen ihre eigenen APIs und zahlen direkt beim gewählten Anbieter. BtMM sammelt keine Keys.</p></div>
            <div><h3>Monatslizenz später</h3><p>Echtheits- oder BtMM-Lizenz nur monatlich, mit geringer Marge und monatlich kündbar. Keine Jahrespreise, keine automatische Verlängerungsfalle. Preis noch offen.</p></div>
            <div><h3>Limits selbst setzen</h3><p>Modell, Tages- und Monatslimit bestimmst du. Standard ist das kleinstmögliche Modell; stärkere Modelle nur bewusst für schwierige Aufgaben.</p></div>
          </div>
          <p className="ed-hint" style={{ marginTop: 24 }}>
            Derzeit kein Verkauf, keine Abrechnung und keine Einnahmen. Erst nach
            Jobcenter-Klärung kann eine Lizenz angeboten werden.
          </p>
          <div id="kostenrechner" style={{ marginTop: 36 }}>
            <h3>Kostenrechner mit deinen eigenen Zahlen</h3>
            <SpaceRideKostenrechner />
          </div>

        </div>
      </section>

      <section className="ed-band" id="lizenz">
        <div className="ed-wrap">
          <span className="ed-label">Lizenz</span>
          <h2>Was die Lizenz beinhaltet – und was nicht</h2>
          <p className="ed-lead">
            Space Ride selbst läuft auf deinem Gerät, mit deiner eigenen KI und deinen
            eigenen Kosten. Die Lizenz schaltet die Dienste frei, die darüber
            hinausgehen – ehrlich aufgelistet, ohne Kleingedrucktes.
          </p>
          <div className="ed-cols">
            <div>
              <h3>Das ist enthalten</h3>
              <p>
                Alle Updates, das eingebaute Support-Modul und die Cloud-Funktionen.
                Bei der BtMM-Lizenz kommt der Zugang zu Gremium und Community dazu,
                die über neue Funktionen mitentscheiden.
              </p>
            </div>
            <div>
              <h3>Nur monatlich</h3>
              <p>
                Später nur monatlich, monatlich kündbar, keine Jahrespreise und keine
                Verlängerungsfalle. Du entscheidest jeden Monat neu – läuft die Lizenz
                aus, endet sie einfach.
              </p>
            </div>
            <div>
              <h3>Support ab 14 Tagen</h3>
              <p>
                Der Support ist nach 14 Tagen ununterbrochener Lizenz inklusive.
                Ohne Lizenz gilt mindestens 14 Tage Wartezeit auf Support.
              </p>
            </div>
          </div>
          <p className="ed-hint" style={{ marginTop: 24 }}>
            Derzeit kein Verkauf, keine Abrechnung und keine Einnahmen. Erst nach
            Jobcenter-Klärung kann eine Lizenz angeboten werden. Der Preis steht
            noch nicht fest.
          </p>
        </div>
      </section>

      <section className="ed-band" id="werte-detail">
        <div className="ed-wrap"><div className="ed-prose">
          <p>BtMM wirbt extern, damit BtMM überhaupt bekannt wird – intern, im Katalog und bei der Platzierung, gibt es keine Werbung und keine bezahlte Platzierung. Kein hoher Aufschlag wie bei anderen bekannten Marken. Vertrauen wird verdient. Kein Handel mit Drogen, Alkohol oder Nikotin; Zeittausch ab 18 Jahren. Therapie nur durch Fachpersonen in Kooperation und Verbindung mit BtMM-Mittelspur, ohne Heilversprechen. Weiterentwicklung entscheidet ein offenes Gremium. Leitplanke: „Feet on solid ground“.</p>
          <h3>Leitplanken – alle abgenommenen Runden</h3>
          <h3>§17. Nur Millisekunden in der Cloud – trotzdem Gedächtnis</h3>
          <p>Wie bei Pocket bleibt das Gesamte nur Millisekunden auf Server oder Cloud. Cloud ist nur Durchlauf, kein Speicher. Das Gedächtnis liegt lokal auf dem Gerät des Menschen, verschlüsselt, sichtbar, korrigierbar und löschbar. Nichts versprechen, was nicht gehalten werden kann.</p>
        </div></div>
      </section>


      <section className="ed-band" id="werte-partner">
        <div className="ed-wrap">
          <span className="ed-label">Werte und Partner</span>
          <h2>Warum wir mit manchen Firmen nicht zusammenarbeiten</h2>
          <p className="ed-lead">
            Wir arbeiten prinzipiell nicht mit Unternehmen wie Apple oder OpenAI zusammen –
            aus ethischen Gründen. Das ist keine Abwertung von Menschen, die diese Produkte nutzen. Es ist
            eine Entscheidung darüber, wessen Regeln, Preise und Interessen in BtMM-Software
            eingebaut werden.
          </p>
          <div className="ed-cols">
            <div>
              <h3>OpenAI: Gewalt und Schaden abwenden</h3>
              <p>
                OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium
                und wird in Space Ride nicht angeboten. BtMM-Leitplanken sagen: nur helfen, nicht
                schaden, Schaden aktiv abwenden und den Menschen vor Gewinn stellen. Eine KI, die
                zugleich militärischen Zwecken dient, passt nicht zu diesem Anspruch.
              </p>
            </div>
            <div>
              <h3>Apple: geschlossen statt Augenhöhe</h3>
              <p>
                BtMM steht für eigene Wahl, offene Schnittstellen, Reparierbarkeit und geringen
                Aufschlag statt hohem Markenaufschlag. Ein geschlossenes Ökosystem mit starker
                Bindung an einen Anbieter, eigenen Regeln für Apps und Zahlung und teuren Geräten
                widerspricht Wirtschaften auf Augenhöhe. Deshalb gilt bei uns: Android und Web
                zuerst, kein Zwang in ein einziges System.
              </p>
            </div>
            <div>
              <h3>Kriterien statt Firmenliste</h3>
              <p>
                Für Firmen wie diese prüfen wir: Kooperation mit Militär oder Überwachung,
                geschlossene Systeme mit Lock-in, Werbung und Verkauf von Aufmerksamkeit, hoher
                Markenaufschlag ohne erkennbaren Gegenwert, keine prüfbare Löschung oder Zero
                Data Retention und Entscheidungen ohne Mitsprache der Nutzer. Wer diese Kriterien
                erfüllt, ist kein Partner für BtMM – unabhängig vom Namen. Wer offen, fair und
                prüfbar arbeitet, kann es werden.
              </p>
            </div>
          </div>
          <p className="ed-hint" style={{ marginTop: 24 }}>
            Sachlich und ohne Abwertung: Andere Menschen dürfen andere Entscheidungen treffen.
            Space Ride bleibt bei eigener KI-Wahl, eigenen Kosten, lokalen Daten und Leitplanken,
            die jeder nachlesen kann.
          </p>
        </div>
      </section>

      <section className="ed-band" id="support">
        <div className="ed-wrap">
          <span className="ed-label">Support</span>
          <h2>Hilfe direkt in der Software</h2>
          <div className="ed-cols">
            <div><h3>Support-Modul</h3><p>Standardweg für Fragen und Probleme. Nach 14 Tagen ununterbrochener Monatslizenz inklusive, vorher als einzelner Supportfall möglich.</p></div>
            <div><h3>Telefon nur für Fälle</h3><p>Für Space Ride keine allgemeinen Telefonfragen. Der Telefonagent nimmt Fälle auf, etwa Barrierefreiheit, Sicherheitsvorfall oder falsche Abbuchung.</p></div>
            <div><h3>Ein-Mann-Projekt</h3><p>Space Ride entsteht in kleinen Schritten. Antworten können dauern. Schreib an <a href="mailto:office@b-t-m-m.com">office@b-t-m-m.com</a> – nie mit Passwörtern oder API-Keys.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="faq">
        <div className="ed-wrap">
          <span className="ed-label">FAQ</span>
          <h2>Häufige Fragen</h2>
          <div className="ed-faq">
            {faq.map(([frage, antwort]) => (
              <details key={frage}><summary>{frage}</summary><div><p>{antwort}</p></div></details>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band" id="testen">
        <div className="ed-wrap">
          <span className="ed-label">Testversion</span>
          <h2>Space Ride testen</h2>
          <p className="ed-lead">
            Lade die Testversion herunter und probiere Space Ride auf deinem eigenen
            Gerät aus: Windows-Testversion für den Computer, Android-APK fürs Handy.
          </p>
          <div className="ed-ctas" style={{ marginTop: 24 }}>
            <a className="ed-btn ed-btn-solid" href="https://btmm-spaceride.fly.dev/download/Space-Ride-Installer.exe" download>
              Download Windows (Testversion)
            </a>
            <a className="ed-btn ed-btn-line" href={l('/space-ride/download-apk')} download>
              Download Android APK (Testversion)
            </a>
          </div>
          <p className="ed-hint" style={{ marginTop: 20 }}>
            Ehrlicher Teststand: Die Windows-Testversion ist noch unsigniert, die
            Android-APK ist der Launcher in Version 0.1.3; der Gerätetest läuft noch.
            Lokale Sprache und Android-Bedienung werden eingerichtet und auf Geräten
            getestet. Kein Verkauf, keine Beiträge und keine Abrechnung – erst nach
            Jobcenter-Klärung kann eine Lizenz angeboten werden. Tester nutzen ihre
            eigenen APIs und zahlen direkt beim Anbieter.
          </p>
        </div>
      </section>

      <section className="ed-band" id="werte">
        <div className="ed-wrap">
          <span className="ed-label">BtMM</span>
          <h2>Technik auf Augenhöhe</h2>
          <div className="ed-prose">
            <p>
              Mensch vor Gewinn, ehrlich rechnen, keine Werbung für ganz BtMM und kein
              hoher Markenaufschlag. Space Ride soll möglichst vielen Menschen helfen,
              Computer sicherer und leichter zu bedienen. Start in Freiburg, Ziel weltweit.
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
