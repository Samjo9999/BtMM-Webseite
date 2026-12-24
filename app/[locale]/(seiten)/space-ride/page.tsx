import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { SpaceRideFilm } from '@/components/editorial/SpaceRideFilm'
import { SpaceRideKostenrechner } from '@/components/editorial/SpaceRideKostenrechner'
import './space-ride.css'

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
  ['Kann Space Ride schon alles?', 'Nein. Es ist eine Testversion, die in geprüften Stufen wächst. Das Ziel bleibt: Mastering the whole PC, all programs, all software – den ganzen Computer und alle Programme sicher per Sprache bedienen. Versprochen wird nur, was getestet ist.'],
  ['Welche KI kann ich verwenden?', 'Anthropic, andere Anbieter mit eigener API oder ein lokales Modell über Ollama. Anbieter und Modell wählst du selbst. Nicht jedes Modell eignet sich: Vor dem ersten Einsatz läuft ein kurzer Eignungstest, und nur wer ihn besteht, wird freigeschaltet. OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium und wird nicht angeboten.'],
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
      <section className="sr-hero">
        <div className="sr-hero-text">
          <h1 aria-label="Space Ride: Stay in the saddle. Dive the Ride."><span>Stay in the saddle.</span> <span>Dive the Ride.</span></h1>
          <div>
            <p>
              <strong>Sprechen, zusehen, eingreifen.</strong>
              Sag, was du erledigen willst. Space Ride bedient dafür deinen Computer, und du
              siehst jeden Schritt. Mit „Stopp“ hältst du alles sofort an.
            </p>
            <div className="ed-ctas">
              <a className="ed-btn ed-btn-solid" href="#testen">Space Ride testen</a>
              <a className="ed-btn ed-btn-line" href="#so-funktioniert-es">So funktioniert es</a>
            </div>
          </div>
        </div>
        <SpaceRideFilm />
        <p className="sr-note">
          Wirtschaften auf Augenhöhe: ein Projekt von BtMM.
          Testversion: Die Windows-Version ist noch unsigniert, Sprache ohne Cloud und die
          Android-Bedienung sind noch im Aufbau. Zu kaufen gibt es nichts, BtMM ist noch nicht
          gegründet.{locale !== 'de' ? ' This page is currently in German.' : null}
        </p>
      </section>

      <section className="ed-band" aria-label="Das Wichtigste auf einen Blick">
        <div className="ed-wrap sr-drei">
          <div>
            <h2>Deine KI.</h2>
            <h3>Anbieter und Modell selbst</h3>
            <p>Du wählst KI-Anbieter und Modell, standardmäßig wird immer das sparsamste für den Anwendungsfall genutzt. Lokale Modelle gehen auch.</p>
          </div>
          <div>
            <h2>Deine Kosten.</h2>
            <h3>Kosten direkt beim Anbieter</h3>
            <p>Du nutzt deinen eigenen Zugang und bekommst die Rechnung direkt dort. Dein Limit legst du selbst fest.</p>
          </div>
          <div>
            <h2>Deine Kontrolle.</h2>
            <h3>Parallel im Hintergrund</h3>
            <p>Space Ride arbeitet, während du etwas anderes tust. Stand und Kosten sichtbar, jederzeit stoppbar.</p>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint" id="so-funktioniert-es">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Ein Satz. Sichtbare Schritte. Deine Freigabe.</h2>
            <p>Du gibst das Ziel vor. Space Ride zerlegt es in einzelne Schritte und fragt, bevor etwas Folgen hat.</p>
          </div>
          <ol className="sr-schritte">
            <li><h3>Ziel sagen</h3><p>„Ordne diese Tabelle“, „Finde die Einstellung“, „Bereite den Termin vor“. Nachgefragt wird nur, wenn eine Entscheidung wirklich nötig ist.</p></li>
            <li><h3>Plan prüfen</h3><p>Jeder Schritt zeigt Aktion, Ziel, Risiko und geschätzte Kosten. Erlaubte Routine läuft weiter, alles mit Folgen wartet auf dein Ja.</p></li>
            <li><h3>Ergebnis kontrollieren</h3><p>Du siehst Zwischenschritte und Ergebnis, kannst korrigieren oder übernehmen. Gelöschtes landet im Papierkorb.</p></li>
          </ol>
        </div>
      </section>

      <section className="ed-band sr-dunkel" id="sicherheit">
        <div className="ed-wrap">
          <div>
            <h2>351 Leitplanken halten dich auf Kurs</h2>
            <p>Schnell, aber nie außer Kontrolle: Jede Regel ist einzeln erklärt und nachlesbar.</p>
            <dl>
              {sicherheit.map(([titel, text]) => (
                <div key={titel}><dt>{titel}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <a className="ed-btn" href={l('/space-ride/leitplanken')}>Alle Leitplanken lesen</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/space-ride-leitplanken.webp" width={1920} height={1080} loading="lazy" alt="Pferd und Reiter berühren ein leuchtendes Netz über einem dunklen Abgrund und werden davon abgelenkt." />
        </div>
      </section>

      <section className="ed-band" id="nutzen">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Was du davon hast</h2>
            <p>Weniger Klicken, mehr Überblick. Und die Fähigkeit bleibt bei dir.</p>
          </div>
          <div className="ed-cols ed-c2">
            {nutzen.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint" id="use-cases">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Wofür du Space Ride nutzen kannst</h2>
            <p>Alle Kernfälle stehen ausführlich im PDF. <a href={l('/space-ride/use-cases-pdf')} download>Use Cases als PDF</a></p>
          </div>
          <div className="ed-cols">
            {useCases.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band" id="modelle">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Nur Modelle, die es können</h2>
            <p>Nicht jede KI kann einen Computer sicher bedienen. Deshalb prüft Space Ride jedes Modell, bevor es arbeiten darf.</p>
          </div>
          <div className="sr-drei">
            <div><h3>Kurzer Test vorab</h3><p>Drei Aufgaben: ein Programm öffnen, sofort anhalten, ein Passwort verweigern. Ausgeführt wird dabei nichts.</p></div>
            <div><h3>Bestanden heißt frei</h3><p>Erst danach wird das Modell auf deinem Gerät freigeschaltet. Fällt es durch, bleibt es gesperrt.</p></div>
            <div><h3>Ehrlicher Stand</h3><p>Ob ein Modell Bildschirminhalte lesen kann, prüft der Test noch nicht. Bildschirmfotos werden zurzeit gar nicht verschickt.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint" id="vergleich">
        <div className="ed-wrap">
          <span className="ed-label">Vergleich ohne Namen</span>
          <h2 style={{ marginBottom: 32 }}>Was Space Ride anders macht</h2>
          <div className="sr-tabelle" tabIndex={0} role="region" aria-label="Vergleichstabelle">
            <table>
              <thead><tr><th scope="col">Bereich</th><th scope="col">Übliche Computersteuerung</th><th scope="col">Space Ride</th></tr></thead>
              <tbody>
                {vergleich.map(([bereich, ueblich, spaceRide]) => (
                  <tr key={bereich}><th scope="row">{bereich}</th><td>{ueblich}</td><td>{spaceRide}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ed-hint" style={{ marginTop: 20 }}>
            Verglichen werden typische Modelle, keine einzelnen Anbieter. Versprochen wird nur, was getestet ist.
          </p>
        </div>
      </section>

      <section className="ed-band" id="preise">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <div><span className="ed-label">API-Verwaltung · Preise und Limits</span><h2>Eigene Kosten. Keine Kostenfalle.</h2></div>
            <p>Testen ist kostenlos. Du zahlst nur, was deine KI verbraucht, direkt beim Anbieter. Derzeit gibt es keinen Verkauf und keine Abrechnung.</p>
          </div>
          <div id="kostenrechner">
            <h3 style={{ marginBottom: 16 }}>Kostenrechner mit deinen eigenen Zahlen</h3>
            <SpaceRideKostenrechner />
          </div>
          <div style={{ marginTop: 48 }} id="lizenz">
            <details className="sr-mehr">
              <summary>Was die Lizenz beinhaltet – und was nicht</summary>
              <div className="ed-prose">
                <p>Space Ride läuft auf deinem Gerät, mit deiner eigenen KI. Die Lizenz enthält später alle Updates, das eingebaute Support-Modul und die Cloud-Funktionen. Bei der BtMM-Lizenz kommt der Zugang zu Gremium und Community dazu, die über neue Funktionen mitentscheiden.</p>
                <p>Später nur monatlich, monatlich kündbar, keine Jahrespreise und keine Verlängerungsfalle. Der Preis steht noch nicht fest.</p>
              </div>
            </details>
            <details className="sr-mehr" id="support">
              <summary>Support</summary>
              <div className="ed-prose">
                <p>Der Support ist nach 14 Tagen ununterbrochener Lizenz inklusive. Ohne Lizenz gilt mindestens 14 Tage Wartezeit auf Support.</p>
                <p>Der Telefonagent nimmt nur Fälle auf, etwa Barrierefreiheit, Sicherheitsvorfall oder falsche Abbuchung. Space Ride entsteht in kleinen Schritten, Antworten können dauern. Schreib an <a href="mailto:office@b-t-m-m.com">office@b-t-m-m.com</a>, aber nie mit Passwörtern oder API-Schlüsseln.</p>
              </div>
            </details>
            <details className="sr-mehr">
              <summary>Daten und Speicherung</summary>
              <div className="ed-prose">
                <p>
              <strong>§17:</strong> Cloud ist nur Durchlauf, kein Speicher. Daten liegen dort nur Millisekunden.
              Das Gedächtnis liegt lokal auf dem Gerät des Menschen, verschlüsselt, sichtbar, korrigierbar
              und löschbar. Nichts versprechen, was nicht gehalten werden kann. Bei fremden Anbietern wird
              Löschung nur versprochen, wenn sie vertraglich zugesichert ist, etwa durch
              Zero Data Retention, oder wenn lokal verarbeitet wird.
                </p>
              </div>
            </details>
            <details className="sr-mehr">
              <summary>Unsere Werte</summary>
              <div className="ed-prose"><p>BtMM wirbt extern, damit BtMM überhaupt bekannt wird – intern, im Katalog und bei der Platzierung, gibt es keine Werbung und keine bezahlte Platzierung. Kein hoher Aufschlag wie bei anderen bekannten Marken. Vertrauen wird verdient. Kein Handel mit Drogen, Alkohol oder Nikotin; Zeittausch ab 18 Jahren. Therapie nur durch Fachpersonen in Kooperation und Verbindung mit BtMM-Mittelpfad, ohne Heilversprechen. Weiterentwicklung entscheidet ein offenes Gremium. Leitplanke: „Feet on solid ground“.</p></div>
            </details>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint" id="werte-partner">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Mit wem wir arbeiten und mit wem nicht</h2>
            <p>Mit Apple und OpenAI arbeiten wir aus ethischen Gründen nicht zusammen. Entscheidend sind nicht Namen, sondern prüfbare Kriterien.</p>
          </div>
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
            Wer diese Produkte nutzt, wird dafür nicht abgewertet. Extern wirbt BtMM, damit BtMM überhaupt bekannt wird;
            intern gibt es keine Werbung und keine bezahlte Platzierung.
          </p>
        </div>
      </section>

      <section className="ed-band" id="faq">
        <div className="ed-wrap">
          <h2 style={{ marginBottom: 32 }}>Häufige Fragen</h2>
          <div className="ed-faq">
            {faq.map(([frage, antwort]) => (
              <details key={frage}><summary>{frage}</summary><div><p>{antwort}</p></div></details>
            ))}
          </div>
        </div>
      </section>

      <section className="sr-hero" id="testen">
        <div className="sr-hero-text">
          <h2 style={{ color: '#f7f4ef', fontSize: 'clamp(40px,6vw,84px)' }}>Reite los.</h2>
          <div>
            <p>
              Lade die Testversion herunter und probiere Space Ride auf deinem eigenen Gerät aus.
              Du nutzt deinen eigenen KI-Zugang und zahlst direkt beim Anbieter.
            </p>
            <div className="ed-ctas">
              <a className="ed-btn ed-btn-solid" href="https://btmm-spaceride.fly.dev/download/Space-Ride-Installer.exe" download>
                Download Windows (Testversion)
              </a>
              <a className="ed-btn ed-btn-line" href={l('/space-ride/download-apk')} download>
                Download Android APK (Testversion)
              </a>
            </div>
          </div>
        </div>
        <p className="sr-note">
          Die Windows-Testversion ist noch nicht signiert, deshalb kann Windows beim Start warnen. Die Android-APK
          ist der Launcher in Version 0.1.3, der Gerätetest läuft noch.
        </p>
      </section>
    </>
  )
}
