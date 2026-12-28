# Tech-Talks

Interaktive Vorträge als Web-Apps, mit gemeinsamem Startbildschirm.

| Talk | Datum | Ordner |
|---|---|---|
| CommonJS unterm Weihnachtsbaum | 11. Dezember 2026 | [`commonjs/`](commonjs/) |

## Starten

`index.html` im Browser öffnen. Kein Build, keine Abhängigkeiten.
Auf dem Startbildschirm wählen die Pfeiltasten einen Talk aus, **Enter** öffnet ihn. Im Talk führt **S** (oder der Button „Alle Talks“) zurück.

## Neuen Talk hinzufügen

1. Ordner mit eigener `index.html` anlegen, z. B. `mein-talk/`.
2. Vorschaubild im Format 1200 × 630 dazulegen.
3. Eintrag in `talks.js` ergänzen. Der Startbildschirm sortiert nach Datum, der neueste Talk steht groß oben.
4. Im Talk einen Link zurück auf `../index.html` einbauen.

## Veröffentlichung

`.github/workflows/pages.yml` veröffentlicht bei jedem Push auf `main` den Startbildschirm und alle Ordner mit einer `index.html` auf GitHub Pages. Einmalig nötig: unter **Settings → Pages → Source** „GitHub Actions“ auswählen.
