import type { Metadata } from 'next'
import Link from 'next/link'
import { InteressentenCta } from '@/components/editorial/InteressentenCta'

type LinkItem = { label: string; href: string; solid?: boolean; download?: boolean }
type Software = {
  name: string
  slug: string
  claim: string
  lead: string
  status: string
  punkte: [string, string][]
  links: LinkItem[]
  bilder?: { src: string; alt: string; caption: string }[]
}

const APK = '/app#apk-downloads'

export const SOFTWARE: Record<string, Software> = {
  allkreis: {
    name: 'Allkreis', slug: 'allkreis', claim: 'Gemeinschaft, Bildung und Entscheidungen',
    lead: 'Allkreis ist der gemeinsame digitale Raum von BtMM für Gemeinschaft, Aufgaben, Termine, Wissen, Bildung, Zeiterfassung und Entscheidungen. Getestet wird mit echten Mitgliedern.',
    status: 'Live im Browser. Der Einladungscode bleibt: Neue Konten brauchen immer einen Einladungscode. Login über den Login-Button auf der Startseite oder direkt hier.',
    punkte: [
      ['Gemeinschaft', 'Zellen, Aufgaben, Termine, Nachrichten und Entscheidungen an einem Ort, in elf Sprachen.'],
      ['Bildung und Zeit', 'Lernplattform, Aufbaustunden und Side Counter für freiwillige Stunden: Anerkennung und Sichtbarkeit, keine Coins und kein Zahlungsanspruch.'],
      ['Nur Mitglieder', 'Allkreis wird nur von Mitgliedern getestet, lieber mit echten Menschen statt mit Testkonten.'],
    ],
    links: [
      { label: 'Login in Allkreis', href: 'https://app.b-t-m-m.com/', solid: true },
      { label: 'Einladungscode anfragen', href: 'mailto:office@b-t-m-m.com?subject=Einladungscode%20f%C3%BCr%20Allkreis' },
      { label: 'Android-Testversion', href: APK },
    ],
  },
  mittelspur: {
    name: 'Mittelspur', slug: 'mittelspur', claim: 'Tagebuch für Stimmung, Körper und Phasen',
    lead: 'Mittelspur ist ein persönliches Tagebuch für Stimmung, Schlaf, Ziele, körperliches Befinden, Gefühle und soziale Aktivitäten – mit eigener Symbolbibliothek, Buchstaben und Zahlen.',
    status: 'Testprodukt. Keine Diagnose, keine Therapie, keine Heilversprechen und keine Notfallfunktion. Die ganze Symbolbibliothek steht beim Erstellen und Ändern jeder Aktivität zur Auswahl, dazu das Beispiel SamJo.',
    punkte: [
      ['285 Symbole', 'Eigene weiße Linien auf Lila in 21 Kategorien, von Gefühlen und Phasen bis zu Buchstaben und Zahlen.'],
      ['Deine Struktur', 'Aktivitäten, Gruppen und Skalen frei anpassen; Skalenstufen öffnen sich per Klick auf den Skalennamen.'],
      ['Datenschutz', 'Gesundheitsdaten gehören dir. Sie werden nicht an Back to Balance oder andere Standbeine weitergegeben.'],
    ],
    links: [
      { label: 'Mittelspur öffnen', href: 'https://btmm-soultrack.fly.dev/', solid: true },
      { label: 'Android-Testversion', href: APK },
    ],
  },
  taktwelle: {
    name: 'Taktwelle', slug: 'taktwelle', claim: 'Rhythmus, Takt und Bewegung',
    lead: 'Taktwelle verbindet Rhythmus, Takt und Bewegung in einer ruhigen, klaren Oberfläche für Web und Android.',
    status: 'Web-Version live, Gerätetest läuft. Anmeldung mit Google oder E-Mail, Registrierung in Taktwelle selbst.',
    punkte: [
      ['Eigene Anmeldung', 'Gleiche Login-Maske und gleiche Prozedur wie überall, aber kein Einheitslogin: Registrierung je App einzeln.'],
      ['Android und Web', 'Zuerst Android und Browser, kein iOS.'],
      ['Ehrlicher Stand', 'Testversion, noch nichts zu kaufen und keine Einnahmen.'],
    ],
    links: [
      { label: 'Taktwelle öffnen', href: 'https://btmm-pulsewave.fly.dev/', solid: true },
      { label: 'Android-Testversion', href: APK },
    ],
  },
  wahrerPreis: {
    name: 'Wahrer Preis', slug: 'wahrer-preis', claim: 'was ein Produkt wirklich kostet',
    lead: 'Wahrer Preis macht sichtbar, was ein Produkt wirklich kostet: Einkauf, Arbeit, Transport, Verpackung und Folgen – ehrlich eingerechnet statt nur den Regalpreis zu zeigen.',
    status: 'Teststand. Preis-Erklär-QR und Glas-Rückgabe-QR sind als Simulation geprüft.',
    punkte: [
      ['Ehrlich rechnen', 'Alle Kosten und Arbeitszeit einrechnen, Qualität vor Menge: Wer billig kauft, kauft zweimal.'],
      ['Intern Selbstkosten', 'Innerhalb von BtMM zum Einkaufs- und Selbstkostenpreis, außen leicht unter Markt, nie unter Kosten.'],
      ['Keine Werbung', 'Keine Werbung für ganz BtMM, stattdessen ein interner Katalog nach Werte-Ranking und Interessen.'],
    ],
    links: [{ label: 'Android-Testversion', href: APK, solid: true }],
  },
  energiemanager: {
    name: 'Energiemanager', slug: 'energiemanager', claim: 'Strom verstehen, Kosten senken',
    lead: 'Energiemanager zeigt Photovoltaik-Prognose, Grundlast, Speicherstand und Preisniveau und empfiehlt günstige Zeitfenster für Laden, Waschen, Trocknen, Spülen und Heizen.',
    status: 'Android-App und Web-Version sind als Testversion verfügbar. Werte bleiben lokal auf dem Gerät, ein Konto ist nicht nötig; Geräte werden nur nach ausdrücklicher Bestätigung geschaltet.',
    punkte: [
      ['Nur empfehlen', 'Energiemanager steuert nichts selbst. Der Mensch entscheidet, wann Geräte laufen.'],
      ['Lokal zuerst', 'Werte bleiben auf dem eigenen Gerät, solange kein Konto und keine Synchronisierung gebraucht werden.'],
      ['Kosten sichtbar', 'Zeitfenster, Durchschnittspreis und Tageskurve machen Stromkosten nachvollziehbar.'],
    ],
    links: [{ label: 'Android-Testversion', href: APK, solid: true }],
  },
  zehnfingerTrainer: {
    name: 'Zehnfinger-Trainer', slug: 'zehnfinger-trainer', claim: 'ein PC-Programm, keine App',
    lead: 'Der Zehnfinger-Trainer ist ein PC-Programm, mit dem sich das Schreiben mit zehn Fingern in Ruhe üben lässt.',
    status: 'PC-Programm in Vorbereitung. Der geprüfte Download wird hier mit Version und Prüfsumme bereitgestellt.',
    punkte: [
      ['Am PC lernen', 'Große Tastatur, ruhiges Üben, Denken nicht verlernen: erst selbst versuchen, dann Hilfe.'],
      ['Ohne Konto', 'Stufe 1 ohne Konto und ohne Cloud, Fortschritt bleibt auf dem eigenen Rechner.'],
      ['Download hier', 'Sobald das Programm geprüft ist, steht der Download mit Version und Prüfsumme auf dieser Seite.'],
    ],
    links: [{ label: 'Alle Software-Standbeine', href: '/software', solid: true }],
  },
  pos: {
    name: 'POS', slug: 'pos', claim: 'Kasse für die Standbeine',
    lead: 'POS ist die interne Kasse für die Standbeine – mit Routenplanung, fairer Verteilung von Schadstellen und einer Preisuntergrenze, die alle Kosten deckt.',
    status: 'Nur intern. Kein öffentlicher Download und keine öffentliche Registrierung, bis Rollen und Zugriffsrechte geschlossen sind.',
    punkte: [
      ['Fair verteilen', 'Schadstellen werden geprüft, mit Rabatt abgegeben und fair verteilt statt weggeworfen.'],
      ['Preisuntergrenze', 'Kein Verkauf unter Kosten, Arbeitszeit ehrlich eingerechnet.'],
      ['Sicherheit zuerst', 'Erst Rollen und Zugriffsrechte schließen, dann öffnen. Kassendaten sind keine Testdaten.'],
    ],
    links: [{ label: 'Alle Software-Standbeine', href: '/software', solid: true }],
  },
  kronenhorn: {
    name: 'Kronenhorn', slug: 'kronenhorn', claim: 'Strategie mit Karte, Burg und Reitern',
    lead: 'Kronenhorn ist das Strategiespiel von BtMM: Jede Runde entsteht eine eigene Karte mit Burg, Türmen, Reitern und Angriffswellen.',
    status: 'Testversion im Browser spielbar, geschlossener Test vorbereitet. Noch nichts veröffentlicht, keine Einnahmen und keine Werbung im Spiel.',
    punkte: [
      ['Karte pro Run', 'Gabelungen, Kreuzung, Serpentinen und Bauplätze werden je Runde neu gewürfelt; Tageskarte über das Datum.'],
      ['Bauen und verteidigen', 'Gebäude in der Bauleiste wählen, Bauplatz antippen, Reiter reitet hin und baut. Wellen kommen in Takten, das Horn ruft die nächste für Bonusgold.'],
      ['Design-Ausnahme', 'Kronenhorn behält sein eigenes Spieldesign statt Papier-und-Tinte. Android und Browser, kein iOS.'],
    ],
    links: [
      { label: 'Kronenhorn spielen (Test)', href: 'https://btmm-kronenhorn.fly.dev/', solid: true },
      { label: 'Android-Testversion', href: APK },
    ],
    bilder: [
      { src: 'https://btmm-kronenhorn.fly.dev/assets/hauptmenue-lager-quer.jpg', alt: 'Kronenhorn Ingame-Bild: Lager im Hauptmenü', caption: 'Ingame: Lager im Hauptmenü' },
      { src: 'https://btmm-kronenhorn.fly.dev/design/startbild-schlacht-quer.jpg', alt: 'Kronenhorn Ingame-Bild: Schlacht am Startbild', caption: 'Ingame: Startbild Schlacht' },
      { src: 'https://btmm-kronenhorn.fly.dev/assets/spielgrafik/burg-v3.webp', alt: 'Kronenhorn Ingame-Grafik: Burg', caption: 'Ingame-Grafik: Burg' },
      { src: 'https://btmm-kronenhorn.fly.dev/assets/spielgrafik/turm-v3b.webp', alt: 'Kronenhorn Ingame-Grafik: Turm', caption: 'Ingame-Grafik: Turm' },
      { src: 'https://btmm-kronenhorn.fly.dev/assets/spielgrafik/reiter-v3.webp', alt: 'Kronenhorn Ingame-Grafik: Reiter', caption: 'Ingame-Grafik: Reiter' },
      { src: 'https://btmm-kronenhorn.fly.dev/assets/spielgrafik/kaserne-v3.webp', alt: 'Kronenhorn Ingame-Grafik: Kaserne', caption: 'Ingame-Grafik: Kaserne' },
      { src: 'https://btmm-kronenhorn.fly.dev/assets/spielgrafik/feuer-v3.webp', alt: 'Kronenhorn Ingame-Grafik: Feuerturm', caption: 'Ingame-Grafik: Feuerturm' },
      { src: 'https://btmm-kronenhorn.fly.dev/assets/spielgrafik/wolf-v3.webp', alt: 'Kronenhorn Ingame-Grafik: Wolf', caption: 'Ingame-Grafik: Wolf' },
    ],
  },
}

export function softwareMetadata(key: string, locale: string): Metadata {
  const s = SOFTWARE[key]
  const url = `https://b-t-m-m.com/${locale}/${s.slug}`
  const titel = `${s.name} – ${s.claim}`
  return {
    title: { absolute: `${titel} | BtMM – Back to Meaning Maximization` },
    description: `${s.lead} ${s.status} Wirtschaften auf Augenhöhe, Start in Freiburg, Ziel weltweit. BtMM ist noch nicht gegründet.`,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'BtMM – Back to Meaning Maximization', title: titel, description: s.lead, url },
  }
}

export function SoftwareSeite({ softwareKey, locale }: { softwareKey: string; locale: string }) {
  const s = SOFTWARE[softwareKey]
  const l = (pfad: string) => (pfad.startsWith('/') ? `/${locale}${pfad}` : pfad)
  const andere = Object.values(SOFTWARE).filter((x) => x.slug !== s.slug)
  return (
    <>
      <section className="ed-band ed-phead">
        <div className="ed-wrap">
          <div>
            <span className="ed-label">Software-Standbein · {s.name}</span>
            <h1>{s.name} – <em>{s.claim}</em></h1>
            <p className="ed-lead"><strong>Wirtschaften auf Augenhöhe.</strong> Start in Freiburg, Ziel weltweit. {s.lead}</p>
            <div className="ed-ctas" style={{ marginTop: 32 }}>
              {s.links.map((link) => (
                <a key={link.label} className={`ed-btn ${link.solid ? 'ed-btn-solid' : 'ed-btn-line'}`} href={l(link.href)}>
                  {link.label}
                </a>
              ))}
            </div>
            <p className="ed-hint">{s.status} BtMM ist noch nicht gegründet, es gibt hier nichts zu kaufen und keine Einnahmen.</p>
            {locale !== 'de' ? <p className="ed-hint">This page is currently in German.</p> : null}
          </div>
          <div style={{ background: '#2b1630', borderRadius: 16, padding: 28, textAlign: 'center' }}>
            <div style={{ color: '#ffffff', fontSize: 15, letterSpacing: 2 }}>BtMM</div>
            <div style={{ color: '#ffffff', fontSize: 38, fontWeight: 700 }}>{s.name}</div>
            <div style={{ color: '#ffffff', opacity: 0.85 }}>Wirtschaften auf Augenhöhe</div>
            <div style={{ color: '#ffffff', opacity: 0.7, fontSize: 14 }}>Start in Freiburg, Ziel weltweit</div>
          </div>
        </div>
      </section>

      {s.bilder ? (
        <section className="ed-band" aria-label={`${s.name} Ingame-Bilder`}>
          <div className="ed-wrap">
            <span className="ed-label">Ingame-Bilder</span>
            <h2>{s.name} im Spiel</h2>
            <div className="ed-cols">
              {s.bilder.map((bild) => (
                <figure key={bild.src} style={{ margin: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={bild.src} alt={bild.alt} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 12, background: '#2b1630' }} />
                  <figcaption className="ed-hint">{bild.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="ed-hint">Bilder im Hauptmenü und Startbild sowie Spielgrafiken: KI-Bilder, Created with Grok.</p>
          </div>
        </section>
      ) : null}

      <section className="ed-band">
        <div className="ed-wrap">
          <span className="ed-label">{s.name}</span>
          <h2>Was {s.name} kann</h2>
          <div className="ed-cols">
            {s.punkte.map(([titel, text]) => (
              <div key={titel}><h3>{titel}</h3><p>{text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <InteressentenCta wege={s.slug === 'allkreis' ? ['allkreis', 'tester', 'mitglied'] : ['tester', 'allkreis', 'mitglied', 'spaceRide']} />

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <span className="ed-label">Software-Standbeine</span>
          <h2>Weitere Programme von BtMM</h2>
          <div className="ed-cols">
            {andere.map((x) => (
              <div key={x.slug}>
                <h3><Link href={l(`/${x.slug}`)}>{x.name}</Link></h3>
                <p>{x.claim}</p>
              </div>
            ))}
            <div>
              <h3><Link href={l('/space-ride')}>Space Ride</Link></h3>
              <p>Computer und Android per Sprache bedienen – mit klaren Leitplanken</p>
            </div>
            <div>
              <h3><Link href={l('/software')}>Alle Software-Standbeine</Link></h3>
              <p>Übersicht mit Entwicklungsstand und Zugang</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function SoftwareUebersicht({ locale }: { locale: string }) {
  const l = (pfad: string) => `/${locale}${pfad}`
  return (
    <>
      <section className="ed-band ed-phead">
        <div className="ed-wrap">
          <div>
            <span className="ed-label">Software-Standbeine</span>
            <h1>Software – <em>klar, ehrlich, ohne Werbung</em></h1>
            <p className="ed-lead"><strong>Wirtschaften auf Augenhöhe.</strong> Start in Freiburg, Ziel weltweit. Jedes Programm hat eine eigene Seite mit verständlicher Beschreibung, ehrlichem Entwicklungsstand und Zugang zur Testversion. Für BtMM gibt es keine Werbung und keine bezahlte Platzierung.</p>
            <p className="ed-hint">Testversionen, BtMM ist noch nicht gegründet, es gibt hier nichts zu kaufen und keine Einnahmen.</p>
            {locale !== 'de' ? <p className="ed-hint">This page is currently in German.</p> : null}
          </div>
          <div style={{ background: '#2b1630', borderRadius: 16, padding: 28, textAlign: 'center' }}>
            <div style={{ color: '#ffffff', fontSize: 15, letterSpacing: 2 }}>BtMM</div>
            <div style={{ color: '#ffffff', fontSize: 38, fontWeight: 700 }}>Software</div>
            <div style={{ color: '#ffffff', opacity: 0.85 }}>Wirtschaften auf Augenhöhe</div>
          </div>
        </div>
      </section>
      <section className="ed-band">
        <div className="ed-wrap">
          <div className="ed-cols">
            {Object.values(SOFTWARE).map((s) => (
              <div key={s.slug}>
                <span className="ed-label">{s.name}</span>
                <h3><Link href={l(`/${s.slug}`)}>{s.name} – {s.claim}</Link></h3>
                <p>{s.lead}</p>
                <p className="ed-hint">{s.status}</p>
              </div>
            ))}
            <div>
              <span className="ed-label">Space Ride</span>
              <h3><Link href={l('/space-ride')}>Space Ride – Computer per Sprache bedienen</Link></h3>
              <p>Stay in the saddle. Dive the Ride. Sprachsteuerung mit Leitplanken, eigener KI und eigenen Kosten.</p>
              <p className="ed-hint"><Link href={l('/space-ride/leitplanken')}>Space Ride Leitplanken</Link></p>
            </div>
          </div>
        </div>
      </section>
      <InteressentenCta />
    </>
  )
}
