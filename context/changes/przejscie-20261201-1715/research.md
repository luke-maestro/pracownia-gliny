# Research: co istnieje, a czego brakuje do przejścia na produkcję (przejscie-20261201-1715)

## Detailed Findings

### Zakres przejścia i to, co dziś działa na produkcji

- Zakres to cała aplikacja do 46ec536 (linia **Przejście.** w change.md, `pierwsze-wejście` to nie tag gita, tylko oznaczenie Factory: cała historia). Na gałęzi `proba` względem `main` jest 29 zmienionych plików (`git diff --stat main proba`), w tym testy, `serwer.mjs`, `package.json`, `playwright.config.mjs` i `context/`.
- Pliki aplikacji: `index.html`, `styl.css` (strona), `serwer.mjs` (serwer tylko lokalny), `testy/pliki/pliki.test.mjs`, `testy/przegladarka/strona.spec.mjs`, `playwright.config.mjs`, `.claude/` (hooki guardrails), `package.json`, `mise.toml` (node 26.14.0).
- Produkcja dziś: odczyt 2026-12-01 `gh api repos/luke-maestro/pracownia-gliny/pages` → `build_type: legacy`, źródło `{"branch":"main","path":"/"}`; `curl` adresu z ## Wdrożenie → 200. Strona publikuje się więc jeszcze z gałęzi `main` przez Jekylla (D-001), a nie przez workflow.

### Publikacja (workflow)

- W repozytorium nie ma folderu `.github/` (ani na `proba`, ani na `main`), więc nie ma `strona.yml`, którego wymaga `## Wdrożenie` w `CLAUDE.md:16-29` (`workflow: strona.yml`, `krok wdrożenia: Wdrożenie strony`, `narzędzia z sekretami: actions/deploy-pages`).
- Gotowy opis pliku jest w `context/foundation/infrastructure.md` (sekcja `## Getting Started`, punkt 1): tylko `on: push: branches: [main]`, `concurrency: pages`, zadanie `build` (`actions/checkout@v7`, `mkdir _site && cp index.html styl.css _site/`, `actions/upload-pages-artifact@v5`), zadanie `deploy` (`permissions: pages: write, id-token: write, contents: read`, środowisko `github-pages`, krok „Wdrożenie strony” z `actions/deploy-pages@v5`, `id: deployment`, potem `curl -fsS --retry 5` adresu).
- `.github/workflows/**` jest chroniony (`.claude/guardrails.json:2-7`). Zgoda na ten plik jest w `## Zgody` change.md; według reguł kawałka (`<factory>/docs/sesja/kawalek-intencja.md:14`) plik przygotowuje się w `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml`, a do `.github/workflows/` wpisuje go autopilot po przeglądzie kodu. Przegląd kodu sprawdza, że sekrety idą tylko do kroków `actions/deploy-pages` (`<factory>/scripts/autopilot.py:736-744`); workflow nie używa żadnego sekretu, tylko tokenu przebiegu.
- Przełączenie źródła Pages na „GitHub Actions” i reguła środowiska `github-pages` (infrastructure.md, punkty 3–4) to ustawienia repozytorium, nie pliki: robi je Maestro tuż przed „Wdrażamy” (pytanie o dostępy w change.md). Plan ich nie wykonuje.

### Sprawdzenia na żywo scenariusza (kroki 1–4)

- `CLAUDE.md` nie ma sekcji `## Sprawdzenie na żywo`. Autopilot zatrzymuje przygotowanie-wdrozenia i merge, gdy sprawdzenie z obietnic kroków nie ma polecenia (`<factory>/scripts/autopilot.py:11866-11872`).
- Wyjątek: `przejscie-kopia` nie potrzebuje polecenia, bo `## Wdrożenie` ma `kopia: brak`, `przywrócenie: brak`, `przeniesienie: brak` — `no_data` (`<factory>/scripts/autopilot.py:6184-6188`) daje wtedy „nie dotyczy” bez uruchomienia (`autopilot.py:11855-11859`).
- Brakują więc trzy startery i trzy linie: `przejscie-bezpieczenstwo`, `przejscie-dane`, `przejscie-odlozone`. Wzór startera (zmienne `NA_ZYWO_MIEJSCE`, `NA_ZYWO_ADRES`, `NA_ZYWO_WYNIK`, `PORT`, pola pliku wyniku, brak timeoutów i powłoki) jest w `<factory>/skills/intent/references/starter-na-zywo.md`. Przed publikacją starter uruchamia `node serwer.mjs` (PORT, 127.0.0.1, `serwer.mjs:9-10,44`); po publikacji idzie pod adres z ## Wdrożenie, niczego nie uruchamiając. Aplikacja nie ma zależności do instalacji poza `@playwright/test` (tylko testy), więc linia `- przygotowanie:` nie jest potrzebna, gdy startery używają samego Node.
- Rozjazd między miejscami: lokalnie `serwer.mjs` podaje każdy nieukryty plik repozytorium (np. `/CLAUDE.md`, `/package.json`, `/context/...`; ukrywa tylko ścieżki z kropką, `serwer.mjs:27-31`), a po publikacji przez workflow strona ma tylko `index.html` i `styl.css`. Dziś (legacy) Jekyll publikuje całe `main`. Repozytorium jest publiczne, więc to nie ujawnia nic nowego, ale starter `przejscie-bezpieczenstwo` nie może zakładać, że `/CLAUDE.md` daje 404 przed publikacją.

### P1 — bezpieczeństwo

- Strona nie ma logowania, formularzy, skryptów ani zasobów z zewnątrz: `index.html` ma jedyne odwołanie `<link rel="stylesheet" href="styl.css">` (`index.html:7`); PRD krok 8 wymaga braku formularzy i pól (`context/foundation/prd.md:42`), pokrywa go test w przeglądarce.
- „Chronione dane” to dla tej strony pliki ukryte (`.git/`, `.claude/`, `.autopilot-local/`): `serwer.mjs:28-31` odmawia (404) każdej ścieżki z segmentem zaczynającym się od kropki i wyjścia poza katalog; testy plików sprawdzają serwer (`testy/pliki/pliki.test.mjs`). Po publikacji takie pliki nie trafiają do paczki (`upload-pages-artifact` od v4 pomija pliki z kropką, a krok kopiuje tylko dwa pliki).
- Sekretów brak: `secret_allow: []` (`.claude/guardrails.json:8`), hook `block_secrets.py` blokuje zapis sekretów; infrastructure.md `## Operational Story` → Secrets: brak.

### P2/P3 — dane, kopia i powrót

- Aplikacja nie trzyma danych; `## Wdrożenie` ma już `przeniesienie: brak`, `porównanie: brak`, `kopia: brak`, `przywrócenie: brak` (`CLAUDE.md:26-29`), czyli pola wymagane przez P2 i P3 istnieją. Do napisania zostaje tylko `przejscie.md` z częściami `## Dane` (produkcja startuje bez danych) i `## Kopia i powrót` (droga powrotu: `cofnięcie: brak`, odwrócenie commita wysłane na `main`, publikacja 1–3 min, infrastructure.md → Rollback; danych do odtworzenia brak).

### P4 — odłożone sprawy

- `context/foundation/limitations.md` ma D-001 i D-002 bez linii `- Kategoria:` i `- Termin:`, więc żaden wpis nie ma `- Termin: przed produkcją` (`before_production`, `<factory>/scripts/autopilot.py:6469-6482`).
- Cztery sprawy odłożone przez `zajecia-dla-dzieci-i-karnet` (scenariusz, krok 4) nie dotyczą bezpieczeństwa: brak zapisów/płatności przez stronę to właśnie brak powierzchni ataku; szczegóły karnetu, wygląd i sposób publikacji też nie. Żadna nie wymaga wpisu w rejestrze.
- D-001 (Jekyll) zamyka sam workflow (publikuje tylko dwa pliki); infrastructure.md punkt 5 mówi, że wpis zamyka się po publikacji. Test `testy/pliki/pliki.test.mjs:12-20` (brak znaczników szablonu w `.md`) chroni publikację do czasu przełączenia źródła.

### P5 — przeglądy

- `context/changes/przejscie-20261201-1715/` ma dziś tylko `change.md`; folderu `reviews/` jeszcze nie ma — powstanie w krokach przeglądu planu i kodu.

## Code References

- `CLAUDE.md:16-29` — `## Wdrożenie` ze wszystkimi polami (workflow, krok, narzędzia, cofnięcie, adres, punkt zdrowia, kopia, przywrócenie, przeniesienie, porównanie)
- `context/foundation/infrastructure.md` (`## Getting Started` p. 1) — dokładny kształt `strona.yml`
- `.claude/guardrails.json:2-8` — `.github/workflows/**` chroniony, `secret_allow` puste
- `serwer.mjs:9-10,27-31,44` — PORT, 127.0.0.1, odmowa ścieżek ukrytych i spoza katalogu
- `index.html:7` — jedyne odwołanie do zasobu (styl.css)
- `testy/pliki/pliki.test.mjs:12-20` — test braku znaczników Jekylla w `.md`
- `context/foundation/limitations.md` — D-001, D-002 bez `Termin:`
- `<factory>/skills/intent/references/starter-na-zywo.md` — wzór startera i pliku wyniku
- `<factory>/scripts/autopilot.py:5707-5739` — `przejscie.md`, cztery części, `przejscie-kopia` „nie dotyczy” bez danych
- `<factory>/scripts/autopilot.py:11855-11872` — które sprawdzenia muszą mieć polecenie w `## Sprawdzenie na żywo`
- `<factory>/scripts/autopilot.py:6455-6482` — odczyt wyników `przejscie.md` i wpisów „przed produkcją” przy bramce

## Architecture Insights

- Do zrobienia są tylko trzy rzeczy: (1) `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml` według infrastructure.md, z krokiem o nazwie dokładnie „Wdrożenie strony” i bez sekretów; (2) trzy startery na samym Node (bez zależności, ESM jak reszta repo, np. w folderze `sprawdzenia/`) i sekcja `## Sprawdzenie na żywo` w `CLAUDE.md` z liniami `- przejscie-bezpieczenstwo: …`, `- przejscie-dane: …`, `- przejscie-odlozone: …`, bez linii dla `przejscie-kopia` i bez zmiany `## Wdrożenie`; (3) `context/changes/przejscie-20261201-1715/przejscie.md` z czterema częściami, każda kończy się `- wynik: przeszło` i dowodem.
- Startery: przed publikacją uruchamiają `node serwer.mjs` z `PORT`, po publikacji czytają `NA_ZYWO_ADRES`. Bezpieczeństwo: każda pobrana odpowiedź bez wzorów sekretów, ścieżki ukryte (np. `/.git/config`, `/.claude/settings.json`) dają odmowę, strona bez formularza i pól. Dane: strona nie ma żadnego miejsca danych (brak formularzy, API, plików danych), stan końcowy słowami podpunktu; sprzątanie `nic nie tworzy` (pole sprzątania podpunktu mówi o przywróceniu danych testowych, których aplikacja nie ma — starter zapisuje to w `powod`). Odłożone: czyta `context/foundation/limitations.md` z repozytorium i nie znajduje wpisu z `- Termin: przed produkcją` bez decyzji; po publikacji czyta ten sam plik z worktree (rejestr nie jest publikowany). Każdy wynik: `ustawienia: docelowe`, `atrapy: []`, `uslugi: []` przed publikacją i host GitHub Pages po publikacji.
- Plik `.md` dodany przez zmianę nie może mieć znaczników szablonu (test `pliki.test.mjs`), także `przejscie.md` i opisy workflow.
- Testy pliku workflow: `lock_tests.py` i `.claude/locked-tests` należą do autopilota; nowe testy (np. odczyt `strona.yml` z `chronione/`: tylko wyzwalacz `push` na `main`, nazwa kroku, brak `secrets.`) dopisuje się do `testy/pliki/`, które biegnie w poleceniu Verify.

## Open Questions

- Starter `przejscie-bezpieczenstwo` przed publikacją działa na `serwer.mjs`, który podaje cały nieukryty katalog repozytorium, a po publikacji na paczce z dwoma plikami; plan musi wybrać, co jest „chronionymi danymi” w obu miejscach (rekomendacja: ścieżki ukryte i brak sekretów w każdej odpowiedzi, bez zakładania 404 dla `/CLAUDE.md` przed publikacją).
- Wersje akcji (`checkout@v7`, `upload-pages-artifact@v5`, `deploy-pages@v5`, `configure-pages@v6`) pochodzą z odczytu stron wydań w kroku hostingu 2026-12-01; w tym kroku ich nie sprawdzałem ponownie — potwierdzi je dopiero pierwszy przebieg workflow (najgorszy przypadek: przebieg nie przejdzie i strona zostaje w poprzedniej wersji, infrastructure.md, Risk Register).
