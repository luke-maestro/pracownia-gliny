# Pracownia Gliny

Strona pracowni ceramiki: zajęcia, ceny i kontakt.

## Uruchomienie u siebie

Wymagania:

- Node w wersji z pliku `mise.toml` (np. `mise install`).
- Do testów w przeglądarce: Docker (może działać bez roota) z obrazem `mcr.microsoft.com/playwright:v1.65.0-noble` (`docker pull mcr.microsoft.com/playwright:v1.65.0-noble`).

Instalacja zależności:

```sh
npm ci
```

Strona z plików repozytorium (pod http://127.0.0.1:8080/, inny port przez zmienną `PORT`, np. `PORT=3000 npm start`):

```sh
npm start
```

## Testy

- `npm run test:pliki` — testy bez przeglądarki: pliki `.md` bez znaczników szablonu Jekylla i lokalny serwer strony.
- `npm run test:przegladarka` — osiem kroków scenariusza strony w przeglądarce Chromium na ekranie telefonu (375 px) i komputera (1280 px), w kontenerze Playwright. Jeden krok: `npm run test:przegladarka -- --grep "krok 2:"`.
- `npm test` — oba zestawy po kolei.
