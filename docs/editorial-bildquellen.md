# Editorial-Bildquellen (`public/images/editorial/`)

Stand: 13.12.2026. Analyse: visuelle Prüfung + Reverse-Image-Match (Google Lens / Unsplash-API / Perceptual Hash). Ziel: echte Fotos bzw. BtMM-Grafiken behalten; AI-/CGI-verdächtige Stockbilder ersetzen.

Lizenzhinweise:

- **Unsplash License** — kostenlos nutzbar (auch gewerblich); Namensnennung nicht Pflicht, wird hier trotzdem genannt: <https://unsplash.com/license>
- **CC BY-SA 4.0** — Namensnennung und ShareAlike erforderlich
- **BtMM** — eigene App-Screenshots, Logos und Grafik

---

## Behalten (echt / BtMM)

| Datei | Urteil | Quelle / Autor | Lizenz | Hinweis |
|---|---|---|---|---|
| `freiburg-schlossberg.jpg` | Echtes Foto | [Ozkantarik](https://commons.wikimedia.org/wiki/File:Schlossberg_Freiburg.jpg), Wikimedia Commons | CC BY-SA 4.0 | Wie im HTML-Credit; zugeschnitten |
| `runde-am-tisch.jpg` | Echtes Foto | [Sweet Life](https://unsplash.com/photos/people-collaborate-on-a-project-at-a-table-npQNtKDR21o) (`npQNtKDR21o`) | Unsplash | Canon EOS 5D Mark III |
| `gemeinsam-essen.jpg` | Echtes Foto | [Nicole Herrero](https://unsplash.com/photos/people-sitting-on-chair-eating-food-during-daytime-rWWLpxSefp8) (`rWWLpxSefp8`) | Unsplash | Nikon D3300 |
| `huehner-versorgen.jpg` | Echtes Foto | [Centre for Ageing Better](https://unsplash.com/photos/a-woman-holding-a-baby-next-to-chickens-hj01IkZkPRA) (`hj01IkZkPRA`) | Unsplash (public domain mark auf Unsplash) | Exact Match |
| `markt.jpg` | Echtes Foto | [Anastasiya Badun](https://unsplash.com/photos/a-bunch-of-crates-filled-with-different-types-of-vegetables-OsGxfNOdMUU) (`OsGxfNOdMUU`) | Unsplash | Exact Match (sizilianischer Markt) |
| `wald-licht.jpg` | Echtes Foto | [Dylan Crawford](https://unsplash.com/photos/sunlight-streams-through-the-forest-trees-on-a-path-yBv5ZY46od0) (`yBv5ZY46od0`) | Unsplash | Exact Match; starke Nachbearbeitung (Orton/Glow), aber Foto |
| `hof-tal.jpg` | Echtes Foto | Privat, von Samjo bereitgestellt | Privates Foto | Kopfbild von „Über Samjo“ |
| `schwarzwald.jpg` | Echtes Foto | [Rach Sam](https://unsplash.com/photos/green-trees-on-green-grass-field-under-white-clouds-and-blue-sky-during-daytime-oQ5O2ExIlbw) (`oQ5O2ExIlbw`) | Unsplash | Nikon D3500; Black Forest, Germany |
| `werkstatt.jpg` | Echtes Foto | [Minh Đức](https://unsplash.com/photos/carpenter-working-on-wood-in-workshop-VMMoVcgTnbA) (`VMMoVcgTnbA`, @meanduck) | Unsplash | Sony NEX-7 |
| `unendlichkeitsschleife.webp` | Grafik (OK) | BtMM | BtMM | Digitale Grafik / Emblem, kein Foto |
| `btmm-logo.webp` | Logo | BtMM | BtMM | — |
| `btmm-logo-hell.webp` | Logo | BtMM | BtMM | — |
| `app-dashboard-sidebar.webp` | App-Screenshot | BtMM | BtMM | — |
| `app-entscheidungen.webp` | App-Screenshot | BtMM | BtMM | — |
| `app-wissen.webp` | App-Screenshot | BtMM | BtMM | — |
| `app-aufgaben.webp` | App-Screenshot | BtMM | BtMM | — |

---

## Ersetzt (AI-/CGI-verdächtig)

| Datei | Vorher | Nachher | Warum ersetzt |
|---|---|---|---|
| `unterlagen.jpg` | [Vitaly Gariev / @silverkblack](https://unsplash.com/photos/four-people-collaborating-around-a-table-with-documents-i4BPnD5nrPc) (`i4BPnD5nrPc`) — Unsplash, **kein Kamera-EXIF**, Stock-Video-Still-Stil | [Gabrielle Henderson](https://unsplash.com/photos/woman-signing-on-white-printer-paper-beside-woman-about-to-touch-the-documents-HJckKnwCXxQ) (`HJckKnwCXxQ`) — Canon EOS 80D | Visuell stock/CGI-typisch; leeres EXIF; ersetzt durch belegtes Kamera-Foto zum Thema Unterlagen/Besprechung |

**Neuer Credit für `unterlagen.jpg`:**

- Autor: Gabrielle Henderson (@gabriellefaithhenderson)
- URL: <https://unsplash.com/photos/woman-signing-on-white-printer-paper-beside-woman-about-to-touch-the-documents-HJckKnwCXxQ>
- Lizenz: Unsplash License
- Kamera: Canon EOS 80D
- Bearbeitung: Zuschnitt auf 1600×900 (16:9), JPEG progressiv

---

## Kurzfazit

- **1 Datei ersetzt:** `unterlagen.jpg`
- **Alle übrigen Editorial-Fotos** sind per Exact Match auf Unsplash/Wikimedia als echte Fotografie nachweisbar (meist mit Kamera-EXIF).
- **Logos, App-Screens, Unendlichkeitsschleife** bleiben BtMM-eigene Assets.
- Footer-Text im Editorial-HTML („Unsplash und Pexels … Freiburg Ozkantarik CC BY-SA 4.0 … App und Logo: BtMM“) bleibt inhaltlich korrekt; optional kann der einzelne Credit für `unterlagen` in den Seiten ergänzt werden.
