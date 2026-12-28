// Prüft vor der Veröffentlichung: JavaScript aller Seiten ist gültig, jeder Eintrag in talks.js
// zeigt auf vorhandene Dateien, und jeder Talk-Ordner steht in talks.js.
const fs = require('fs');
const path = require('path');

const fehler = [];
const talks = new Function(fs.readFileSync('talks.js', 'utf8') + '\nreturn TALKS;')();

const ordner = fs.readdirSync('.').filter(o => fs.existsSync(path.join(o, 'index.html')));
for (const seite of ['index.html', ...ordner.map(o => `${o}/index.html`)]) {
  const html = fs.readFileSync(seite, 'utf8');
  for (const [, js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    try { new Function(js); } catch (e) { fehler.push(`${seite}: ${e.message}`); }
  }
}

for (const t of talks) {
  for (const feld of ['ordner', 'titel', 'text', 'bild']) {
    if (!t[feld]) fehler.push(`talks.js: „${t.titel || t.ordner}“ hat kein Feld „${feld}“`);
  }
  if (t.datum && !/^\d{4}-\d{2}-\d{2}$/.test(t.datum)) fehler.push(`talks.js: Datum „${t.datum}“ bitte als JJJJ-MM-TT`);
  for (const datei of [`${t.ordner}/index.html`, `${t.ordner}/${t.bild}`]) {
    if (!fs.existsSync(datei)) fehler.push(`talks.js: ${datei} fehlt`);
  }
}
for (const o of ordner) {
  if (!talks.some(t => t.ordner === o)) fehler.push(`Ordner ${o}/ steht nicht in talks.js`);
}

if (fehler.length) {
  console.error(fehler.join('\n'));
  process.exit(1);
}
console.log(`${talks.length} Talk(s) geprüft, alles in Ordnung.`);
