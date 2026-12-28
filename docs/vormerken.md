# Vormerken und Shop-Warteliste

Stand 14.12.2026. Bis zur Eintragung der Genossenschaft fuehrt "Geld geben" auf /vormerken,
bis zum Foerderbescheid fuehrt "Zum Shop" auf /shop/warteliste. Keine Zahlung, kein Zahlungslink.

## Schalter und Env-Namen (keine Werte im Repo)

| Name | Zweck |
|---|---|
| `VORMERKEN_AKTIV` | `true` schaltet das Absenden des Formulars frei. Standard aus: Formular zeigt nur den Hinweis, es werden keine Daten erhoben. |
| `VORMERKEN_EDGE_URL` | Optional andere URL der Edge Function `vormerken`. |
| `VORMERKEN_MAIL_AKTIV` | `true` schaltet den Mailversand frei. Standard aus. |
| `SMTP_HOST` | SMTP-Server des Versanddienstes (Anbieter noch offen). |
| `SMTP_PORT` | Port des SMTP-Servers, z. B. `465` (TLS). |
| `SMTP_USER` | SMTP-Benutzer, vorgesehen `office@b-t-m-m.com`. |
| `SMTP_PASS` | SMTP-Passwort, nur als Secret setzen. |
| `SMTP_FROM` | Vorgeschlagen `BtMM <office@b-t-m-m.com>`. |

Ohne `VORMERKEN_MAIL_AKTIV=true` oder ohne vollstaendige `SMTP_*` wird nichts versendet, und Nutzer sehen keinen Fehler.
Der Versand selbst gehoert zur Edge Function im BtMM-App-Repo (Secrets dort), nicht in die Webseite.

## Freischalten

`VORMERKEN_AKTIV` erst einschalten, wenn der Mailversand laeuft (Bestaetigungsmail, Double-Opt-in)
und die Edge Function `vormerken` samt Tabelle im BtMM-App-Repo bereitsteht.
Ohne Bestaetigungsmail koennte niemand bestaetigen, und die Loeschfrist fuer unbestaetigte Eintraege
("7 Tage nach Versand der Bestaetigungsmail") haette keinen Startpunkt.

Der DSE-Unterpunkt "Vormerken und Shop-Warteliste" im Impressum haengt an `VORMERKEN_AKTIV`,
nicht an `INTERESSENLISTE_AKTIV`.

## Tracking bei Transaktionsmails

In Brevo muessen Oeffnungs- und Klick-Tracking fuer Transaktionsmails aus sein, bevor `VORMERKEN_MAIL_AKTIV`
eingeschaltet wird. Der DSE-Unterpunkt "Vormerken und Shop-Warteliste" nennt Brevo als Auftragsverarbeiterin;
der Code selbst bleibt anbieterneutral (`SMTP_*`).
