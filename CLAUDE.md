# CLAUDE.md – Tech-Talks

Sammlung interaktiver Tech-Talks (Web-Apps) von Marc Lammers mit gemeinsamem Startbildschirm.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | Startbildschirm: ein einzelner Talk groß, ab zwei Talks ein Raster (ohne Termin zuerst, dann der neueste) |
| `talks.js` | Liste aller Talks (`TALKS`); einzige Stelle, die für einen neuen Eintrag geändert wird |
| `pruefen.js` | Prüfung vor der Veröffentlichung: `node pruefen.js` |
| `commonjs/` | Talk „CommonJS unterm Weihnachtsbaum“, eigene Regeln in `commonjs/CLAUDE.md` |
| `spec-driven/` | Talk „Erst der Bauplan, dann der Schneemann“ (Spec-Driven Development), eigene Regeln in `spec-driven/CLAUDE.md` |
| `.github/workflows/pages.yml` | Prüft und veröffentlicht alles bei Push auf `main` auf GitHub Pages |

## Regeln

- Jeder Talk liegt in einem eigenen Ordner, läuft für sich allein und bringt seine eigene Gestaltung mit. Kein gemeinsames CSS zwischen Talks.
- Kein Build, keine Abhängigkeiten. Alles muss auch per Doppelklick (`file://`) laufen, deshalb Links immer mit `index.html` und Daten als `talks.js` statt JSON.
- Neuer Talk: Ordner mit `index.html`, Vorschaubild 1200 × 630, Eintrag in `talks.js`, Zeile in `README.md`, Link zurück auf `../index.html`.
- Der Startbildschirm bleibt thematisch neutral (Gelb und Schwarz, Schrift Familjen Grotesk); das Bild kommt vom Talk.
- Texte und Commit-Nachrichten auf Deutsch.

## Prüfen vor dem Commit

`node pruefen.js`, danach Screenshots bei 1440 × 900 und 390 × 844 und auf `pageerror` achten.
