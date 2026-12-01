# Przejście na produkcję — wyniki (przejscie-20261201-1715)

Zakres przejścia: cała aplikacja `pierwsze-wejście..46ec53615d56fe6a4ffd10748452fd06705d8120` (linia **Przejście.** w `change.md`). Pliki strony to `index.html` i `styl.css`; `serwer.mjs` działa tylko lokalnie na 127.0.0.1 (`serwer.mjs:9,42`). Publikację robi `strona.yml`, przygotowany w `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml`, który do `.github/workflows/` wpisuje autopilot. Startery sprawdzeń na żywo z `## Sprawdzenie na żywo` w `CLAUDE.md` uruchamia autopilot przed scaleniem i po publikacji; kroki agenta ich nie uruchamiają, więc niżej dowodem jest kod i odczyt repozytorium.

## Bezpieczeństwo

- Logowanie i uprawnienia: strona nie ma logowania, formularzy, pól, skryptów ani zasobów z zewnątrz. Jedyne odwołanie do zasobu w `index.html` to `<link rel="stylesheet" href="styl.css">` (`index.html:7`); odczyt `grep -ciE '<form|<input|<textarea|<script|password' index.html` daje 0.
- Chronione dane: ścieżki ukryte (`.git/`, `.claude/`, `.autopilot-local/`) przed publikacją dostają 404, bo `serwer.mjs:28-30` odmawia każdej ścieżki z segmentem zaczynającym się od kropki i każdej spoza katalogu repozytorium. Po publikacji paczka Pages ma tylko `index.html` i `styl.css` (krok `mkdir _site && cp index.html styl.css _site/` w `strona.yml`), więc plików ukrytych w niej nie ma.
- Sekrety: `.claude/guardrails.json` ma `secret_allow: []`; `strona.yml` nie ma żadnego `secrets.` (odczyt `grep -c 'secrets\.'` daje 0), ma tylko wyzwalacz `push` na `main` i `permissions: contents: read` na poziomie workflow, a uprawnienia `pages: write` i `id-token: write` ma tylko zadanie `deploy`. Odczyt `git grep` czterech wzorów sekretów z `.claude/hooks/guardrails/guardlib.py` (klucz prywatny, klucz AWS, token `sk-`, token `ghp_`) na commicie 46ec536 i na HEAD tej gałęzi nie znalazł żadnego dopasowania.
- Sprawdzenie na żywo: `przejscie-bezpieczenstwo` (`node sprawdzenia/przejscie-bezpieczenstwo.mjs`) pobiera stronę główną i `styl.css` (oba 200) oraz `.git/config`, `.claude/settings.json`, `.autopilot-local/` (każde z odmową) i w każdej odpowiedzi szuka tych czterech wzorów sekretów, przed publikacją na `serwer.mjs`, po niej pod adresem z `## Wdrożenie`.
- Otwartych spraw bezpieczeństwa nie ma: uwaga F3 przeglądu planu (uprawnienia tokenu w zadaniu `build`) jest poprawiona w 23aff7b, a zamknięcie przeglądu (`reviews/plan-review-zamkniecie.md`) ma werdykt SOUND.
- wynik: przeszło — strona bez logowania, formularzy i skryptów, ścieżki ukryte z odmową w `serwer.mjs:28-30` i poza paczką Pages, bez sekretów w repozytorium i w `strona.yml`; sprawdzenie `przejscie-bezpieczenstwo` ma polecenie w `CLAUDE.md`.

## Dane

- Aplikacja nie trzyma danych: nie ma bazy, plików danych, formularzy ani API, a treść strony to stały tekst w `index.html`. Na produkcję trafiają tylko `index.html` i `styl.css` (`strona.yml`), więc żadne dane testowe wersji próbnej nie mają którędy przejść.
- `## Wdrożenie` w `CLAUDE.md` ma `- przeniesienie: brak` i `- porównanie: brak`, bo układ danych się nie zmienia; porównania z liczbami wierszy i sumami kontrolnymi więc nie ma, a żadna treść wierszy nie istnieje.
- Sprawdzenie na żywo: `przejscie-dane` (`node sprawdzenia/przejscie-dane.mjs`) sprawdza, że strona główna nie ma formularza, pól ani skryptów i że jedynym jej zasobem jest `styl.css`; sprzątanie to `nic nie tworzy`, bo aplikacja nie ma danych testowych do przywrócenia.
- wynik: przeszło — produkcja startuje bez danych: aplikacja nie trzyma danych, `przeniesienie: brak` i `porównanie: brak` w `## Wdrożenie`, a paczka publikacji ma tylko `index.html` i `styl.css`.

## Kopia i powrót

- Kopia: `## Wdrożenie` w `CLAUDE.md` ma `- kopia: brak` i `- przywrócenie: brak`, bo aplikacja nie ma danych do kopii ani do odtworzenia. Sprawdzenie `przejscie-kopia` dostaje od autopilota „nie dotyczy” bez uruchomienia, gdy `kopia`, `przywrócenie` i `przeniesienie` mają `brak`.
- Droga powrotu do poprzedniej wersji: `## Wdrożenie` ma `- cofnięcie: brak`, więc Factory nie cofa wersji sama. Według `context/foundation/infrastructure.md` (Rollback) poprzednią wersję przywraca zwykła zmiana, np. odwrócenie commita, wysłana na `main`; `strona.yml` publikuje ją przy każdym `push` na `main` w 1–3 minuty. Danych do przywrócenia razem z wersją nie ma.
- wynik: przeszło — `kopia: brak` i `przywrócenie: brak` (aplikacja bez danych), a droga powrotu to odwrócenie commita wysłane na `main`, które `strona.yml` publikuje w 1–3 minuty.

## Odłożone sprawy

- Rejestr `context/foundation/limitations.md` ma dwa wpisy, D-001 (Jekyll przy publikacji z gałęzi) i D-002 (brak prywatnego podglądu); żaden nie ma linii `- Termin:`, więc nie ma obowiązującego wpisu z `- Termin: przed produkcją`. D-001 zamyka się po pierwszej publikacji przez `strona.yml` (`infrastructure.md`, Getting Started, punkt 5), co jest krokiem po scaleniu.
- Cztery sprawy odłożone przez kawałek `zajecia-dla-dzieci-i-karnet` (scenariusz, krok 4) nie dotyczą bezpieczeństwa:
  - Brak zapisów przez stronę, formularza i płatności za karnet: strona nie zbiera danych ani pieniędzy, więc nie ma tu logowania, płatności ani wysyłki danych.
  - Brak opisu, na które zajęcia jest karnet i jak długo jest ważny: to brak treści, który nie dotyka danych, uprawnień ani sekretów.
  - Bez zmiany wyglądu, `styl.css` i osobnej sekcji dla dzieci: to wygląd strony, bez związku z danymi i dostępem.
  - Bez zmiany sposobu publikacji w tamtym kawałku: publikację zmienia ta zmiana (`strona.yml` bez sekretów, tylko `push` na `main`), a jej bezpieczeństwo opisuje `## Bezpieczeństwo`.
- Sprawdzenie na żywo: `przejscie-odlozone` (`node sprawdzenia/przejscie-odlozone.mjs`) czyta `context/foundation/limitations.md` i liczy wpisy, których pierwszy status nie zaczyna się od `nieaktualne`, a jedna z linii `- Termin:` ma wartość `przed produkcją`.
- wynik: przeszło — rejestr bez obowiązującego wpisu z `- Termin: przed produkcją` (D-001 i D-002 bez terminu), a żadna z czterech odłożonych spraw kawałka próbnego nie dotyczy bezpieczeństwa.
