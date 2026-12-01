// Starter sprawdzenia na żywo kroku 2 przejścia (dane): strona nie ma miejsca na dane,
// więc produkcja startuje bez danych, a dane testowe nie mają którędy na nią trafić.
import { adresBazowy, uruchomSerwer, uruchomSprawdzenie, uslugiStrony } from './wspolne.mjs';

const stanKoncowy = 'produkcja startuje bez danych: dane testowe wersji próbnej nie trafiają na produkcję';

const policz = (tresc, wzor) => (tresc.match(wzor) ?? []).length;

await uruchomSprawdzenie({ uslugi: uslugiStrony(), stanKoncowy }, async () => {
  await uruchomSerwer();
  const adres = adresBazowy();
  const bledy = [];
  const strona = await fetch(new URL('', adres));
  const tresc = await strona.text();
  if (strona.status !== 200) bledy.push(`strona główna odpowiada ${strona.status}`);
  const formularze = policz(tresc, /<form\b/gi);
  const pola = policz(tresc, /<(input|textarea|select)\b/gi);
  const skrypty = policz(tresc, /<script\b/gi);
  if (formularze) bledy.push(`strona ma formularze: ${formularze}`);
  if (pola) bledy.push(`strona ma pola: ${pola}`);
  if (skrypty) bledy.push(`strona ma skrypty: ${skrypty}`);
  const zasoby = [...tresc.matchAll(/\b(?:href|src)\s*=\s*["']([^"']*)["']/gi)]
    .map(([, wartosc]) => wartosc)
    .filter((wartosc) => !wartosc.startsWith('#') && !wartosc.startsWith('tel:'));
  for (const zasob of zasoby) {
    if (zasob !== 'styl.css') bledy.push(`strona odwołuje się do zasobu ${zasob}`);
  }
  if (!zasoby.includes('styl.css')) bledy.push('strona nie odwołuje się do styl.css');
  const styl = await fetch(new URL('styl.css', adres));
  await styl.text();
  if (styl.status !== 200) bledy.push(`styl.css odpowiada ${styl.status}`);
  return {
    przeszlo: bledy.length === 0,
    powod: bledy.length === 0
      ? 'strona nie ma formularzy, pól ani skryptów, a aplikacja nie ma danych testowych do przywrócenia, więc sprawdzenie nic nie tworzy'
      : bledy.join('; '),
    dowod: `formularze: ${formularze}, pola: ${pola}, skrypty: ${skrypty}; zasoby strony: ${zasoby.join(', ') || 'brak'} (styl.css ${styl.status})`,
  };
});
