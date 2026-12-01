Dopóki context/foundation/start.md nie ma sekcji „## Lista końcowa”, przy prośbie o budowę albo zmianę sesja czyta /usr/local/lib/factory/docs/start-projektu.md i działa według niego.
Gdy człowiek w rozmowie mówi „zrób zmianę”, „zrób <ID kawałka>”, „zrób kolejny kawałek”, „kontynuuj <change-id>” albo „co się dzieje?”, albo gdy kończy się wywołanie autopilota uruchomione w tle, sesja czyta /usr/local/lib/factory/docs/sesja-glowna.md i działa według niego. Krok claude -p autopilota (ma w środowisku zmienną AUTOPILOT_KROK) tego nie robi i nie uruchamia autopilota.

## Verify

`npm ci && npm run test:pliki`

## Testy w CI

`npm run test:przegladarka`

## Uruchomienie lokalne

`npm start` — strona z plików repozytorium pod http://127.0.0.1:8080/ (inny port: zmienna PORT).

## Sprawdzenie na żywo

- przejscie-bezpieczenstwo: `node sprawdzenia/przejscie-bezpieczenstwo.mjs`
- przejscie-dane: `node sprawdzenia/przejscie-dane.mjs`
- przejscie-odlozone: `node sprawdzenia/przejscie-odlozone.mjs`

## Wdrożenie

Pisze sesja główna przed autopilotem, razem ze zgodą człowieka w ## Zgody zmiany. Autopilot czyta te pola i uruchamia ich polecenia (kroki przygotowanie-wdrozenia i wynik-wdrozenia). Zmiana tej sekcji wymaga nowej zgody człowieka; krok agenta jej nie zmienia.

- workflow: strona.yml
- krok wdrożenia: Wdrożenie strony
- narzędzia z sekretami: actions/deploy-pages
- cofnięcie: brak
- adres: https://luke-maestro.github.io/pracownia-gliny/
- punkt zdrowia: https://luke-maestro.github.io/pracownia-gliny/
- kopia: brak
- przywrócenie: brak
- przeniesienie: brak
- porównanie: brak
