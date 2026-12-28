# Tech-Talks

Interaktive Vorträge von Marc Lammers, die direkt im Browser laufen: mit Live-Demos zum Anklicken statt klassischer Folien.

### ▶ [Talks ansehen: marc2016.github.io/tech-talks](https://marc2016.github.io/tech-talks/)

## Die Talks

| [![Titelbild: Schneemann mit Bauplan](spec-driven/assets/vorschau.jpg)](https://marc2016.github.io/tech-talks/spec-driven/) | [![Titelbild: Weihnachtsbaum mit Modul-Kugeln](commonjs/assets/vorschau.jpg)](https://marc2016.github.io/tech-talks/commonjs/) |
|---|---|
| **[Erst der Bauplan, dann der Schneemann](https://marc2016.github.io/tech-talks/spec-driven/)** | **[CommonJS unterm Weihnachtsbaum](https://marc2016.github.io/tech-talks/commonjs/)** |
| Spec-Driven Development: So bauen KI-Agenten, was wir wirklich meinen. Vom Planungsmodus über Frameworks und OpenSpec bis zu mehreren Agenten mit verschiedenen Modellen. | Wie aus 70 globalen Skripten ordentlich verpackte Module werden. Mit Live-Demos zu `require`, Cache und Zyklen und einem Migrationsplan für Rhino 1.7. |
| Termin offen · [Quellcode](spec-driven/) | 11. Dezember 2026 · ca. 30 Minuten · [Quellcode](commonjs/) |

## Bedienung

| Taste | Wirkung |
|---|---|
| **←** / **→**, Leertaste, Bild auf/ab | Blättern; auf manchen Folien schaltet **→** zuerst die einzelnen Schritte weiter |
| **N** | Sprechernotizen ein- und ausblenden |
| **F** | Vollbild |
| **P** | Hintergrund-Animationen anhalten |
| **S** | Zurück zum Startbildschirm |
| **Pos1** / **Ende** | Erste / letzte Folie |

Auf dem Startbildschirm wählen die Pfeiltasten einen Talk aus, **Enter** öffnet ihn. Für alles außer Pos1 und Ende gibt es auch Buttons, die Talks funktionieren also auch auf dem Handy.

## Lokal starten

```bash
git clone https://github.com/marc2016/tech-talks.git
```

Danach `index.html` im Browser öffnen. Es gibt keinen Build und nichts zu installieren. Nur die Schriften kommen aus dem Netz, ohne Internet springen Systemschriften ein.

## Neuen Talk hinzufügen

1. Einen Ordner mit eigener `index.html` anlegen, zum Beispiel `mein-talk/`. Die Gestaltung ist frei.
2. Ein Vorschaubild mit 1200 × 630 Pixeln dazulegen, zum Beispiel `mein-talk/assets/vorschau.jpg`.
3. Im Talk einen Link zurück auf `../index.html` einbauen.
4. Den Talk in [`talks.js`](talks.js) eintragen:

   ```js
   {
     ordner: 'mein-talk',
     titel: 'Mein Talk',
     text: 'Worum es geht, in einem Satz.',
     datum: '2027-03-01',        // weglassen, solange der Termin offen ist
     dauer: 'ca. 30 Minuten',    // optional
     referent: 'Marc Lammers',   // optional
     bild: 'assets/vorschau.jpg'
   }
   ```

5. `node pruefen.js` ausführen. Das findet Syntaxfehler, fehlende Dateien und vergessene Einträge.
6. Den Talk oben in dieser README ergänzen.

## Aufbau

| Pfad | Inhalt |
|---|---|
| [`index.html`](index.html) | Startbildschirm |
| [`talks.js`](talks.js) | Liste aller Talks |
| [`pruefen.js`](pruefen.js) | Prüfung vor der Veröffentlichung |
| [`commonjs/`](commonjs/), [`spec-driven/`](spec-driven/) | Je ein Talk, unabhängig voneinander lauffähig |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Veröffentlichung auf GitHub Pages |

## Veröffentlichung

Jeder Push auf `main` prüft die Talks und veröffentlicht sie automatisch auf [GitHub Pages](https://marc2016.github.io/tech-talks/).
