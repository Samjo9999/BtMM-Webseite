# Vormerken und Shop-Warteliste

Stand 14.12.2026. Bis zur Eintragung der Genossenschaft fuehrt "Geld geben" auf /vormerken,
bis zum Foerderbescheid fuehrt "Zum Shop" auf /shop/warteliste. Keine Zahlung, kein Zahlungslink.

## Schalter und Env-Namen (keine Werte im Repo)

| Name | Zweck |
|---|---|
| `VORMERKEN_AKTIV` | `true` schaltet das Absenden des Formulars frei. Standard aus: Formular zeigt nur den Hinweis, es werden keine Daten erhoben. |
| `VORMERKEN_EDGE_URL` | Optional andere URL der Edge Function `vormerken`. |
| `VORMERKEN_MAIL_AKTIV` | `true` schaltet den Mailversand frei. Standard aus. |
| `SMTP_HOST` | Migadu-SMTP, vorgesehen `smtp.migadu.com`. |
| `SMTP_PORT` | Vorgesehen `465` (TLS). |
| `SMTP_USER` | SMTP-Benutzer, vorgesehen `office@b-t-m-m.com`. |
| `SMTP_PASS` | SMTP-Passwort, nur als Secret setzen. |
| `SMTP_FROM` | Vorgeschlagen `BtMM <office@b-t-m-m.com>`. |

Ohne `VORMERKEN_MAIL_AKTIV=true` oder ohne vollstaendige `SMTP_*` wird nichts versendet, und Nutzer sehen keinen Fehler.
Der Versand selbst gehoert zur Edge Function im BtMM-App-Repo (Secrets dort), nicht in die Webseite.
