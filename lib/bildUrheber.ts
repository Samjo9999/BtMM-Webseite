// Fotograf je Bild für die Großansicht. Quelle: data/bildnachweise.json. Nur auf dem Server laden, die Datei ist groß.
import nachweise from '@/data/bildnachweise.json'

export type Urheber = { fotograf: string; plattform: string; quelle: string; lizenzName?: string; lizenzUrl?: string }

const adresse = (datei: string) => datei.replace(/^public/, '')

export const BILD_URHEBER: Record<string, Urheber> = Object.fromEntries([
  ...nachweise.fotos
    .filter((f) => f.dateien.some((d) => d.startsWith('public/images/')))
    .flatMap((f) => f.dateien.map((d) => [adresse(d), { fotograf: f.fotograf, plattform: 'Unsplash', quelle: f.quelle }])),
  ...nachweise.eigene.flatMap((e) =>
    'fotograf' in e && e.fotograf
      ? [[adresse(e.datei), { fotograf: e.fotograf, plattform: e.plattform, quelle: e.quelle, lizenzName: e.lizenzName, lizenzUrl: e.lizenzUrl }]]
      : [],
  ),
])
