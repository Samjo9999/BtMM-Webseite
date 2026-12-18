'use client'

import { useEffect, useMemo, useState } from 'react'

/**
 * Kombinations-Teststand (Papier-und-Tinte).
 * Bewusst ohne Verkauf, Buchung, Abo oder Spende und ohne externes Tracking:
 * UTM-Werte und Motivtest bleiben nur im Browser (localStorage) und werden
 * erst sichtbar, wenn die Person selbst eine Interessen-Mail abschickt.
 */

type Idee = {
  id: string
  titel: string
  status: 'Testbar' | 'Entwurf' | 'Partner gesucht' | 'Geplant'
  text: string
  naechsterSchritt: string
  link?: string
  linkText?: string
}

const IDEEN: Idee[] = [
  {
    id: 'shop-kapitelvideos',
    titel: 'Shop + Kapitelvideos mit Messung',
    status: 'Testbar',
    text: 'Kapitelvideos verlinken mit UTM-Parametern auf diese Seite und zur Shop-Warteliste. So lässt sich Interesse je Kapitel und Plattform messen, ohne dass etwas verkauft wird.',
    naechsterSchritt: 'Messlink in btmm-posting ist vorbereitet und standardmäßig aus; erst nach Freigabe in Posttexte übernehmen.',
    link: '/de/shop/warteliste?utm_source=kombinationen&utm_medium=teststand&utm_campaign=shop-interesse',
    linkText: 'Shop-Interesse vormerken',
  },
  {
    id: 'silberhorn-shop',
    titel: 'Silberhorn + Shop',
    status: 'Entwurf',
    text: 'Dezenter Hinweis nur im Optionen-Menü des Spiels auf den künftigen Shop, ohne Kauf, Werbung oder Belohnung im Spielverlauf.',
    naechsterSchritt: 'Linkziel mit UTM utm_source=silberhorn ist hier testbar; Einbau ins Spiel erst mit dem nächsten regulären Build.',
    link: '/de/shop/warteliste?utm_source=silberhorn&utm_medium=optionen&utm_campaign=shop-interesse',
    linkText: 'So käme man aus Silberhorn hierher',
  },
  {
    id: 'true-cost-unverpackt',
    titel: 'True Cost Scanner + Unverpackt',
    status: 'Entwurf',
    text: 'Der Scanner zeigt neben dem Preis die wahren Kosten und verweist bei verpackten Produkten auf unverpackte Alternativen in der Nähe.',
    naechsterSchritt: 'Etikett-Entwurf unten prüfen; echte Produktdaten erst mit Partnerladen und geprüften Quellen.',
  },
  {
    id: 'pos-buchungsassistent',
    titel: 'POS + Buchungsassistent als Paket',
    status: 'Geplant',
    text: 'Kasse und Buchungsassistent als ein Paket für kleine Betriebe: verkaufen, belegen und buchen ohne doppelte Eingabe.',
    naechsterSchritt: 'Paket-Checkliste unten; vor echtem Kassenbetrieb TSE- und Rechtsklärung, kein Verkauf des Pakets im Teststand.',
  },
  {
    id: 'guardian-siegel',
    titel: 'Guardian als Vertrauenssiegel',
    status: 'Entwurf',
    text: 'Ein Siegel nur für Projekte, die Guardian-Checks sichtbar bestehen: Tests, Secret-Scan, Abhängigkeiten und ehrliche Aussagen.',
    naechsterSchritt: 'Siegel-Entwurf und Kriterien unten; Vergabe erst nach dokumentierter Prüfung, kein Selbst-Siegel ohne Nachweis.',
  },
  {
    id: 'soultrack-light-gruppen',
    titel: 'SoulTrack-Light für Gruppen',
    status: 'Geplant',
    text: 'Leichte Gruppen-Ansicht für Alltag, Stimmung und gegenseitige Aufmerksamkeit, ohne Diagnose und ohne Therapie-Ersatz.',
    naechsterSchritt: 'Erst Zweckbestimmung und Datenschutz klären; im Teststand nur Interesse sammeln, keine Gesundheitsdaten.',
  },
  {
    id: 'silberhorn-beta-club',
    titel: 'Silberhorn-Beta-Club',
    status: 'Testbar',
    text: 'Interessierte Testerinnen und Tester für den geschlossenen Android-Test, mit Rückmeldung zu Spielgefühl statt Kaufanreizen.',
    naechsterSchritt: 'Interesse per Mail mit Betreff unten; Aufnahme nur im Rahmen des Play-Tests, keine Zahlung.',
  },
  {
    id: 'true-cost-etikett-partner',
    titel: 'True-Cost-Etikett für Partner',
    status: 'Partner gesucht',
    text: 'Regaletikett mit Preis, wahren Kosten und kurzer Begründung als QR-Link, damit Partnerläden Transparenz sichtbar machen können.',
    naechsterSchritt: 'Musteretikett unten mit einem Partnerladen auf Verständlichkeit testen.',
  },
  {
    id: 'bocadillos-catering',
    titel: 'Bocadillos-Catering, klein',
    status: 'Geplant',
    text: 'Kleine Bocadillos-Runden für Treffen und offene Abende als Kostprobe des späteren Imbiss-Standbeins.',
    naechsterSchritt: 'Erst Hygiene, Räume und Erlaubnis klären; hier nur Interesse, keine Bestellung.',
  },
  {
    id: 'btb-betriebspause',
    titel: 'Back-to-Balance-Betriebspause',
    status: 'Geplant',
    text: 'Kurze sanfte Entspannungspausen für Teams als Testformat, ausdrücklich Entspannung und keine Diagnose oder Therapie.',
    naechsterSchritt: 'Interesse von Betrieben sammeln; Termine und Preise erst nach Klärung und Raumfrage.',
    link: 'https://backtobalance.online',
    linkText: 'Back to Balance ansehen',
  },
  {
    id: 'motivtest',
    titel: 'Motivtest vor Produktion',
    status: 'Testbar',
    text: 'Welche Motivreihe spricht an, bevor irgendetwas gedruckt wird? Die Auswahl unten bleibt auf diesem Gerät und kann freiwillig per Mail geteilt werden.',
    naechsterSchritt: 'Motivreihe unten wählen; produziert wird erst nach Auswertung und Freigabe.',
  },
  {
    id: 'raumnetz-freiburg',
    titel: 'Raumnetz Freiburg',
    status: 'Partner gesucht',
    text: 'Räume in Freiburg, die zeitweise leer stehen, für Körperarbeit, Treffen und kleine Formate sichtbar machen und fair teilen.',
    naechsterSchritt: 'Raumangebote und -gesuche per Mail sammeln; keine Buchung und keine Miete über diese Seite.',
  },
  {
    id: 'sauna-test-partner',
    titel: 'Sauna-Test mit Partner',
    status: 'Partner gesucht',
    text: 'Ein Testabend mit bestehender Sauna statt eigenem Wagen: Nachfrage und Ablauf prüfen, bevor gebaut wird.',
    naechsterSchritt: 'Partner und Rahmen klären; hier nur Interesse, keine Anmeldung mit Zahlung.',
  },
]

const MOTIVE = ['Lotus', 'Buddha und Symbole', 'Tiere', 'Natur', 'Balance und Gemeinschaft', 'Pure']

function utmAusUrl(): Record<string, string> {
  const p = new URLSearchParams(window.location.search)
  const out: Record<string, string> = {}
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const v = p.get(k)
    if (v) out[k] = v.slice(0, 80)
  }
  return out
}

export function KombinationenTest() {
  const [utm, setUtm] = useState<Record<string, string>>({})
  const [motiv, setMotiv] = useState('')
  const [gewaehlt, setGewaehlt] = useState('shop-kapitelvideos')

  useEffect(() => {
    const aktuell = utmAusUrl()
    if (Object.keys(aktuell).length > 0) {
      localStorage.setItem('btmm-kombi-utm', JSON.stringify(aktuell))
      setUtm(aktuell)
    } else {
      try {
        setUtm(JSON.parse(localStorage.getItem('btmm-kombi-utm') || '{}'))
      } catch {
        setUtm({})
      }
    }
    setMotiv(localStorage.getItem('btmm-motivtest') || '')
  }, [])

  const mailHref = useMemo(() => {
    const idee = IDEEN.find((i) => i.id === gewaehlt)
    const zeilen = [
      'Hallo BtMM-Team,',
      '',
      `Mich interessiert als Teststand: ${idee ? idee.titel : gewaehlt}`,
      motiv ? `Motivtest-Auswahl: ${motiv}` : '',
      Object.keys(utm).length
        ? `Herkunft (UTM, freiwillig mitgesendet): ${Object.entries(utm).map(([k, v]) => `${k}=${v}`).join(', ')}`
        : '',
      '',
      'Bitte meldet euch, wenn es dazu einen nächsten Schritt gibt. Keine Bestellung, keine Buchung.',
    ].filter(Boolean)
    return `mailto:office@b-t-m-m.com?subject=${encodeURIComponent(`Interesse Teststand: ${idee ? idee.titel : gewaehlt}`)}&body=${encodeURIComponent(zeilen.join('\n'))}`
  }, [gewaehlt, motiv, utm])

  return (
    <>
      <section className="ed-band ed-phead">
        <div className="ed-wrap">
          <div>
            <span className="ed-label">Kombinationen · Teststand</span>
            <h1>
              Wirtschaften auf <em>Augenhöhe</em>
            </h1>
            <p className="ed-lead">Start in Freiburg, Ziel weltweit.</p>
            <p className="ed-lead">
              Hier verbinden wir die BtMM-Standbeine zum Ausprobieren: Shop und Kapitelvideos,
              Silberhorn, True Cost Scanner, Kasse, Guardian, SoulTrack, Bocadillos, Back to
              Balance, Räume und Sauna.
            </p>
            <p className="ed-hint">
              Ehrlich gesagt: Das ist ein Teststand. Nichts wird hier verkauft, gebucht,
              abonniert oder gespendet. Wir messen nur Interesse, und auch das nur, wenn du es
              selbst per Mail teilst.
            </p>
            {Object.keys(utm).length > 0 ? (
              <p className="ed-note">
                Du kamst über einen Messlink hierher ({Object.entries(utm).map(([k, v]) => `${k}=${v}`).join(', ')}).
                Diese Angabe bleibt in deinem Browser, bis du sie freiwillig in der Interessen-Mail mitsendest.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap">
          <div className="ed-head">
            <div>
              <span className="ed-label">Alle Kombinationen</span>
              <h2>Dreizehn Verbindungen, ein System</h2>
            </div>
            <p className="ed-lead">
              Status heißt: Testbar geht schon, Entwurf ist zum Ansehen da, Partner gesucht und
              Geplant brauchen erst Klärung. Kein Status ist ein Verkaufsversprechen.
            </p>
          </div>
          <div className="ed-cols">
            {IDEEN.map((idee) => (
              <div key={idee.id} id={idee.id}>
                <span className="ed-label">{idee.status}</span>
                <h3>{idee.titel}</h3>
                <p>{idee.text}</p>
                <p>
                  <strong>Nächster Schritt:</strong> {idee.naechsterSchritt}
                </p>
                {idee.link ? (
                  <p>
                    <a href={idee.link}>{idee.linkText || 'Ansehen'}</a>
                  </p>
                ) : null}
                <p>
                  <button
                    type="button"
                    className="ed-btn"
                    onClick={() => setGewaehlt(idee.id)}
                    aria-pressed={gewaehlt === idee.id}
                  >
                    {gewaehlt === idee.id ? 'Für Interessen-Mail gewählt' : 'Interesse wählen'}
                  </button>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ed-band" id="motivtest-wahl">
        <div className="ed-wrap">
          <div className="ed-head">
            <div>
              <span className="ed-label">Motivtest</span>
              <h2>Welche Reihe spricht dich an?</h2>
            </div>
            <p className="ed-lead">
              Nur eine Auswahl, nur auf diesem Gerät. Gedruckt wird nichts auf Vorrat.
            </p>
          </div>
          <div className="ed-ctas">
            {MOTIVE.map((m) => (
              <button
                key={m}
                type="button"
                className={motiv === m ? 'ed-btn ed-btn-solid' : 'ed-btn'}
                aria-pressed={motiv === m}
                onClick={() => {
                  setMotiv(m)
                  localStorage.setItem('btmm-motivtest', m)
                  setGewaehlt('motivtest')
                }}
              >
                {m}
              </button>
            ))}
          </div>
          {motiv ? <p className="ed-note">Deine Auswahl: {motiv}. Sie steht in der Interessen-Mail unten, wenn du sie abschickst.</p> : null}
        </div>
      </section>

      <section className="ed-band" id="guardian-siegel-entwurf">
        <div className="ed-wrap">
          <div className="ed-head">
            <div>
              <span className="ed-label">Guardian-Siegel · Entwurf</span>
              <h2>Vertrauen mit Nachweis</h2>
            </div>
            <p className="ed-lead">
              Das Siegel darf nur tragen, wer die Kriterien sichtbar erfüllt. Entwurf, noch
              keine Vergabe.
            </p>
          </div>
          <div className="ed-cols">
            <div>
              <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Guardian-Siegel Entwurf: Kreis mit Schild und Haken">
                <circle cx="90" cy="90" r="84" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="90" cy="90" r="70" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M90 38 L122 50 V86 C122 112 108 128 90 138 C72 128 58 112 58 86 V50 Z" fill="none" stroke="currentColor" strokeWidth="3" />
                <path d="M74 88 L86 100 L108 72" fill="none" stroke="currentColor" strokeWidth="4" />
                <text x="90" y="162" textAnchor="middle" fontSize="13" letterSpacing="2">GUARDIAN · ENTWURF</text>
              </svg>
            </div>
            <div>
              <h3>Kriterien</h3>
              <p>Tests und Lint grün, Secret-Scan ohne Funde, Abhängigkeiten aktuell, keine verbotenen Werbeaussagen, Live-Check erreichbar.</p>
              <p>Jede Vergabe mit Datum, Prüfstand und Link zum Nachweis. Fällt ein Kriterium weg, fällt das Siegel weg.</p>
            </div>
            <div>
              <h3>True-Cost-Etikett · Muster</h3>
              <p>
                <strong>Produkt (Muster)</strong>
                <br />
                Preis: – € · Wahre Kosten: – €
                <br />
                Warum: Herkunft, Verpackung, Transport (Quelle und Datum angeben)
                <br />
                Unverpackt-Alternative: Partnerladen in Freiburg (sobald bestätigt)
              </p>
              <p>Keine Zahl ohne Quelle. Musterwerte werden nicht als echte Kosten ausgegeben.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="pos-paket">
        <div className="ed-wrap">
          <div className="ed-head">
            <div>
              <span className="ed-label">POS + Buchungsassistent</span>
              <h2>Paket-Checkliste</h2>
            </div>
            <p className="ed-lead">Für kleine Betriebe gedacht, im Teststand nur als Ablauf.</p>
          </div>
          <div className="ed-cols">
            <div><h3>1. Verkaufen</h3><p>Artikel, Preis und Beleg in der Kasse, Android und Web zuerst.</p></div>
            <div><h3>2. Belegen</h3><p>Belegnummer und Tagesabschluss ohne doppelte Eingabe übernehmen.</p></div>
            <div><h3>3. Buchen</h3><p>Buchungsassistent schlägt Konten vor, ein Mensch prüft und gibt frei.</p></div>
            <div><h3>Vor Echtbetrieb</h3><p>TSE, GoBD und Steuerfragen klären. Bis dahin kein Kassenbetrieb und kein Paketverkauf.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band" id="interesse">
        <div className="ed-wrap">
          <div>
            <span className="ed-label">Interesse</span>
            <h2>Unverbindlich Bescheid sagen</h2>
            <p className="ed-lead">
              Die Mail enthält nur die gewählte Kombination, deine Motivwahl und – falls vorhanden –
              die UTM-Herkunft. Du siehst alles vor dem Absenden und kannst es ändern oder lassen.
            </p>
            <div className="ed-ctas" style={{ marginTop: 24 }}>
              <a className="ed-btn ed-btn-solid" href={mailHref}>
                Interessen-Mail vorbereiten
              </a>
              <a className="ed-btn" href="/de/shop/warteliste?utm_source=kombinationen&utm_medium=teststand&utm_campaign=shop-interesse">
                Shop-Warteliste
              </a>
            </div>
            <p className="ed-hint">Keine Bestellung, keine Buchung, kein Abo, keine Spende.</p>
          </div>
        </div>
      </section>
    </>
  )
}
