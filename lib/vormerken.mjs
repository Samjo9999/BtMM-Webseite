// Vormerken und Shop-Warteliste (unverbindlich, keine Zahlung). Reine Hilfsfunktionen ohne Seiteneffekte.
// Personenbezogene Daten gehen direkt vom Browser an die geplante Supabase-Edge-Function "vormerken"
// (BtMM-App-Repo, noch nicht gebaut). Keine Vercel-API-Route fuer diese Daten.

export const VORMERKEN_TEXT_VERSION = '2026-12-14-v1'

// Art der Vormerkung laut Datenschutz-Bot.
export const ARTEN = ['geld', 'shop_artikel', 'shop_warteliste']

export const EDGE_URL_STANDARD = 'https://xcngmshjuqoucdlgikao.supabase.co/functions/v1/vormerken'
export const EDGE_REGION = 'eu-central-1'

/**
 * Schalter. Ohne VORMERKEN_AKTIV=true zeigt das Formular nur den Hinweistext und sendet nichts,
 * weil es die Edge Function und die Tabelle noch nicht gibt (kein Prod-Deploy ohne Freigabe).
 */
export function vormerkenAktiv(env = process.env) {
  return env.VORMERKEN_AKTIV === 'true'
}

export function vormerkenEdgeUrl(env = process.env) {
  const u = (env.VORMERKEN_EDGE_URL || '').trim()
  return u.startsWith('https://') ? u : EDGE_URL_STANDARD
}

/** Payload an die Edge Function. Nur diese Felder, keine weiteren Eingaben. */
export function baueVormerkNutzlast({ email, vorname, art, angabe, benachrichtigung, mindestalter16, sprache, website, startedAt }) {
  const a = ARTEN.includes(art) ? art : null
  const text = (angabe || '').trim()
  return {
    action: 'vormerken',
    email: (email || '').trim(),
    vorname: (vorname || '').trim() || null,
    art: a,
    // unverbindliche Angabe: Artikel bei shop_artikel, sonst leer
    angabe: a === 'shop_artikel' && text ? text.slice(0, 120) : null,
    benachrichtigung: benachrichtigung === true,
    mindestalter16: mindestalter16 === true,
    consentTextVersion: VORMERKEN_TEXT_VERSION,
    sprache,
    website: website || '',
    startedAt,
  }
}

export function vormerkFehlerSchluessel(status, fehler) {
  if (status === 429) return 'fehler_limit'
  if (status === 503) return 'fehler_aus'
  if (status === 409 || fehler === 'seite_neu_laden') return 'fehler_neu_laden'
  if (fehler === 'email') return 'fehler_email'
  if (fehler === 'mindestalter16') return 'fehler_alter'
  if (fehler === 'benachrichtigung') return 'fehler_benachrichtigung'
  return 'fehler_allgemein'
}

// Mailversand (Bestaetigungsmail, Double-Opt-in) laeuft spaeter ueber Migadu-SMTP.
// Env-Namen (Samjo 14.12.2026, 12:30): SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM,
// Schalter VORMERKEN_MAIL_AKTIV. Hier stehen nur die Namen, keine Werte.
export const MAIL_ENV_NAMEN = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM']

/**
 * true nur, wenn der Schalter auf 'true' steht und alle SMTP_*-Werte gesetzt sind.
 * Sonst false: kein Versand, kein Fehler fuer Nutzer. Eintraege bleiben dann unbestaetigt
 * (confirmed_at NULL), bis der Versand freigeschaltet ist.
 * Hinweis: Der Versand selbst gehoert zur Edge Function im BtMM-App-Repo (Secrets dort),
 * die Webseite versendet keine Mails und speichert keine Vormerkungen selbst.
 */
export function vormerkenMailAktiv(env = process.env) {
  if (env.VORMERKEN_MAIL_AKTIV !== 'true') return false
  return MAIL_ENV_NAMEN.every((k) => String(env[k] || '').trim() !== '')
}
