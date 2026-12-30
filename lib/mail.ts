// Alle öffentlichen Mailadressen stehen in data/mailadressen.json.
// kontakt: allgemein und Impressum, info: Interesse und Mitmachen, support: Hilfe zu den Apps.
// Feste Texte in messages/ und content/editorial-html/ prüft test/mailadressen.test.mjs gegen diese Liste.
import adressen from '@/data/mailadressen.json'

export const MAIL = adressen
