// Lokalny serwer strony: podaje pliki repozytorium tylko na 127.0.0.1.
// Port ze zmiennej PORT, domyślnie 8080. Bez zależności.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const katalog = fileURLToPath(new URL('.', import.meta.url));
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 8080);

const typy = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

const serwer = createServer(async (zadanie, odpowiedz) => {
  try {
    let sciezka = decodeURIComponent(new URL(zadanie.url, `http://${host}`).pathname);
    if (sciezka.endsWith('/')) sciezka += 'index.html';
    const plik = normalize(join(katalog, sciezka));
    const ukryty = plik.slice(katalog.length).split(sep).some((czesc) => czesc.startsWith('.'));
    if (!plik.startsWith(katalog) || ukryty) {
      odpowiedz.writeHead(404).end('Nie znaleziono');
      return;
    }
    if (!(await stat(plik)).isFile()) throw new Error('nie plik');
    const tresc = await readFile(plik);
    odpowiedz.writeHead(200, { 'Content-Type': typy[extname(plik)] ?? 'application/octet-stream' });
    odpowiedz.end(tresc);
  } catch {
    odpowiedz.writeHead(404).end('Nie znaleziono');
  }
});

serwer.listen(port, host, () => {
  console.log(`Strona: http://${host}:${port}/`);
});
