import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { seitenMeta } from '@/lib/seiten'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return seitenMeta('bildung', params.locale)
}

const themen = [
  ['Kinder und Schule', 'LebensWerkSchule Freiburg: fünf Kreise, keine Noten, Portfolio und Meisterstück. Spielen, Natur, Sprache und eine vorbereitete Umgebung.'],
  ['Abschlüsse', 'Hauptschulabschluss, Mittlere Reife, Fachhochschulreife und Abitur über externe Prüfungen – zum eigenen Zeitpunkt, auch mit 25 oder 40. Daneben der Kompetenzpass.'],
  ['Ausbildung', 'Dual in echten Standbeinen statt Übungsfirma: Küche, Unverpackt, Werkstatt, Garten, Körperarbeit, Software, Energie und Genossenschaftsverwaltung.'],
  ['Studium und Weiterbildung', 'Kompetenz statt Zertifikat: offen lernen, Praxis und Mentoring als Nachweis, Weiterbildung als bezahlte Arbeitszeit. Staatliche Wege bleiben offen.'],
  ['Berufe', 'Anerkannte Berufe von Koch und Tischlerin bis Fachinformatiker und Erzieherin – plus neue BtMM-Tätigkeiten wie Kreislauf-Koordinator und Wahre-Kosten-Berater.'],
  ['Erwachsene', 'Abend-Lernwerkstatt ohne Schulangst: Lesen, Rechnen, Sprachen, Digitales und Handwerk. Abschlüsse nachholen, umschulen, Erfahrung anerkennen lassen.'],
  ['Sprachen', 'Deutsch und Familiensprachen im Arbeitsalltag lernen, mit Tandems in Küche, Werkstatt und Versammlung – Sprachen als Schatz, nicht als Hürde.'],
  ['Digitales und KI', 'Software und Medien an echten BtMM-Apps lernen. KI hilft beim Erklären, Üben und Sortieren – entscheiden und verantworten tun Menschen.'],
  ['Handwerk und Bauen', 'Holz, Reparatur, Rückbau und Kreislaufbau mit Lehm und Second-Hand-Material. Gesellenstücke, die ein Standbein wirklich braucht.'],
  ['Landwirtschaft und Ernährung', 'Gewaltfreie Landwirtschaft ohne Pestizide, Herbizide und Insektizide. Bodenleben statt Chemie, Demeter und Bioland als Handelspartner.'],
  ['Körper und Gesundheit', 'Back to Balance: Entspannung und Wohlbefinden, keine Diagnose und keine Heilversprechen. Schul- und Alternativmedizin auf Augenhöhe.'],
  ['Wirtschaft und Gemeinschaft', 'Genossenschaft, interne Märkte, wahre Kosten und gewaltfreie Kommunikation. Wer eine Genossenschaft gründen will, lernt es an echten BtMM-Zahlen.'],
] as const

const stationen = [
  ['1. Frühe Kindheit', 'Spielen, Natur, Sprache, vorbereitete Umgebung.'],
  ['2. LebensWerkSchule', 'Fünf Kreise, keine Noten, Portfolio und Meisterstück.'],
  ['3. Abschluss-Wahl', 'Staatlicher Abschluss über externe Prüfung – oder Meisterstück und Kompetenzpass. Kein Zwang, keine Sackgasse.'],
  ['4. Übergangsjahr', 'Rotation durch Standbeine und Partnerbetriebe statt Warteschleife.'],
  ['5. Ausbildung', 'Dual in echten Standbeinen, Berufsschule plus BtMM-Lernwerkstatt, Gesellenstück für den internen Markt.'],
  ['6. Beruf und Weiterbildung', 'Arbeit zu gleichwertiger Zeit, Weiterbildung als bezahlte Arbeitszeit, Meister- und Gründungswege.'],
  ['7. Lehren und Rückkehr', 'Ältere lehren Jüngere, jede und jeder darf zurückkommen und neu anfangen. Kein Austritt ist endgültig.'],
] as const


const katalog = [
  ['Komplettes Schulwissen', 'Von der ersten Klasse bis zum Abitur, jedes Fach und jede Stufe', [
    ['Grundschule', 'Deutsch: Lesen, Schreiben, Rechtschreibung, Grammatik, Texte · Mathematik: Zahlen, Rechenarten, Geometrie, Sachrechnen · Sachunterricht: Natur, Körper, Zeit, Raum, Gemeinschaft · Englisch · Kunst · Musik · Sport · Religion und Ethik · Werken und Gestalten · Medienbildung'],
    ['Sekundarstufe I', 'Deutsch · Mathematik · Englisch · Französisch, Spanisch, Latein und weitere Sprachen · Biologie · Chemie · Physik · Informatik · Geschichte · Geografie · Politik und Wirtschaft · Ethik und Religion · Kunst · Musik · Sport · Technik · Hauswirtschaft · Textiles Gestalten'],
    ['Sekundarstufe II und Abitur', 'Alle Grund- und Leistungskurse: Sprachen und Literatur · Mathematik · Informatik · Biologie, Chemie, Physik · Geschichte, Politik, Wirtschaft, Geografie · Philosophie, Ethik, Religion · Kunst, Musik, Darstellendes Spiel · Sport · Prüfungsvorbereitung für Hauptschulabschluss, Mittlere Reife, Fachhochschulreife und Abitur'],
    ['Grundbildung für Erwachsene', 'Lesen und Schreiben · Rechnen im Alltag · Deutsch als Zweitsprache · digitale Grundbildung · Finanz- und Verbraucherwissen · Gesundheit und Ernährung · Rechte und Behörden verstehen'],
  ]],
  ['Jedes Studium', 'Alle Fächergruppen der Hochschulen, vom Bachelor bis zur Promotion', [
    ['Geistes- und Kulturwissenschaften', 'Philosophie · Geschichte · Sprach- und Literaturwissenschaften · Kunstgeschichte · Musikwissenschaft · Theater-, Film- und Medienwissenschaft · Religionswissenschaft und Theologie · Archäologie · Ethnologie · Kulturwissenschaften'],
    ['Gesellschaft, Recht und Wirtschaft', 'Soziologie · Politikwissenschaft · Psychologie · Pädagogik und Erziehungswissenschaft · Rechtswissenschaft · Betriebswirtschaft · Volkswirtschaft · Sozialwissenschaften · Kommunikationswissenschaft · Soziale Arbeit'],
    ['Mathematik, Informatik, Naturwissenschaften', 'Mathematik · Informatik und Data Science · Physik · Chemie · Biologie · Geowissenschaften · Umweltwissenschaften · Astronomie · Biochemie · Biotechnologie · Lebensmittelchemie'],
    ['Ingenieurwissenschaften und Technik', 'Maschinenbau · Elektrotechnik · Bauingenieurwesen und Architektur · Verfahrenstechnik · Energietechnik · Medizintechnik · Fahrzeugtechnik · Luft- und Raumfahrt · Werkstoffwissenschaft · Vermessungswesen'],
    ['Medizin und Gesundheit', 'Medizin · Zahnmedizin · Tiermedizin · Pharmazie · Pflegewissenschaft · Physiotherapie · Ergotherapie · Logopädie · Hebammenwissenschaft · Public Health · Ernährungswissenschaft'],
    ['Landwirtschaft und Umwelt', 'Agrarwissenschaften · Forstwissenschaft · Gartenbau · Landschaftsarchitektur · Ökologie · Umwelttechnik · Wasserwirtschaft · Klima- und Nachhaltigkeitswissenschaften'],
    ['Kunst, Musik, Design, Sport', 'Bildende Kunst · Musik und Musikpädagogik · Design · Architektur und Innenarchitektur · Fotografie und Film · Schauspiel und Tanz · Sportwissenschaft · Game Design'],
    ['Lehramt und Bildung', 'Lehramt Grundschule, Sekundarstufe, Gymnasium und Berufsschule · Sonderpädagogik · Erwachsenenbildung · Bildungsmanagement · E-Learning und Mediendidaktik'],
  ]],
  ['Jede Ausbildung', 'Alle dualen Ausbildungsberufe und schulischen Ausbildungen, nach Berufsfeldern', [
    ['Landwirtschaft, Natur, Umwelt', 'Landwirt · Gärtner in allen Fachrichtungen · Forstwirt · Tierwirt und Tierpfleger · Winzer · Fachkraft für Wasserversorgung, Abwasser und Kreislaufwirtschaft · Revierjäger · Pferdewirt · Fischwirt'],
    ['Produktion und Fertigung', 'Industriemechaniker · Zerspanungsmechaniker · Werkzeugmechaniker · Mechatroniker · Elektroniker in allen Fachrichtungen · Anlagenmechaniker · Verfahrensmechaniker · Chemikant und Pharmakant · Textil- und Bekleidungsberufe · Druck- und Medienberufe'],
    ['Bau, Architektur, Vermessung', 'Maurer · Beton- und Stahlbetonbauer · Zimmerer · Dachdecker · Tischler und Holzmechaniker · Maler und Lackierer · Fliesen-, Platten- und Mosaikleger · Straßenbauer · Tief- und Kanalbauer · Bauzeichner · Vermessungstechniker · Stuckateur · Gerüstbauer'],
    ['Naturwissenschaften und Labor', 'Chemielaborant · Biologielaborant · Physiklaborant · Lacklaborant · Stoffprüfer · Umweltschutztechnische Berufe · Geologietechniker'],
    ['Verkehr, Logistik, Schutz und Sicherheit', 'Berufskraftfahrer · Fachkraft für Lagerlogistik und Spedition · Kaufleute für Verkehrsservice · Eisenbahner · Schiffsmechaniker · Fachkraft für Schutz und Sicherheit · Werkfeuerwehr · Notfallsanitäter'],
    ['Kaufmännische Berufe und Verwaltung', 'Kaufleute für Büromanagement · Industriekaufleute · Kaufleute im Groß- und Außenhandel · Bank- und Versicherungskaufleute · Immobilienkaufleute · Steuerfachangestellte · Rechtsanwalts- und Notarfachangestellte · Verwaltungsfachangestellte · Kaufleute für Spedition und Logistik'],
    ['Handel, Verkauf, E-Commerce', 'Kaufleute im Einzelhandel · Verkäufer · Kaufleute im E-Commerce · Buchhändler · Drogisten · Automobilkaufleute · Kaufleute für Dialogmarketing'],
    ['IT, Medien, Gestaltung', 'Fachinformatiker in allen Fachrichtungen · IT-System-Elektroniker · Kaufleute für IT-Systemmanagement und Digitalisierungsmanagement · Mediengestalter Digital und Print · Mediengestalter Bild und Ton · Gestalter für visuelles Marketing · Fotografen'],
    ['Gesundheit, Pflege, Körper', 'Pflegefachkraft · Medizinische und Zahnmedizinische Fachangestellte · Pharmazeutisch-technische Assistenten · Physiotherapeuten · Ergotherapeuten · Logopäden · Diätassistenten · Augenoptiker · Hörakustiker · Orthopädietechnik-Mechaniker · Zahntechniker · Friseure und Kosmetiker'],
    ['Soziales, Erziehung, Hauswirtschaft', 'Erzieher · Kinderpfleger und Sozialassistenten · Heilerziehungspfleger · Hauswirtschafter · Fachpraktiker in Küche, Hauswirtschaft und Service · Bestattungsfachkraft'],
    ['Gastgewerbe, Ernährung, Lebensmittel', 'Koch · Fachkraft für Gastronomie und Küche · Hotelfachleute · Fachleute für Restaurants und Veranstaltungsgastronomie · Bäcker · Konditoren · Fleischer · Fachverkäufer im Lebensmittelhandwerk · Fachkraft für Lebensmitteltechnik · Brauer und Mälzer · Fachkraft für Süßwarentechnik'],
    ['Handwerk und Reparatur', 'Kraftfahrzeugmechatroniker · Land- und Baumaschinenmechatroniker · Zweiradmechatroniker · Anlagenmechaniker für Sanitär-, Heizungs- und Klimatechnik · Klempner · Metallbauer · Feinwerkmechaniker · Uhrmacher · Goldschmiede · Schuhmacher · Maßschneider · Gebäudereiniger · Schornsteinfeger'],
  ]],
  ['Jeder Beruf', 'Vom anerkannten Beruf bis zur neuen BtMM-Tätigkeit – mit Weg dorthin', [
    ['Anerkannte Berufe', 'Jeder Ausbildungsberuf führt in den Beruf: Geselle, Facharbeiterin, Meister, Technikerin, Fachwirt, Betriebswirtin – mit Aufstiegswegen ohne Sackgasse und Anerkennung von Erfahrung ohne Papier'],
    ['Akademische Berufe', 'Ärztin, Lehrer, Ingenieurin, Jurist, Psychologin, Architekt, Informatikerin, Sozialarbeiter, Forscherin, Professor – mit Praxis in Gemeinschaftsbetrieben und Kompetenzpass als Nachweis'],
    ['Freie und kreative Berufe', 'Künstlerin, Musiker, Autorin, Designer, Handwerkerin, Berater, Therapeutin im erlaubten Rahmen, Gründerin – intern anerkannt, extern mit den nötigen Zulassungen'],
    ['Neue BtMM-Berufe', 'Kreislauf-Koordinator · Wahre-Kosten-Berater · Reparatur-Meister · Lernbegleiter · Gemeinschafts-Ökonom · Bildungs-Gärtnerin – intern beschrieben und anerkannt, staatliche Anerkennung langfristig angestrebt, nie vorgetäuscht'],
    ['Berufe ohne Abschlusszwang', 'Wer es kann, darf es tun: Begleiter, Beraterin, Praktiker und Lehrende mit nachgewiesener Kompetenz – geschützte Titel und erlaubnispflichtige Tätigkeiten bleiben den Geprüften vorbehalten'],
  ]],
] as const

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  const l = (pfad: string) => `/${locale}${pfad}`
  return (
    <>
      <section className="ed-band ed-phead">
        <div className="ed-wrap">
          <div>
            <span className="ed-label">BtMM · Bildung</span>
            <h1>Bildung als <em>Lernplattform</em></h1>
            <p className="ed-lead">
              <strong>Wirtschaften auf Augenhöhe.</strong> Start in Freiburg, Ziel weltweit.
              Bildung bei BtMM ist ein Lebensweg ohne Sackgassen: alle Themen, komplettes Schulwissen, jedes Studium, jede Ausbildung und jeder Beruf im Katalog, Lernen mit KI – abgerechnet intern zu Selbstkosten über deinen Account
              in der BtMM-App.
            </p>
            <div className="ed-ctas" style={{ marginTop: 32 }}>
              <a className="ed-btn ed-btn-solid" href="https://app.b-t-m-m.com/" target="_blank" rel="noopener noreferrer">
                Zur App-Plattform
              </a>
              <a className="ed-btn ed-btn-line" href="/pdf/BtMM_Bildungskonzept.pdf" download>
                Bildungskonzept als PDF
              </a>
            </div>
            <p className="ed-hint">
              Die App gibt es schon heute, neue Konten brauchen einen Zugangscode. Diese Seite
              ist Konzept und Vorbereitung: BtMM ist noch nicht gegründet, es gibt hier nichts
              zu kaufen und keine Einnahmen.
            </p>
            {locale !== 'de' ? (
              <p className="ed-hint">This page is currently in German. The full concept is in the PDF above.</p>
            ) : null}
          </div>
          <div className="ed-prose">
            <span className="ed-label">Die Grundidee</span>
            <p>
              Kinder lernen in den fünf Kreisen, Jugendliche wählen Abschluss und Beruf in echten
              Standbeinen, Erwachsene holen Abschlüsse nach, schulen um und lehren weiter. Der
              interne Markt trägt das alles, weil Ausbildung, Produkte und Kurse intern zu
              Einkaufspreis und Selbstkosten zirkulieren – statt Gewinn aus Lernenden zu ziehen.
            </p>
            <p>
              Kompetenz vor Zertifikat, Begleitung vor Prüfung, Zugang vor Auslese. Wo Sicherheit
              und Recht es verlangen – Heilkunde, Strom, Gas, Statik – bleibt die geprüfte
              Fachkraft zuständig. Das steht offen im Konzept, nicht im Kleingedruckten.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-facts" aria-label="Bildung bei BtMM in vier Zahlen">
        <div className="ed-wrap">
          <div><b>7</b><span>Stationen vom Kind bis zum Beruf und zurück</span></div>
          <div><b>60</b><span>neue Bildungs-Bestandteile im Konzept</span></div>
          <div><b>132</b><span>Bildungs-Ideen zusammen mit der LebensWerkSchule</span></div>
          <div><b>Selbstkosten</b><span>intern, ohne Gewinnaufschlag</span></div>
        </div>
      </section>

      <section className="ed-band" id="themen">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Alle Themen</span><h2>Eine Plattform, viele Wege</h2></div>
            <p className="ed-lead">
              Kein Thema steht allein: Wer kochen lernt, rechnet wahre Kosten. Wer programmiert,
              lernt Datenschutz und Papier-und-Tinte-Design. Wer gärtnert, lernt Kreisläufe.
            </p>
          </div>
          <div className="ed-values">
            {themen.map(([titel, text]) => (
              <div key={titel}><b>{titel}</b><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>


      <section className="ed-band" id="katalog">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Der Katalog</span><h2>Alles abgedeckt: Schulwissen, Studium, Ausbildung, Beruf</h2></div>
            <p className="ed-lead">
              Der Lernkatalog der Plattform ist vollständig angelegt: komplettes Schulwissen,
              jedes Studium, jede Ausbildung und jeder Beruf haben ihren Platz – mit Lernweg,
              Material, KI-Übung, Praxis in den Standbeinen und Nachweis im Kompetenzpass.
            </p>
          </div>
          <p className="ed-note" style={{ marginTop: 0, marginBottom: 28 }}>
            Ehrlich zum Stand: Der Katalog ist Konzept und Aufbauplan. Gefüllt wird er in
            kleinen Schritten – zuerst Kurse und Abend-Lernwerkstatt, dann Ausbildungsplätze,
            dann Schule und Studium. Kein Eintrag ist ein Ausbildungs- oder Studienversprechen,
            und es gibt hier nichts zu kaufen.
          </p>
          {katalog.map(([titel, untertitel, gruppen]) => (
            <div key={titel} style={{ marginBottom: 40 }}>
              <span className="ed-label">{untertitel}</span>
              <h3 style={{ fontSize: 'clamp(28px,3vw,38px)', marginBottom: 16 }}>{titel}</h3>
              <div className="ed-faq">
                {gruppen.map(([gruppe, eintraege]) => (
                  <details key={gruppe}>
                    <summary>{gruppe}</summary>
                    <div><p>{eintraege}</p></div>
                  </details>
                ))}
              </div>
            </div>
          ))}
          <div className="ed-values">
            <div><b>Jeder Eintrag ein Lernweg</b><p>Ziel, Voraussetzungen, Lernmaterial, KI-Übung, Praxis, Mentoring und Nachweis – vom ersten Kurs bis zur staatlichen Prüfung, wenn sie gewollt ist.</p></div>
            <div><b>Fehlt etwas, kommt es dazu</b><p>Mitglieder tragen fehlende Fächer, Studiengänge, Ausbildungen und Berufe in den Katalog ein. Vollständigkeit wächst mit der Gemeinschaft, nicht mit Werbung.</p></div>
            <div><b>Abrechnung zu Selbstkosten</b><p>Jeder Katalog-Eintrag zeigt offen, was er intern kostet: Material, Raum, Begleitung – ohne Gewinnaufschlag, über deinen Account in der App.</p></div>
            <div><b>Berufs-Landkarte inklusive</b><p>Jedes Standbein zeigt, welche Katalog-Wege man dort lernen kann und wohin sie führen – intern in der Genossenschaft und extern auf dem Arbeitsmarkt.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint" id="lebensweg">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Der Lebensweg</span><h2>Sieben Stationen, keine Sackgassen</h2></div>
            <p className="ed-lead">
              Staatliche Abschlüsse werden nicht verschenkt und nicht erzwungen. Im
              Prüfungs-Atelier wird gezielt auf externe Prüfungen vorbereitet; der Kompetenzpass
              zeigt daneben mit Werken, Projekten und Zeugen, was ein Mensch wirklich kann.
            </p>
          </div>
          <div className="ed-values">
            {stationen.map(([titel, text]) => (
              <div key={titel}><b>{titel}</b><p>{text}</p></div>
            ))}
            <div>
              <b>Berufs-Landkarte</b>
              <p>Jedes Standbein zeigt offen, welche Berufe man dort lernen kann und wohin sie führen – intern und extern.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="ausbildung-studium">
        <div className="ed-wrap ed-two ed-mid">
          <div className="ed-prose">
            <span className="ed-label">Ausbildung</span>
            <h2 style={{ marginBottom: 24 }}>In echten Standbeinen</h2>
            <p>
              Ausbildung findet nicht in einer Übungsfirma statt, sondern mit echten Kunden:
              Unverpackt und Bocadillos, Werkstatt und Bauplatz, Garten und Höfe, Back to Balance,
              SoulTrack, PulseWave, POS und Silberhorn, Energiemanager, Shop und
              Genossenschaftsverwaltung. Das erste Jahr rotiert durch alle Kreise, danach wird
              spezialisiert.
            </p>
            <p>
              Ausbilder erwerben die Ausbildereignung und bleiben Lernbegleiter auf Augenhöhe.
              Ausbildungszeit zählt wie jede Arbeitszeit; Teilzeit und eigenes Tempo sind
              Normalfall, nicht Ausnahme. Ausbildung folgt dem Berufsbildungsgesetz, mit
              Kammer-Prüfungen bei IHK und Handwerkskammer.
            </p>
          </div>
          <div className="ed-prose">
            <span className="ed-label">Studium und Weiterbildung</span>
            <h2 style={{ marginBottom: 24 }}>Kompetenz statt Zertifikat</h2>
            <p>
              Intern gilt: Wer es kann, darf es tun – nachgewiesen durch Praxis und Mentoring,
              dokumentiert im Kompetenzpass. Statt Numerus Clausus offener Zugang, statt
              Studiengebühren Lernen als bezahlte Arbeitszeit im Gemeinschaftsbetrieb.
            </p>
            <p>
              Das führt nicht an staatlichen Abschlüssen vorbei, sondern kann zu ihnen hinführen:
              Externenprüfung nach Berufstätigkeit, Ausübungsberechtigung nach Jahren im Handwerk,
              Meister- und Fachwirt-Wege mit Aufstiegs-BAföG. Förderung wird ehrlich geprüft und
              beantragt – versprochen wird nichts, was nicht bewilligt ist.
            </p>
          </div>
        </div>
      </section>

      <section className="ed-band ed-tint" id="ki">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Lernen mit KI</span><h2>KI als Lernbegleiter, nicht als Richter</h2></div>
            <p className="ed-lead">
              Die BtMM-KI erklärt, übt, sortiert und fragt nach – in deinem Tempo und ohne
              Prüfungsangst. Sie ersetzt keine Lehrerin, keine Prüfung und keine Verantwortung:
              Was zählt, ist, was du kannst und zeigst.
            </p>
          </div>
          <div className="ed-values">
            <div><b>Erklären und üben</b><p>Von Lesen und Rechnen bis Fachtheorie: KI bereitet Aufgaben vor, gibt Rückmeldung und bereitet im Prüfungs-Atelier auf echte Prüfungen vor.</p></div>
            <div><b>An echten Projekten</b><p>Software- und Medienberufe lernen an SoulTrack, PulseWave, POS und Silberhorn – mit KI als Werkzeug und Datenschutz als Regel.</p></div>
            <div><b>Material für alle</b><p>Selbst erstellte Lernmaterialien gehören allen und zirkulieren intern zum Einkaufspreis oder als Leihgabe. Keine Lizenzkosten-Falle.</p></div>
            <div><b>Mensch entscheidet</b><p>Kompetenznachweis durch Praxis, Mentoring und Zeugen. KI darf vorschlagen, Menschen beurteilen und verantworten.</p></div>
          </div>
          <p style={{ marginTop: 28 }}>
            <a className="ed-more" href={l('/btmm-ki')}>Fragen an die BtMM-KI →</a>
          </p>
        </div>
      </section>


      <section className="ed-band" id="selbstdenken">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Denken nicht verlernen</span><h2>KI hilft – du denkst selbst</h2></div>
            <p className="ed-lead">
              KI ist bei BtMM ein Werkzeug zum Lernen, kein Ersatz für den eigenen Kopf.
              Wer nur Antworten abschreibt, lernt nichts. Darum gilt auf der Lernplattform:
              erst selbst denken, dann KI fragen, dann selbst prüfen.
            </p>
          </div>
          <div className="ed-values">
            <div><b>Erst selbst versuchen</b><p>Jede Aufgabe beginnt ohne KI: eigene Idee, eigener Ansatz, eigener Fehler. Erst wer selbst gerungen hat, erkennt eine gute Antwort.</p></div>
            <div><b>KI als Sparringspartner</b><p>Die KI stellt Gegenfragen, zeigt andere Wege und erklärt Schritt für Schritt – sie liefert keine fertigen Hausaufgaben zum Abschreiben.</p></div>
            <div><b>Erklären statt kopieren</b><p>Was du nicht in eigenen Worten erklären kannst, hast du noch nicht gelernt. Der Kompetenzpass zählt Können, nicht kopierte Texte.</p></div>
            <div><b>Quellen prüfen</b><p>KI kann irren und erfinden. Jede wichtige Aussage wird an Quelle, Buch, Versuch oder Fachperson geprüft – Zweifel ist Teil des Lernens.</p></div>
            <div><b>Ohne KI üben</b><p>Regelmäßige Zeiten ohne Bildschirm und ohne KI: Kopfrechnen, Schreiben von Hand, Gespräche, Werkstatt, Natur. Denken bleibt Muskelsache.</p></div>
            <div><b>Eigene Meinung bilden</b><p>KI zeigt mehrere Sichtweisen, entscheiden tust du. In Versammlung und Prüfung zählt deine begründete Stimme, nicht die der Maschine.</p></div>
          </div>
          <p className="ed-note">
            Merksatz der Lernplattform: KI darf dir den Weg zeigen – gehen, denken und
            verantworten musst du selbst. So wird KI Hilfe zum Selbstdenken, nicht Ersatz dafür.
          </p>
        </div>
      </section>

      <section className="ed-band" id="selbstkosten">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Selbstkosten-Abrechnung</span><h2>Über deinen Account, ohne Gewinnaufschlag</h2></div>
            <p className="ed-lead">
              BtMM hat zwei Marktkreisläufe: intern wird zum Einkaufspreis beziehungsweise zu
              nachweisbaren Selbstkosten gehandelt, extern leicht unter Markt, nie unter den
              Kosten. Für Bildung heißt das: Kurse, Werkstattzeit, Räume und Begleitung kosten
              Mitglieder intern nur die Selbstkosten.
            </p>
          </div>
          <div className="ed-values">
            <div><b>Account in der App</b><p>Angebote, Gesuche und Abrechnung laufen über deinen Account auf der App-Plattform: interner Bildungsmarkt mit Kursen, Lernpartnern und Score für internen Handel.</p></div>
            <div><b>Zeitkonto</b><p>Lehrzeit und Lernzeit zählen gleichwertig. Wer lehrt oder Patenschaften übernimmt, erhält Bonuscoins als geteilte Anerkennung.</p></div>
            <div><b>Produkte tragen mit</b><p>Auszubildende produzieren zuerst für den internen Markt. Ihre Produkte sparen der Gemeinschaft echte Kosten und tragen die Ausbildung ehrlich mit.</p></div>
            <div><b>Qualifizierungsfonds</b><p>Überschüsse der Standbeine nach Kosten, Lohn und Reserve fließen in den Fonds für Stipendien und Ausbildungsplätze – geregelt im Vollkonzept, Dokument 21.</p></div>
            <div><b>Kein Mensch ausgeschlossen</b><p>Beiträge und Kurskosten werden einkommensabhängig gestaffelt. Kein Mensch wird wegen Geld von Bildung ausgeschlossen.</p></div>
            <div><b>Ehrlich zum Stand</b><p>Das ist Konzept und Vorbereitung. Vor Gründung, Einnahmen oder Verträgen steht die rechtliche Klärung; heute wird hier nichts verkauft und nichts abgerechnet.</p></div>
          </div>
          <div className="ed-ctas" style={{ marginTop: 32 }}>
            <a className="ed-btn ed-btn-solid" href="https://app.b-t-m-m.com/" target="_blank" rel="noopener noreferrer">
              Zur App-Plattform
            </a>
            <a className="ed-btn ed-btn-line" href={l('/app')}>Die BtMM-App ansehen</a>
          </div>
          <p className="ed-hint">Neue Konten brauchen immer einen Zugangscode.</p>
        </div>
      </section>

      <section className="ed-band ed-tint" id="konzept">
        <div className="ed-wrap">
          <div className="ed-head">
            <div><span className="ed-label">Das Dokument</span><h2>BtMM Bildungskonzept</h2></div>
            <p className="ed-lead">
              Vom Kind bis zum Beruf und zurück: die Erweiterung der LebensWerkSchule Freiburg zu
              einem gesamten Bildungskonzept, abgeglichen mit dem BtMM-Vollkonzept Kapitel 12 und
              Dokument 21. Stand 19.12.2026, 18 Seiten.
            </p>
          </div>
          <div className="ed-docs">
            <a href="/pdf/BtMM_Bildungskonzept.pdf" download>
              <code>PDF</code>
              <span><b>BtMM_Bildungskonzept.pdf</b><span>Lebensweg, Abschlüsse, Ausbildung in den Standbeinen, interner Markt, Erwachsene, Inklusion, Recht und Förderung – plus alle 60 Bildungs-Bestandteile als einzelne Ideen.</span></span>
              <em>Download</em>
            </a>
            <a href="/pdf/21-bildung-finanzieren.pdf">
              <code>21</code>
              <span><b>Bildung finanzieren</b><span>Qualifizierungsfonds, Förderwege und Bindung statt Geld – Dokument 21 aus dem Vollkonzept.</span></span>
              <em>PDF</em>
            </a>
            <a href={l('/dokumente')}>
              <code>Alle</code>
              <span><b>Alle Dokumente</b><span>Das Vollkonzept und alle weiteren BtMM-Dokumente zum Lesen und Herunterladen.</span></span>
              <em>Übersicht</em>
            </a>
          </div>
          <p className="ed-note">
            Kleine Schritte: erst Abend-Lernwerkstatt und Kurse, dann Ausbildungsplätze in den
            Standbeinen, erst mit Genehmigung und Team die Schule. Die Ersatzschule braucht in
            Baden-Württemberg die Genehmigung des Regierungspräsidiums und trägt drei Jahre
            Wartefrist ohne Landeszuschüsse.
          </p>
          <div className="ed-next">
            <span className="ed-label" style={{ margin: 0 }}>Weiter</span>
            <a className="ed-go" href={l('/mitmachen')}>Mitmachen →</a>
          </div>
        </div>
      </section>
    </>
  )
}
