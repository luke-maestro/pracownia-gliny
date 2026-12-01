// Testy bez przeglądarki: pliki .md bez znaczników szablonu Jekylla
// (context/foundation/limitations.md D-001) i lokalny serwer strony.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../../', import.meta.url));

test('śledzone pliki .md nie zawierają znaczników szablonu Jekylla', () => {
  const pliki = execFileSync('git', ['ls-files', '-z', '--', '*.md'], { cwd: repo, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
  assert.ok(pliki.length > 0, 'brak śledzonych plików .md');
  const znacznik = /\{[{%]/;
  const zle = pliki.filter((plik) => znacznik.test(readFileSync(new URL(plik, `file://${repo}`), 'utf8')));
  assert.deepEqual(zle, [], `pliki ze znacznikiem szablonu: ${zle.join(', ')}`);
});

function wolnyPort() {
  return new Promise((ok, blad) => {
    const s = createServer();
    s.once('error', blad);
    s.listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });
}

async function zSerwerem(env, dzialanie) {
  const proces = spawn(process.execPath, ['serwer.mjs'], {
    cwd: repo,
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  try {
    const linia = await new Promise((ok, blad) => {
      let wyjscie = '';
      proces.stdout.on('data', (dane) => {
        wyjscie += dane;
        if (wyjscie.includes('\n')) ok(wyjscie.trim());
      });
      let bledy = '';
      proces.stderr.on('data', (dane) => {
        bledy += dane;
      });
      proces.once('close', (kod) => blad(new Error(`serwer zakończył się kodem ${kod}: ${bledy}`)));
    });
    await dzialanie(linia);
  } finally {
    proces.kill();
  }
}

async function sprawdzStrone(port) {
  const strona = await fetch(`http://127.0.0.1:${port}/`);
  assert.equal(strona.status, 200);
  assert.match(strona.headers.get('content-type'), /^text\/html/);
  assert.equal(await strona.text(), readFileSync(new URL('index.html', `file://${repo}`), 'utf8'));
  const styl = await fetch(`http://127.0.0.1:${port}/styl.css`);
  assert.equal(styl.status, 200);
  assert.equal(await styl.text(), readFileSync(new URL('styl.css', `file://${repo}`), 'utf8'));
  const brak = await fetch(`http://127.0.0.1:${port}/nie-ma-takiego-pliku.html`);
  assert.equal(brak.status, 404);
}

test('serwer podaje stronę z plików repozytorium na 127.0.0.1 pod portem z PORT', async () => {
  const port = await wolnyPort();
  await zSerwerem({ PORT: String(port) }, async (linia) => {
    assert.equal(linia, `Strona: http://127.0.0.1:${port}/`);
    await sprawdzStrone(port);
  });
});

test('serwer bez zmiennej PORT słucha na 127.0.0.1:8080', async () => {
  // spawn pomija zmienne o wartości undefined, więc serwer nie dostaje PORT.
  let uruchomiony = false;
  try {
    await zSerwerem({ PORT: undefined }, async (linia) => {
      uruchomiony = true;
      assert.equal(linia, 'Strona: http://127.0.0.1:8080/');
      await sprawdzStrone(8080);
    });
  } catch (blad) {
    // Port 8080 zajęty (np. działa npm start): serwer i tak próbował słuchać
    // na 127.0.0.1:8080, więc domyślny adres i port są sprawdzone.
    const zajety = /EADDRINUSE/.test(blad.message) && blad.message.includes('127.0.0.1:8080');
    if (uruchomiony || !zajety) throw blad;
  }
});
