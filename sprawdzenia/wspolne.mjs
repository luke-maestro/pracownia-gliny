// Wspólne części starterów sprawdzeń na żywo (## Sprawdzenie na żywo w CLAUDE.md).
// Tylko moduły wbudowane Node. Limit czasu i zatrzymanie procesów należą do Factory:
// serwer zostaje w grupie procesów startera.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const repo = fileURLToPath(new URL('../', import.meta.url));
export const poPublikacji = process.env.NA_ZYWO_MIEJSCE === 'po-publikacji';

// Adres bazowy z NA_ZYWO_ADRES zawsze z `/` na końcu, żeby new URL('ścieżka', adres)
// nie zgubił podścieżki /pracownia-gliny/ po publikacji.
export function adresBazowy() {
  const adres = process.env.NA_ZYWO_ADRES;
  if (!adres) throw new Error('brak zmiennej NA_ZYWO_ADRES');
  return adres.endsWith('/') ? adres : `${adres}/`;
}

// Usługi, z którymi rozmawia starter pobierający strony: po publikacji host strony.
export function uslugiStrony() {
  return poPublikacji ? [new URL(adresBazowy()).hostname] : [];
}

// Przed publikacją uruchamia serwer.mjs z PORT ze środowiska i czeka na linię `Strona:`.
export function uruchomSerwer() {
  if (poPublikacji) return Promise.resolve();
  const serwer = spawn(process.execPath, [fileURLToPath(new URL('../serwer.mjs', import.meta.url))], {
    cwd: repo,
    env: process.env,
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  return new Promise((gotowy, blad) => {
    let wyjscie = '';
    serwer.stdout.on('data', (dane) => {
      wyjscie += dane;
      if (wyjscie.includes('Strona:')) gotowy();
    });
    serwer.once('error', blad);
    serwer.once('exit', (kod) => blad(new Error(`serwer zakończył się kodem ${kod} przed linią Strona:`)));
  });
}

// Wzory sekretów tych samych rodzajów co w .claude/hooks/guardrails/guardlib.py.
export const wzorySekretow = [
  ['klucz-prywatny', /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/],
  ['klucz-aws', /AKIA[0-9A-Z]{16}/],
  ['token-sk', /(?<![A-Za-z0-9])sk-[A-Za-z0-9_-]{20,}/],
  ['token-github', /ghp_[A-Za-z0-9]{36,}/],
];

// Nazwy wzorów sekretów znalezionych w treści (nigdy samo dopasowanie).
export function sekretyW(tresc) {
  return wzorySekretow.filter(([, wzor]) => wzor.test(tresc)).map(([nazwa]) => nazwa);
}

// Zapisuje plik wyniku do NA_ZYWO_WYNIK i kończy proces.
export function zapiszWynik({ przeszlo, powod, uslugi, stanKoncowy, dowod }) {
  const wynik = {
    wynik: przeszlo ? 'przeszło' : 'nie przeszło',
    powod,
    ustawienia: 'docelowe',
    atrapy: [],
    uslugi,
    stan_koncowy: przeszlo ? stanKoncowy : null,
    dowod,
    sprzatanie: { usuniete: [], wynik: 'nic nie tworzy' },
  };
  writeFileSync(process.env.NA_ZYWO_WYNIK, `${JSON.stringify(wynik, null, 2)}\n`, 'utf8');
  process.exit(przeszlo ? 0 : 1);
}

// Uruchamia sprawdzenie; błąd (np. brak połączenia) daje wynik `nie przeszło` z przyczyną.
export async function uruchomSprawdzenie({ uslugi, stanKoncowy }, sprawdzenie) {
  try {
    const { przeszlo, powod, dowod } = await sprawdzenie();
    zapiszWynik({ przeszlo, powod, uslugi, stanKoncowy, dowod });
  } catch (blad) {
    zapiszWynik({
      przeszlo: false,
      powod: `sprawdzenie przerwał błąd: ${blad.message}`,
      uslugi,
      stanKoncowy,
      dowod: 'brak, sprawdzenie nie doszło do końca',
    });
  }
}
