import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { MittelpfadKopf, MittelpfadKrise, mittelpfadMetadata } from '@/components/software/MittelpfadKopf'
import { SOFTWARE } from '@/components/software/SoftwareSeite'
import '../../space-ride/space-ride.css'
import '../mittelpfad.css'

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  return mittelpfadMetadata('/mittelpfad/philosophie', params.locale, 'Der Weg ist nicht gerade', 'Die Gedanken hinter Logo und Bild von Mittelpfad: Das Leben schwingt, und trotzdem gibt es eine Richtung.')
}

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  return (
    <>
      <MittelpfadKopf
        aktiv="/mittelpfad/philosophie"
        locale={locale}
        titel="Der Weg ist nicht gerade"
        text="Die Gedanken hinter unserem Logo und unserem Bild."
      />

      <section className="ed-band">
        <div className="ed-wrap ms-gedanke">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="ms-logo"><img src="/images/mittelpfad-pfeil.webp" width={253} height={598} alt="Logo von Mittelpfad: eine geschwungene Linie mit Pfeil nach oben" /></div>
          <div className="ed-prose">
            <h2>Das Logo</h2>
            <p>Das Leben ist ein Zickzack. Es geht hoch und runter, nach rechts und nach links. Unsere Linie macht das mit, und im Ganzen geht sie nach oben.</p>
            <p>Ausschläge gehören dazu. Sie sind kein Fehler auf dem Weg, sie sind der Weg. Was zählt, ist die Richtung.</p>
            <p>Wer genauer hinsieht, erkennt eine Helix, die Form, in der auch unser Erbgut gebaut ist. Sie kommt immer wieder an derselben Seite vorbei, aber jedes Mal ein Stück weiter.</p>
          </div>
        </div>
      </section>

      <section className="ed-band sr-dunkel">
        <div className="ed-wrap">
          <div>
            <h2>Das Bild</h2>
            <p>Unser Weg schlängelt sich durch den Wald und sucht sein Ziel. Du siehst nicht, wohin er nach der nächsten Biegung führt. Du siehst nur das Stück, das vor dir liegt.</p>
            <p style={{ marginTop: 16 }}>Für einen Schritt reicht das. Und wenn du zurückschaust, erkennst du, wie weit du schon gekommen bist.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mittelpfad-waldweg.webp" width={2200} height={1465} loading="lazy" alt="Ein Waldweg biegt zwischen hohen Bäumen ab, warmes Licht fällt durch die Stämme." />
        </div>
      </section>

      <section className="ed-band ed-tint">
        <div className="ed-wrap">
          <div className="sr-kopf">
            <h2>Der Name</h2>
            <p>Die Mittelpfad ist keine gerade Linie, die du treffen musst. Sie ist der Bereich, in den du immer wieder zurückfindest.</p>
          </div>
          <div className="ed-cols">
            <div><h3>Dein eigenes Normal</h3><p>Es gibt keinen Vergleich mit anderen. Mittelpfad zeigt, wie es dir gegenüber deinem eigenen Alltag geht.</p></div>
            <div><h3>Kein Urteil</h3><p>Ein schlechter Tag ist ein Eintrag, keine Note.</p></div>
            <div><h3>Deine Richtung</h3><p>Wohin es geht, bestimmst du. Die App zeigt dir nur, wo du gerade bist.</p></div>
          </div>
        </div>
      </section>

      <section className="ed-band">
        <div className="ed-wrap ms-schluss">
          <h2>Geh ein Stück mit</h2>
          <p>Ein kleiner Eintrag am Tag genügt für den Anfang.</p>
          <div className="ed-ctas">
            <a className="ed-btn ed-btn-solid" href={SOFTWARE.mittelpfad.links[0].href}>Mittelpfad öffnen</a>
            <a className="ed-btn ed-btn-line" href="mailto:office@b-t-m-m.com?subject=Mittelpfad">Rückmeldung geben</a>
          </div>
          <p className="ed-hint">Mittelpfad ist zurzeit ein kostenloses Testprodukt. Keine Diagnose, keine Therapie, keine Heilversprechen.</p>
        </div>
      </section>

      <MittelpfadKrise />
    </>
  )
}
