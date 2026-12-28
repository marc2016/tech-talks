# CLAUDE.md – Tech-Talk „Erst der Bauplan, dann der Schneemann“

Spec-Driven Development für ein Publikum mit gemischten Vorkenntnissen. Termin offen. Eine `index.html`, kein Build.

## Roter Faden

1. Problem zeigen: gleicher Prompt, jedes Mal ein anderer Schneemann (Folien 2 und 3, interaktiv)
2. Was ist das, was gehört in eine Spec, wofür ist es gut, wann lohnt es sich (4 bis 7)
3. Planungsmodus als Einstieg ohne Zusatzwerkzeug (8 und 9)
4. Frameworks: warum und welche (10 und 11)
5. OpenSpec genauer (12 bis 15)
6. Advanced: starkes Modell schreibt die Spec, günstigere Modelle arbeiten die Aufgaben ab (16 bis 18)
7. Fragen mit Schneeballschlacht (19)

## Leitlinien

- **Wintersetting, kein Weihnachten:** Schneemänner, Schneebälle, Schneeburg.
- Wenig Text auf der Folie, Erklärungen in die Notizen (`data-notes`).
- Durchgehendes Beispiel: Änderung `schal-bei-frost` (unter −10 °C trägt der Schneemann einen roten Schal).
- Ehrlich bleiben: Mehrere Agenten sparen über den Preis pro Token, nicht über die Anzahl der Tokens.
- Zeitabhängig, vor jedem Vortrag prüfen: OpenSpec-Befehle (Stand 2.4.2, `/openspec-…` statt `/opsx:…`), Modellpreise und Annahmen (`MOD`, `IN`, `OUT`), Menütexte des Planungsmodus. Quellen stehen in den Notizen der letzten Folie.

## Technik

- `mann({kugeln, hut, nase, schal, knoepfe, plan, neu})` zeichnet jeden Schneemann, `BILD` die übrigen Figuren. Einbinden mit `data-mann='{…}'` oder `data-bild="…"`.
- `folge(folie, anzahl, zeichnen)` macht eine Folie schrittweise: → schaltet erst die Schritte weiter, dann die Folie.
- Tasten wie im CommonJS-Talk: ← →, N, P, F, S (Alle Talks), Pos1, Ende.
- Farben in `:root`; Schriften Baloo 2, Nunito Sans, JetBrains Mono.
- `assets/vorschau.jpg` ist die Titelfolie bei 1200 × 630 ohne Leiste; nach Änderungen am Titel neu aufnehmen.
