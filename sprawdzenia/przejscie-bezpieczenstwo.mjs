// Starter sprawdzenia na żywo kroku 1 przejścia (bezpieczeństwo): ścieżki ukryte dostają
// odmowę bez logowania, a żadna odpowiedź nie ma sekretu ani miejsca na dane logowania.
import { adresBazowy, sekretyW, uruchomSerwer, uruchomSprawdzenie, uslugiStrony } from './wspolne.mjs';

const stanKoncowy =
  'zapytanie bez logowania i bez uprawnień o chronione dane dostaje odmowę, a żadna odpowiedź nie ma sekretu';

const publiczne = ['', 'styl.css'];
const ukryte = ['.git/config', '.claude/settings.json', '.autopilot-local/'];
const polaStrony = ['<form', '<input', '<textarea', 'type="password"'];

await uruchomSprawdzenie({ uslugi: uslugiStrony(), stanKoncowy }, async () => {
  await uruchomSerwer();
  const adres = adresBazowy();
  const statusy = [];
  const bledy = [];
  let odpowiedzi = 0;
  for (const sciezka of [...publiczne, ...ukryte]) {
    const odpowiedz = await fetch(new URL(sciezka, adres), { redirect: 'manual' });
    const tresc = await odpowiedz.text();
    odpowiedzi += 1;
    const nazwa = sciezka || '/';
    statusy.push(`${nazwa} ${odpowiedz.status}`);
    if (publiczne.includes(sciezka) && odpowiedz.status !== 200) bledy.push(`${nazwa} nie odpowiada 200`);
    if (ukryte.includes(sciezka) && odpowiedz.status === 200) bledy.push(`${nazwa} jest dostępne bez odmowy`);
    for (const sekret of sekretyW(tresc)) bledy.push(`${nazwa} ma wzór sekretu ${sekret}`);
    if (sciezka === '') {
      for (const pole of polaStrony) if (tresc.includes(pole)) bledy.push(`strona główna ma ${pole}`);
    }
  }
  return {
    przeszlo: bledy.length === 0,
    powod: bledy.length === 0
      ? 'ścieżki ukryte dostają odmowę, strona nie ma pól logowania, a odpowiedzi nie mają wzorów sekretów'
      : bledy.join('; '),
    dowod: `statusy: ${statusy.join(', ')}; sprawdzone odpowiedzi: ${odpowiedzi}`,
  };
});
