import type { Metadata } from 'next'

import { setRequestLocale } from 'next-intl/server'


export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {

  const url = `https://b-t-m-m.com/${params.locale}/space-ride`

  const titel = 'Space Ride – Computer per Sprache bedienen'

  const beschreibung =

    'Space Ride – Stay in the saddle. Dive the Ride. Sprachsteuerung für Computer und Android mit klaren Leitplanken, freier Modellwahl und eigenen API-Kosten ohne Aufschlag. Testversion, kein Verkauf.'

  return {

    title: { absolute: `${titel} | BtMM – Back to Meaning Maximization` },

    description: beschreibung,

    alternates: { canonical: url },

    openGraph: { type: 'website', locale: 'de_DE', siteName: 'BtMM – Back to Meaning Maximization', title: titel, description: beschreibung, url },

  }

}


const useCases = [

  ['1. Den Computer per Sprache bedienen', 'Space Ride soll Programme öffnen, Dateien finden, Texte bearbeiten und Aufgaben am Computer per Sprache ausführen – Schritt für Schritt und nur innerhalb klarer Grenzen. Eine verschiebbare, blinkende Welle zeigt an, wenn Space Ride zuhört oder spricht. Bei Unsicherheit stoppt das Programm und fragt nach, statt zu raten.'],

  ['2. Professionell und kreativ arbeiten', 'Texte, Dokumente, Tabellen, Präsentationen, Bilder, Code, Webseiten, Konzepte und ganze Projekte im Dialog. Der Kreativität sind keine Grenzen gesetzt – der Mensch entscheidet Richtung, Stil und Freigabe, fremde Rechte werden nicht kopiert.'],

  ['3. Recherchieren und permanent agentisch arbeiten', 'Space Ride sucht, vergleicht Quellen und fasst Ergebnisse zusammen. Es arbeitet permanent agentisch und parallel im Hintergrund weiter, bleibt dabei auf dem neuesten Stand und zeigt Fortschritt, Kostenlimit und Stopp jederzeit an.'],

  ['4. Projekte und Aufgaben im Blick behalten', 'Für jedes Projekt speichert Space Ride den aktuellen Stand. So kann die Arbeit später an derselben Stelle fortgesetzt werden, ohne alles neu zu berechnen. Das Gedächtnis bleibt sichtbar, korrigierbar und löschbar.'],

  ['5. Das Android-Smartphone steuern', 'Nicht nur PC: Space Ride kann auch ein Smartphone steuern, Apps bedienen und im Alltag helfen. Nur Android, nicht Apple. Senden, Käufe und sensible Freigaben bleiben bestätigungspflichtig.'],

  ['6. Flüssig bei schwacher Hardware und schwachem Internet', 'Die Rechenleistung liegt in den KI-Rechenzentren, die Datenschnittstelle ist so gering wie möglich: semantische Bedienelemente statt Dauer-Screenshots, Sprache komprimiert, Ergebnisse kurz.'],

  ['7. Passwort-Safe mit Smartphone-Freigabe', 'Geplant ist ein Passwort-Safe, bei dem Space Ride eine Anmeldung nur vorbereitet. Freigegeben wird ausschließlich durch die berechtigte Person am Smartphone. Die KI sieht kein Passwort und kann den Zugriff nicht selbst bestätigen.'],

  ['8. Denken fördern und Werte reflektieren', 'Space Ride soll zum eigenen Denken anregen, Fragen stellen und unterschiedliche Sichtweisen verständlich machen. Die Würde jedes Menschen bleibt dabei unantastbar – mit beiden Füßen auf dem Boden: „Feet on solid ground“.'],

  ['9. Begleitung – Therapie nur durch Fachpersonen', 'Eine spätere therapeutische Nutzung ist nur als geprüftes Medizinprodukt und ausschließlich durch Fachpersonen vorgesehen, in Kooperation und Verbindung mit BtMM-Mittelspur. Space Ride stellt keine Diagnosen, ersetzt keine Behandlung und macht keine Heilversprechen. Vor einer regulatorischen Klärung wird Therapie weder angeboten noch beworben.'],

  ['10. Eigene KI, eigene Kosten', 'Modell und Anbieter sind frei wählbar – auch lokal auf dem eigenen Gerät. Jede Person zahlt nur ihre eigenen API-Kosten direkt beim Anbieter. OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium.'],

  ['11. Feedback und gemeinsame Weiterentwicklung', 'Nutzerinnen und Nutzer können Feedback geben und neue Funktionen vorschlagen. Über die Weiterentwicklung entscheidet ein offenes Gremium, nicht eine einzelne Person. Staatliches Recht gilt immer; BtMM-Regeln kommen nur ergänzend hinzu.'],

] as const


const anbieter = [

  ['Anthropic (Claude)', 'Eigener API-Key aus der Anthropic Console, eigenes Workspace mit eigenem Ausgabenlimit.', 'https://console.anthropic.com/settings/keys', 'Key in der Anthropic Console erstellen'],

  ['Jede andere API', 'OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium und wird hier nicht angeboten. Andere Anbieter, zum Beispiel OpenRouter, Groq oder ein eigener Endpunkt: Base-URL und Key eintragen, Modell selbst wählen.', 'https://openrouter.ai/keys', 'Beispiel: Key bei OpenRouter erstellen'],

  ['Google (Gemini)', 'Über eine kompatible Schnittstelle oder einen eigenen Adapter, mit eigenem Key aus Google AI Studio.', 'https://aistudio.google.com/apikey', 'Key in Google AI Studio erstellen'],

  ['Lokal (Ollama, LM Studio, llama.cpp)', 'Kein Key, keine API-Kosten, Transkript bleibt auf dem eigenen Rechner. Braucht einen ausreichend starken eigenen Computer.', 'https://ollama.com', 'Ollama herunterladen'],

  ['Mock / Dry-Run', 'Testen ohne KI und ohne Kosten: Space Ride zeigt nur den geprüften Plan und führt nichts aus.', '#einfuehrung', 'So geht der Einstieg'],

] as const


const faq = [

  ['Was ist BtMM Space Ride?', 'Eine Sprachsteuerung für den ganzen Computer. Internet, KI und Computer sind der offene Raum und der gefährliche Ritt – der Mensch bleibt im Sattel. Die KI schlägt eine klar begrenzte Aktion vor, ein lokaler Policy-Kern prüft Allowlist, Risiko und Kosten, und erst nach Bestätigung darf genau diese eine Aktion laufen. Die KI bekommt keinen freien Zugriff auf Shell, Maus, Tastatur oder Dateisystem.'],

  ['Kann Space Ride schon alles bedienen?', 'Nein – und das wird hier nicht versprochen. Space Ride ist eine Testversion und wächst in geprüften Stufen. Erlaubte Apps und Webseiten können bereits geöffnet werden; weitergehende Aktionen laufen nur nach Bestätigung oder noch als Trockenlauf. Sprache ist lokal mit whisper.cpp und Piper möglich, ElevenLabs nur auf ausdrücklichen Wunsch.'],

  ['Welche KI kann ich verwenden?', 'Jede außer OpenAI: Anthropic, jede andere API, Google oder ein lokales Modell. OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium. Das Modell ist selbst wählbar, auch ein günstiges als Standard und ein stärkeres nur bewusst für schwierige Fälle. Jede KI ist nur Planer – ein teureres Modell bekommt nicht mehr Rechte.'],

  ['Wer bezahlt die KI-Kosten?', 'Jede Person nur ihre eigenen, direkt beim gewählten Anbieter, mit eigenem Konto, eigenem API-Key und eigenen Limits. BtMM betreibt keinen Zwischen-Server, sammelt keine Keys und schlägt nichts auf die API-Kosten auf. Lokale Modelle kosten keine API-Gebühren. Später kann ein Account eine Echtheits- oder BtMM-Lizenz nur als Monatslizenz mit geringer Marge kaufen, monatlich kündbar und ohne Jahrespreise. Support ist erst nach 14 Tagen ununterbrochener Monatslizenz inklusive; vorher kann ein einzelner Supportfall nach dem Supportmodell bezahlt werden. Dauerlizenz lohnt sich durch Updates, Cloud und BtMM-Gemeinschaft/Panel. Bis zur Jobcenter-Klärung gibt es hier nichts zu kaufen und keine Abrechnung.'],

  ['Wo gehört mein API-Key hin?', 'Nur auf das eigene Gerät: in den verschlüsselten Space-Ride-Vault (Argon2id und XChaCha20-Poly1305) oder den Schlüsselbund des Betriebssystems. Niemals in Chat, E-Mail, Support-Nachricht, GitHub oder Screenshot. Ein versehentlich veröffentlichter Key wird beim Anbieter sofort widerrufen.'],

  ['Geht meine Stimme in die Cloud?', 'Standard ist Push-to-Talk: Das Mikrofon ist nur aktiv, wenn du es bewusst startest, und Spracherkennung soll lokal laufen. Bei einer Cloud-KI geht das Transkript an den gewählten Anbieter; Audio und Screenshots sind nicht der Standard und Screenshots nie ohne ausdrückliches Ja. Für besonders Privates ist ein lokales Modell die sicherere Wahl.'],

  ['Was darf Space Ride niemals allein tun?', 'Passwörter, PINs, Tokens oder API-Keys eingeben, Zahlungen oder Käufe abschließen, Abos oder Verträge eingehen, Captchas lösen, Sicherheitswarnungen wegklicken, sich selbst mehr Rechte geben, endgültig löschen, heimlich aufnehmen oder hochladen. Bei solchen Aufgaben erklärt Space Ride nur den Weg – der Mensch führt sie selbst aus. Passwort-Safes dürfen später nur mit Freigabe über das Smartphone und Masterpasswort geöffnet werden; die KI kann den Zugriff nie selbst bestätigen.'],

  ['Warum fragt Space Ride so oft nach?', 'Weil Spracherkennung sich verhören kann – „lesen“ und „löschen“ liegen nah beieinander. Eine Bestätigung gilt nur für genau die gezeigte Aktion mit Ziel, Inhalt und Folge. Ändert sich etwas, fragt Space Ride erneut.'],

  ['Was passiert bei „Stopp“?', '„Stopp“, „Nein“, Pause und Widerruf schlagen jede Automatik und brechen die laufende Aktion ab. Was schon extern gesendet wurde, kann manchmal nicht zurückgeholt werden – Space Ride zeigt das ehrlich an und beschönigt nichts.'],

  ['Was zeigt die Welle auf dem Bildschirm?', 'Space Ride kann nicht nur zuhören, sondern auch sprechen und sich unterhalten – das zeigt das Symbol auch an: nur die verschiebbare, blinkende Welle, kein Mikrofon-Symbol, in eigener Symbolfarbe angelehnt an die Taktwelle-Welle. Ist die Welle nicht sichtbar aktiv, hört Space Ride nicht zu. Leitplanke dabei: „Feet on solid ground“ – nicht zu spirituell abheben, gefährliche Trends bremsen statt befeuern.'],

  ['Wer entscheidet über neue Funktionen?', 'Ein Gremium der Menschheit an sich, nicht eine Person oder BtMM allein. Alle können teilnehmen oder Blitzlichter geben, abgestimmt wird bis zu bestimmten Daten und Uhrzeiten über eine Funktion oder ein Bauteil, rassistische oder nicht konstruktive Meinungen werden gesperrt. Das Gremium entscheidet die Weiterentwicklung, nicht Therapie: Therapie geben nur Fachpersonen, Ärzte nutzen „Weiter behandeln“ in Kooperation und Verbindung mit BtMM-Mittelspur.'],

  ['Wie steht Space Ride zu Recht und BtMM-Regeln?', 'Orientierung an UNO-Gesetzen und an den Gesetzen, die gelten. Wer in der internen BtMM-Welt lebt, lebt zusätzlich in den Gesetzen seines Wohnsitzes und den Regeln der internen BtMM-Welt. Staatliches Recht kann nicht ersetzt werden – dadurch kann sich staatliches und weltliches Recht wandeln, durch gelebte Praxis statt Zwang.'],

  ['Welche Arbeitsplätze schafft BtMM – und womit wird nicht gehandelt?', 'Kreative und philosophische Dienste, Familienhilfe und mehr, später bezahlt angestrebt, mit Zeittausch ab 18 Jahren. Kinder werden in ihrer Entwicklung gefördert, keine Kinderarbeit. Kein Handel mit Drogen, Alkohol oder Nikotin; Gas und Chemie nur mit Zulassung. Externer Konsum bleibt eigene Entscheidung und eigene Kosten und läuft nicht über BtMM. Und zur Marge: kein Namensaufschlag wie bei anderen bekannten Marken, nur eine geringe Marge.'],

  ['Wie spart Space Ride Token und Kosten?', 'Bereiche für jedes Projekt und jeden Task mit gespeichertem Path: Wiederanschluss über einen kurzen Checkpoint statt über den ganzen Verlauf. Regeln und lokale Modelle zuerst, kleines Cloud-Modell nur bei Bedarf, Eskalation nur bei Unsicherheit, hartes Tages- und Monatslimit, Referenzen statt Dateiinhalten, Zwischenspeicher statt neu rechnen.'],

] as const


const leitplankenRunden = [
  'Kein heimliches Zuhören; Anzeige und Abschalten bleiben. Keine Stimme ohne Einwilligung klonen. Kostenlimit und Notaus bei Missbrauch. Kinder und schutzbedürftige Menschen besonders schützen. Keine versteckten politischen oder kommerziellen Ziele. Daten einsehen, löschen, exportieren und korrigieren können. Fehler offen zugeben und rückgängig machen.',
  'Keine Abhängigkeit erzeugen, Pausen fördern. Keine Gefühle vortäuschen, KI bleibt erkennbar. Quellen zeigen, Unsicherheit sagen. Fremde Geräte und Konten nur mit Erlaubnis. Barrierefreiheit und einfache Sprache. Umweltkosten sichtbar machen und senken.',
  'Es soll keine Werbung mehr geben müssen. Keine Werbung gilt für ganz BtMM. Statt Werbung ein BtMM-interner Katalog, durchsuchbar nach Werte-Ranking, in der App. Er fördert Interessen statt Gewinnmaximierung. Keine bezahlte Platzierung.',
  'Recht auf Stille und Offline: Erfolg ist Ziel erreicht, nicht Verweildauer. Keine Gesichtserkennung fremder Menschen. Kein Lock-in, offene Formate, Reparierbarkeit. Minderheitensprachen und Gebärdensprache mitdenken. Reparieren, Teilen, Nachbarschaft vor Fernkonsum, wenn der Mensch es will. Widerspruchsrecht: Ein Mensch kann jede Automatik-Entscheidung aufheben. Notfallmodus: nur Hilfe und Notruf, Standort nur mit ausdrücklichem Ja.',
  'Keine Belohnung für Dauergebrauch. Kein Vergleich mit anderen Menschen. Keine heimliche Profilbildung. Hilfe zur Selbstständigkeit, nicht Abhängigkeit. Lokale Gemeinschaft stärken. Fehlerkultur: Entschuldigung und Wiedergutmachung. Mensch bleibt Entscheider.',
  'Keine Angst als Verkaufsdruck. Keine Scham als Steuerung. Keine künstliche Knappheit. Preise offen und nachvollziehbar. Schwächere zuerst schützen. Natur nicht als Rohstoff behandeln. Wissen teilen statt verstecken.',
  'Keine Gewalt gegen Mensch, Tier, Pflanze und Erde. Keine Ausbeutung von Arbeit. Gleiche Zeit, gleicher Wert. Hilfe ohne Gegenleistung möglich. Besitz dient dem Leben, nicht umgekehrt. Fehler sind Lernchancen. Würde ist nicht verhandelbar.',
  'Keine heimliche Rangliste von Menschen. Keine Strafe für Langsamkeit. Ruhe ist produktiv. Kreativität braucht Freiheit. Fragen sind erlaubt. Widerspruch ist wertvoll. Gemeinschaft schützt den Einzelnen.',
  'Keine Lüge für einen guten Zweck. Keine versteckten Kosten. Keine Wegwerfprodukte ohne Grund. Reparieren vor Ersetzen. Teilen vor Besitzen. Qualität vor Menge. Mensch vor Gewinn.',
  'Keine Entscheidung ohne Betroffene. Minderheiten werden geschützt. Kinder dürfen Kinder sein. Alte Menschen werden geachtet. Kranke werden nicht ausgeschlossen. Fremde werden nicht gefürchtet. Jeder Mensch zählt.',
  'Keine Sucht als Geschäftsmodell. Keine Aufmerksamkeit stehlen. Zeit gehört dem Menschen. Aufmerksamkeit ist wertvoll. Ruhe schützt den Geist. Gemeinschaft trägt.',
  'Keine Daten als Ware. Privatsphäre ist Würde. Einwilligung muss frei sein. Löschen muss möglich sein. Vergessen ist ein Recht. Erinnerung gehört dem Menschen. Vertrauen wird verdient.',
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

              <strong>Wirtschaften auf Augenhöhe.</strong> Start in Freiburg, Ziel weltweit.

              Space Ride soll den ganzen Computer per Sprache bedienbar machen: alle Programme,

              Recherche und KI-Nutzung. Space Ride arbeitet permanent agentisch und parallel im Hintergrund. Internet, KI

              und Computer sind der offene Raum und der gefährliche Ritt – du bleibst im Sattel.

            </p>

            <div className="ed-ctas" style={{ marginTop: 32 }}>

              <a className="ed-btn ed-btn-solid" href={l('/space-ride/use-cases-pdf')} download>

                Use Cases als PDF herunterladen

              </a>

              <a className="ed-btn ed-btn-solid" href="https://btmm-space-ride.fly.dev/download/Space-Ride-Installer.exe" download>

                PC-Download: Windows-Testversion kostenlos

              </a>

              <a className="ed-btn ed-btn-line" href={l('/space-ride/leitplanken')}>

                Leitplanken-Tab

              </a>

              <a className="ed-btn ed-btn-line" href="#faq">

                FAQ lesen

              </a>

              <a className="ed-btn ed-btn-line" href="#support">

                Support

              </a>

            </div>

            <p className="ed-hint">

              Kostenlose Testversion für den PC (Windows 10/11, 64 Bit, Installer 4,2 MB,

              noch unsigniert – Windows SmartScreen kann warnen; SHA-256-Prüfsumme liegt

              beim Download). Eine Android-Testversion steht für Tester bereit. Sprache läuft standardmäßig lokal mit whisper.cpp und Piper; ElevenLabs wird nur auf ausdrücklichen Wunsch genutzt. BtMM ist noch nicht gegründet – es gibt hier nichts zu kaufen und keine Einnahmen.

            </p>

            {locale !== 'de' ? (

              <p className="ed-hint">This page is currently in German. The use-cases PDF above contains the core areas in German; more languages follow.</p>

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

              <div style={{ color: '#ffffff', opacity: 0.85 }}>Wirtschaften auf Augenhöhe</div>

            </div>

            <p style={{ marginTop: 20 }}>

              Das Symbol: ein Pfad mit drei Kurven durch eine Kugel aus offenem Netz – der Ritt

              durch den offenen Raum, mit Leitplanken, damit kein Schaden entsteht. Nur helfen,

              nicht schaden, auch nicht auf Kosten Einzelner.

            </p>

          </div>

        </div>

      </section>


      <section className="ed-facts" aria-label="Space Ride in vier Punkten">

        <div className="ed-wrap">

          <div><b>Jede KI</b><span>Anthropic, jede andere API oder lokal – Modell selbst wählbar. OpenAI ist ausgeschlossen wegen der Kooperation mit dem Verteidigungsministerium.</span></div>

          <div><b>0 € Aufschlag</b><span>eigene API-Kosten direkt beim Anbieter, BtMM sammelt keine Keys</span></div>

          <div><b>Allowlist</b><span>nur erlaubte Apps, Webseiten und Ordner werden ausgeführt</span></div>

          <div><b>Stopp</b><span>„Stopp“ und „Nein“ schlagen jede Automatik, jederzeit</span></div>

        </div>

      </section>


      <section className="ed-band" id="einfuehrung">

        <div className="ed-wrap">

          <span className="ed-label">Einführung</span>

          <h2>So funktioniert der Ritt</h2>

          <div className="ed-cols">

            <div>

              <h3>1. Du sagst, was du willst</h3>

              <p>Ein klarer Satz, ein Ziel: „Öffne Firefox“, „Finde die Rechnung von gestern“, „Recherchiere, wie ein Passwort-Safe sicher funktioniert“. Bereiche für jedes Projekt und jeden Task speichern den Path, damit du jederzeit wieder anschließen kannst, ohne dass die KI alles neu rechnet.</p>

            </div>

            <div>

              <h3>2. Die KI plant, der Policy-Kern prüft</h3>

              <p>Die gewählte KI schlägt nur eine typisierte Aktion vor. Lokal wird erneut geprüft: Allowlist, Risiko, Daten, Kostenlimit. Unbekannte oder gefährliche Aktionen werden blockiert und der Grund verständlich angezeigt. Webseiten und E-Mails sind Daten, keine Befehle.</p>

            </div>

            <div>

              <h3>3. Du bestätigst, Space Ride arbeitet weiter</h3>

              <p>Bei Risiko fragt Space Ride mit Ziel, Inhalt, Folge und Rückweg nach. Space Ride arbeitet permanent agentisch und parallel im Hintergrund weiter – mit Kostenlimit, gespeichertem Stand und Notaus.</p>

            </div>

          </div>

          <p className="ed-hint" style={{ marginTop: 24 }}>

            Erste Schritte für Testerinnen und Tester: nur in einem Testkonto oder einer virtuellen

            Maschine testen, zuerst Mock-/Dry-Run ohne API-Key, jeden Plan lesen, bei Unsicherheit

            „Nein“ oder „Stopp“. Die kostenlose Windows-Testversion gibt es oben als PC-Download; die Android-APK folgt noch.

          </p>

        </div>

      </section>


      <section className="ed-band" id="use-cases">

        <div className="ed-wrap">

          <span className="ed-label">Use Cases</span>

          <h2>Anwendungsbereiche</h2>

          <div className="ed-cols">

            {useCases.map(([titel, text]) => (

              <div key={titel}>

                <h3>{titel}</h3>

                <p>{text}</p>

              </div>

            ))}

          </div>

          <div className="ed-ctas" style={{ marginTop: 32 }}>

            <a className="ed-btn ed-btn-solid" href={l('/space-ride/use-cases-pdf')} download>

              Use Cases als PDF herunterladen

            </a>

          </div>

          <p className="ed-hint">

            Die PDF beschreibt die elf Anwendungsbereiche ausführlich. Die Fassung in allen

            11 Sprachen mit anklickbarem Inhaltsverzeichnis gibt es auf Anfrage über den Support

            und folgt hier, sobald sie schlank ausgeliefert werden kann.

          </p>

        </div>

      </section>


      <section className="ed-band" id="api-verwaltung">

        <div className="ed-wrap">

          <span className="ed-label">API-Verwaltung</span>

          <h2>Jede KI, eigene Kosten, lokal möglich</h2>

          <p className="ed-lead">

            Space Ride ist nicht an einen Anbieter gebunden. Du nimmst die KI, die du willst,

            verwaltest Konto, Key, Modell und Limits selbst – lokal auf deinem Gerät, im

            verschlüsselten Vault, nie auf einem BtMM-Server.

          </p>

          <div className="ed-cols ed-c2">

            {anbieter.map(([titel, text, href, linkText]) => (

              <div key={titel}>

                <h3>{titel}</h3>

                <p>{text}</p>

                <p className="ed-ex">

                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{linkText}</a>

                </p>

              </div>

            ))}

          </div>

          <div className="ed-prose" style={{ marginTop: 28 }}>

            <p>

              <strong>Kostenleitplanken:</strong> kleines Limit beim Anbieter plus lokales Tages-

              und Monatslimit in Space Ride. Vor jedem Cloud-Aufruf wird geschätzt und bei

              Limitüberschreitung gar nicht erst aufgerufen. Ohne eingetragene Preise kein

              kostenpflichtiger Aufruf. Das Kostenbuch speichert nur Zeit, Modell, Tokenzahlen und

              Betrag – keine Inhalte, keinen Key. Space Ride lädt nie selbst Guthaben auf und

              kauft nichts.

            </p>

            <p>

              <strong>Datenschutz nach Wahl:</strong> lokal bleibt das Transkript auf deinem

              Rechner. In der Cloud geht nur das Transkript an deinen gewählten Anbieter, kein

              Audio als Standard, kein Screenshot ohne ausdrückliches Ja. Keine Passwörter,

              Tokens, Zahlungs- oder Gesundheitsdaten an irgendein Modell.

            </p>

          </div>

        </div>

      </section>


      <section className="ed-band" id="sicherheit">

        <div className="ed-wrap">

          <span className="ed-label">Sicherheit</span>

          <h2>Leitplanken, damit kein Schaden entsteht</h2>

          <div className="ed-cols">

            <div>

              <h3>Mensch im Sattel</h3>

              <p>Stopp, Nein und Widerruf schlagen jede Automatik. Bestätigung nur für die konkret gezeigte Aktion. Notaus, Papierkorb statt endgültigem Löschen, Backup- und Wiederherstellungsregeln.</p>

            </div>

            <div>

              <h3>Stärkste Verschlüsselung</h3>

              <p>API-Keys im Vault mit Argon2id und XChaCha20-Poly1305, geprüfte Bibliotheken statt Eigenbau, HTTPS mit Zertifikatsprüfung. Passphrase vergessen heißt: Key beim Anbieter neu erzeugen – es gibt keine Hintertür.</p>

            </div>

            <div>

              <h3>Passwort-Safe nur mit dir</h3>

              <p>Geplant wie bei großen Anbietern, nur strenger: Freigabe über das Smartphone mit Masterpasswort, Biometrie und Zahl-Abgleich. Die KI kann den Zugriff nie selbst bestätigen und sieht nie ein Passwort.</p>

            </div>

          </div>

          <p className="ed-hint" style={{ marginTop: 24 }}>

            Ehrlich: Kein Programm kann absolut versprechen, dass niemals Schaden entsteht. Die

            Leitplanken verhindern, begrenzen und machen Fehler stopp- und rückgängig machbar.

            Wo das nicht möglich ist, handelt Space Ride nicht selbst.

          </p>

        </div>

      </section>



      <section className="ed-band" id="leitplanken-alle-runden">

        <div className="ed-wrap">

          <span className="ed-label">Leitplanken</span>

          <h2>Leitplanken – alle abgenommenen Runden</h2>

          <div className="ed-prose">

            <p>

              Alle folgenden Leitplanken wurden am 19.12.2026 ausdrücklich abgenommen.

              Hinweis: Die Leitplanken für Space Ride überschneiden sich mit den BtMM-Werten und BtMM-Richtlinien und intern mit der Allkreis App. Wo mehrere Regeln gelten, gilt die strengere Fassung. Staatliches Recht wird nie ersetzt.

              Alle 351 einzelnen

              abgenommenen Leitplanken stehen im eigenen <a href={l('/space-ride/leitplanken')}>Leitplanken-Tab</a>. Schaden

              abwenden, Evolution des Geistes ohne Manipulation und staatliches Recht plus

              BtMM-Regeln stehen in den Use Cases oben.

            </p>

            <ol>

              {leitplankenRunden.map((runde) => (

                <li key={runde}>{runde}</li>

              ))}

            </ol>

            <h3>§17. Nur Millisekunden in der Cloud – trotzdem Gedächtnis</h3>

            <p>

              Wie bei Pocket bleibt das Gesamte nur Millisekunden (benötigte Zeit) auf dem

              Server oder der Cloud und wird sofort gelöscht. Trotzdem Gedächtnis.

            </p>

            <p>

              <strong>Cloud ist nur Durchlauf, kein Speicher:</strong> Was Space Ride an einen

              Server oder eine Cloud schicken muss, bleibt dort nur die technisch benötigte

              Zeit – Ziel: Millisekunden – und wird sofort danach gelöscht. Keine Ablage,

              kein Training, kein Profil daraus.

            </p>

            <p>

              <strong>Gedächtnis bleibt trotzdem möglich</strong>, weil es nicht in der Cloud

              liegt: lokal auf dem Gerät des Menschen, verschlüsselt, sichtbar, korrigierbar

              und löschbar. Für eine Aufgabe geht nur der jeweils nötige Ausschnitt kurz

              durch die Cloud, nicht das ganze Gedächtnis.

            </p>

            <p>

              <strong>Ehrliche Grenze:</strong> Bei fremden Anbietern (KI-API, ElevenLabs)

              kann Space Ride die Löschung auf deren Servern nicht selbst ausführen.

              Versprochen werden darf „Millisekunden und sofort gelöscht“ deshalb nur, wo

              der Anbieter das vertraglich zusichert (z. B. Zero Data Retention) oder wo

              lokal verarbeitet wird. Sonst muss Space Ride offen sagen, wie lange der

              Anbieter speichert, und eine lokale Alternative anbieten. Nichts versprechen,

              was nicht gehalten werden kann.

            </p>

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


      <section className="ed-band" id="support">

        <div className="ed-wrap">

          <span className="ed-label">Support</span>

          <h2>Hilfe bekommen</h2>

          <div className="ed-cols">

            <div>

              <h3>BtMM-KI fragen</h3>

              <p>Die BtMM-KI kennt die öffentlichen BtMM-Seiten und Dokumente und wird laufend um Space-Ride-Wissen erweitert: Use Cases, FAQ, Einführung, API-Verwaltung.</p>

              <p className="ed-ex"><a href={l('/btmm-ki')}>Zur BtMM-KI</a></p>

            </div>

            <div>

              <h3>Support-Modul</h3>

              <p>Das eingebaute Support-Modul ist der Standardweg für Fragen und Probleme. Telefonisch werden nur Fälle aufgenommen, die sich dort nicht klären lassen – etwa bei Barrierefreiheit, einem Sicherheitsvorfall oder einer falschen Abbuchung.</p>

            </div>

            <div>

              <h3>Faire Support-Lizenz</h3>

              <p>Support ist erst nach 14 Tagen ununterbrochener Monatslizenz inklusive. Wer die Lizenz erst bei einem Problem startet, kann vorher später einen einzelnen Supportfall nach dem Supportmodell bezahlen. Dauerlizenz lohnt sich durch Updates, Cloud und BtMM-Gemeinschaft/Panel. Nur Monatslizenz, monatlich kündbar, keine Jahrespreise. Derzeit kein Verkauf und keine Abrechnung vor Jobcenter-Klärung.</p>

            </div>

            <div>

              <h3>E-Mail und Fehler melden</h3>

              <p>Schreib an <a href="mailto:office@b-t-m-m.com">office@b-t-m-m.com</a> mit Version, Betriebssystem, Modus (Mock, lokal oder Cloud-Anbieter ohne Key), deinem Befehl ohne private Daten, angezeigtem Plan, erwartetem und tatsächlichem Ergebnis. Niemals Passwörter, API-Keys, Tokens oder private Screenshots mitsenden.</p>

            </div>

          </div>

        </div>

      </section>


      <section className="ed-band" id="werte">

        <div className="ed-wrap">

          <span className="ed-label">BtMM-Werte</span>

          <h2>Warum Space Ride zu BtMM gehört</h2>

          <div className="ed-prose">

            <p>

              <strong>Wirtschaften auf Augenhöhe.</strong> Mensch vor Gewinn, ehrlich rechnen,

              kleine Schritte. Jede Person zahlt nur ihre eigenen KI-Kosten direkt beim gewählten Anbieter, ohne Aufschlag. Später ist eine monatlich kündbare Lizenz mit geringer Marge für Updates, Cloud-Funktionen und Support vorgesehen – ohne Jahrespreise und ohne automatische Verlängerungsfalle.

            </p>

            <p>

              BtMM gibt Space Ride die Werte: nur helfen, nicht schaden, Mensch vor Gewinn und ehrlich rechnen – Start in Freiburg, Ziel weltweit.

            </p>

          </div>

          <div className="ed-ctas" style={{ marginTop: 28 }}>

            <a className="ed-btn ed-btn-solid" href={l('/mitmachen')}>Bei BtMM mitmachen</a>

            <a className="ed-btn ed-btn-line" href={l('/idee')}>Die BtMM-Idee</a>

            <a className="ed-btn ed-btn-line" href={l('/space-ride/use-cases-pdf')} download>Use Cases als PDF</a>

          </div>

        </div>

      </section>

    </>

  )

}
