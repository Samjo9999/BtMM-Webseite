// Produktseiten mit eigener Adresse. Die Startseite dieser Adresse zeigt die Produktseite,
// alle anderen Pfade gehen zur Hauptseite.
export const PRODUKT_HOSTS: Record<string, string> = {
  'mittelpfad.b-t-m-m.com': '/mittelpfad',
  // Alte Adresse, steht auf gedruckten Flyern und in Videos: nie entfernen.
  'mittelspur.b-t-m-m.com': '/mittelpfad',
  'spaceride.b-t-m-m.com': '/space-ride',
}

// Produktions-Hosts. Alles andere (vorschau.b-t-m-m.com, *.vercel.app, localhost) wird nicht indexiert.
export const PROD_HOSTS = ['b-t-m-m.com', 'www.b-t-m-m.com', ...Object.keys(PRODUKT_HOSTS)]

function hostname(host: string | null | undefined): string {
  return (host ?? '').split(':')[0].toLowerCase()
}

export function istProdHost(host: string | null | undefined): boolean {
  return PROD_HOSTS.includes(hostname(host))
}

/** Pfad der Produktseite ohne Sprache, z. B. "/mittelpfad", sonst null. */
export function produktPfad(host: string | null | undefined): string | null {
  return PRODUKT_HOSTS[hostname(host)] ?? null
}
