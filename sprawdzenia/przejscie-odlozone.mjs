// Starter sprawdzenia na żywo kroku 4 przejścia (odłożone sprawy): rejestr ograniczeń
// nie ma obowiązującego wpisu z `- Termin: przed produkcją`. Czyta rejestr z commitu
// (nie jest publikowany), więc w obu miejscach niczego nie pobiera.
import { readFileSync } from 'node:fs';
import { uruchomSprawdzenie } from './wspolne.mjs';

const stanKoncowy =
  'rejestr ograniczeń nie ma obowiązującego wpisu z `- Termin: przed produkcją` bez decyzji właściciela';

// Wpisy `## D-…` jak parse_register Factory: każdy do następnego nagłówka `## `, bez bloków kodu.
function wpisyRejestru(tekst) {
  const wpisy = [];
  let wpis = null;
  let wPlotku = false;
  for (const linia of tekst.split('\n')) {
    if (/^\s*(```|~~~)/.test(linia)) {
      wPlotku = !wPlotku;
      continue;
    }
    if (wPlotku) continue;
    if (linia.startsWith('## ')) {
      const numer = linia.match(/^## (D-\d+)\b/);
      wpis = numer ? { numer: numer[1], statusy: [], terminy: [] } : null;
      if (wpis) wpisy.push(wpis);
      continue;
    }
    if (!wpis) continue;
    const pole = linia.match(/^- (Status|Termin):\s*(.*)$/);
    if (pole) (pole[1] === 'Status' ? wpis.statusy : wpis.terminy).push(pole[2].trim());
  }
  return wpisy;
}

await uruchomSprawdzenie({ uslugi: [], stanKoncowy }, async () => {
  const tekst = readFileSync(new URL('../context/foundation/limitations.md', import.meta.url), 'utf8');
  const wpisy = wpisyRejestru(tekst);
  const otwarte = wpisy.filter(
    (wpis) => !(wpis.statusy[0] ?? '').startsWith('nieaktualne') && wpis.terminy.includes('przed produkcją'),
  );
  return {
    przeszlo: otwarte.length === 0,
    powod: otwarte.length === 0
      ? 'żaden obowiązujący wpis rejestru nie ma terminu przed produkcją'
      : `obowiązujące wpisy z terminem przed produkcją: ${otwarte.map((wpis) => wpis.numer).join(', ')}`,
    dowod: `wpisy rejestru: ${wpisy.length}; otwarte z terminem przed produkcją: ${otwarte.length}`,
  };
});
