// Verbindung zwischen Knöpfen an Bildern und der einen Großansicht im Layout.
export type GrossesBild = { src: string; alt: string; grund?: string }

export const BILD_EREIGNIS = 'btmm:bild'

export function bildOeffnen(bild: GrossesBild) {
  window.dispatchEvent(new CustomEvent<GrossesBild>(BILD_EREIGNIS, { detail: bild }))
}
