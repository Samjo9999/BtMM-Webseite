/** Einfache Interessentenliste ohne Druck: eine kurze Mail genügt. */
import { MAIL } from '@/lib/mail'
function mailto(betreff: string, text: string, an: string = MAIL.info) {
  return `mailto:${an}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`
}

const WEGE = {
  tester: {
    label: 'Tester werden',
    href: mailto('Ich bin interessiert: Tester werden', 'Hallo,\n\nich bin interessiert und möchte Tester werden. Bitte kommt auf mich zu, wenn es so weit ist.\n\nName:\nWas ich testen möchte:\n'),
  },
  mitglied: {
    label: 'Ich bin interessiert: Mitglied werden',
    href: mailto('Ich bin interessiert: BtMM-Mitglied werden', 'Hallo,\n\nich bin interessiert, BtMM-Mitglied zu werden. Bitte kommt auf mich zu, wenn es so weit ist.\n\nName:\nOrt:\n'),
  },
  allkreis: {
    label: 'Allkreis-Einladung anfragen',
    href: mailto('Ich bin interessiert: Allkreis-Einladung', 'Hallo,\n\nich bin interessiert und hätte gern eine Einladung zu Allkreis. Bitte kommt auf mich zu, wenn es so weit ist.\n\nName:\n', MAIL.support),
  },
  spaceRide: {
    label: 'Space Ride testen',
    href: mailto('Ich bin interessiert: Space Ride testen', 'Hallo,\n\nich bin interessiert und möchte Space Ride testen. Bitte kommt auf mich zu, wenn es so weit ist.\n\nName:\nGerät (Windows/Android):\n'),
  },
  backToBalance: {
    label: 'Back to Balance kontaktieren',
    href: mailto('Ich bin interessiert: Back to Balance', 'Hallo,\n\nich bin interessiert an Back to Balance und hätte gern Kontakt.\n\nName:\nAnliegen:\n'),
  },
} as const

export type InteressentenWeg = keyof typeof WEGE

export function InteressentenCta({
  wege = ['tester', 'mitglied', 'allkreis', 'spaceRide', 'backToBalance'],
  titel = 'Ich bin interessiert',
}: {
  wege?: InteressentenWeg[]
  titel?: string
}) {
  return (
    <section className="ed-band ed-tint" id="interessiert">
      <div className="ed-wrap">
        <span className="ed-label">Interessentenliste</span>
        <h2>{titel}</h2>
        <p className="ed-lead">
          Einfach kurz schreiben: „Ich bin interessiert.“ Mehr braucht es nicht.
          Wir kommen auf dich zu, wenn es so weit ist. Keine Verpflichtung,
          kein Verkauf und keine Beiträge vor Gründung und rechtlicher Klärung.
        </p>
        <div className="ed-ctas" style={{ marginTop: 28 }}>
          {wege.map((weg, i) => (
            <a key={weg} className={`ed-btn ${i === 0 ? 'ed-btn-solid' : 'ed-btn-line'}`} href={WEGE[weg].href}>
              {WEGE[weg].label}
            </a>
          ))}
        </div>
        <p className="ed-hint" style={{ marginTop: 20 }}>
          Oder direkt an <a href={`mailto:${MAIL.info}`}>{MAIL.info}</a>. Bitte keine
          Passwörter, Codes oder API-Keys senden.
        </p>
      </div>
    </section>
  )
}
