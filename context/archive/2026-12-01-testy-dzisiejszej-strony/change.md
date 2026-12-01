---
change_id: testy-dzisiejszej-strony
title: Testy dzisiejszej treści, linków i wyglądu strony oraz opis uruchomienia w README
status: archived
created: 2026-12-01
updated: 2026-12-01
archived_at: 2026-12-01T16:34:41Z
---

## Notes

**Problem.** Strona pracowni nie ma żadnego testu, a każda scalona zmiana od razu trafia pod publiczny adres https://luke-maestro.github.io/pracownia-gliny/, bez wersji próbnej i podglądu. Pierwsza zmiana treści (piątkowe zajęcia dla dzieci i karnet, pozycja S-02) edytuje tę samą tabelę i sekcje, więc pomyłka w cenie, godzinie, numerze telefonu albo układzie na telefonie trafi do odwiedzających bez sprawdzenia. Nikt poza autorem nie wie też, jak uruchomić stronę i testy u siebie, bo README.md ma tylko jedno zdanie opisu.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Zmiana treści może zgubić albo przekręcić nagłówek, tabelę zajęć, kontakt, adres albo stopkę i trafić od razu na publiczną stronę | repozytorium nie ma narzędzia testów ani żadnego testu | context/foundation/health-check.md, Test Suite: 0 testów; właściciel: „Chcę dodać na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł.” | krok 1 · krok 2 · krok 3 · krok 4 · C2 |
| Zmiana może zepsuć udostępnione linki do sekcji, wygląd na telefonie albo kolory i szerokość kolumny | jak wyżej: nic nie sprawdza położenia sekcji, szerokości ani kolorów | context/foundation/prd.md, ## Constraints & Compatibility (adresy sekcji i wygląd bez zmian) | krok 5 · krok 6 · krok 7 · C2 |
| Zmiana może dodać formularz albo zmienić język strony | jak wyżej | context/foundation/prd.md, ## Access Control Changes (strona publiczna, tylko do odczytu) | krok 8 · C2 |
| Wysłanie plików Factory na gałąź main może przerwać publikację strony | GitHub Pages przetwarza pliki .md szablonem Jekylla, a znacznik szablonu w opisie przerywa budowę strony | context/foundation/limitations.md D-001; przebieg publikacji 46687763893 z 2026-12-01 nie przeszedł | C1 |
| Po wysyłce trzeba sprawdzić, że publikacja strony się udała | publikacja dzieje się po scaleniu, poza budową kawałka | roadmap S-01, Prerequisites (po wysyłce sprawdzone, że publikacja się udała) | nie zbuduję, bo publikacja biegnie dopiero po scaleniu: sprawdza ją sesja na końcu kawałka (przebieg pages-build-deployment scalonego commitu i treść publicznego adresu), a nie test przed scaleniem |
| Nikt poza autorem nie wie, jak uruchomić stronę i testy | README.md ma tylko zdanie opisu, a CLAUDE.md nie ma ## Uruchomienie lokalne | README.md (dwie linie treści); CLAUDE.md bez ## Uruchomienie lokalne | C5 · C6 · C7 · C8 |
| Jak testy łączą się z przeglądarką w kontenerze bez roota i jak kontener widzi stronę z plików repozytorium | przeglądarka jest tylko w obrazie kontenera, a Node z mise.toml jest na komputerze | niewiadoma: roadmap S-01, Unknowns, pierwsze pytanie | C2 · rozstrzygnął: agent — cały zestaw testów w przeglądarce biegnie w kontenerze z obrazu mcr.microsoft.com/playwright:v1.65.0-noble z zamontowanym repozytorium; serwer plików i przeglądarka są w tym samym kontenerze na 127.0.0.1 |
| Czy sprawdzenie kroku 5 rozróżnia coś na ekranie komputera, gdzie krótka strona mieści obie sekcje bez przewijania | na 1280 px strona może nie mieć czego przewijać | niewiadoma: roadmap S-01, Unknowns, drugie pytanie | krok 5 · rozstrzygnął: agent — test sprawdza oprócz widoczności nagłówka, że sekcja z dopiskiem jest celem adresu (selektor :target) i że element o tym id istnieje, więc usunięte albo zmienione id daje czerwony test także na komputerze |

**Oczekiwany efekt.**
- Jedno polecenie testów sprawdza przed scaleniem osiem kroków scenariusza pierwszej wersji z PRD na ekranie telefonu (375 px) i komputera (1280 px), na stronie podanej z plików repozytorium.
- Każdy może uruchomić stronę i testy u siebie według README.md.
- Polecenie sprawdzające w ## Verify w CLAUDE.md sprawdza projekt zamiast kończyć się komunikatem o braku testów.
- Odwiedzający stronę nie widzi żadnej zmiany.

**Scenariusz człowieka.**
1. Właściciel (albo Factory przed scaleniem zmiany) uruchamia testy; po otwarciu strony test widzi nagłówek „Pracownia Gliny” z podtytułem „Zajęcia z ceramiki dla dorosłych w małych grupach.”, a karta przeglądarki ma tytuł „Pracownia Gliny — zajęcia z ceramiki”, na ekranie telefonu i komputera.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 1:"`
2. Sekcja „Zajęcia” pokazuje tabelę z kolumnami Dzień, Godzina, Zajęcia, Cena i dokładnie trzema wierszami: Wtorek, 18:00–20:00, Koło garncarskie — początkujący, 120 zł; Czwartek, 18:00–20:00, Lepienie ręczne, 100 zł; Sobota, 10:00–13:00, Szkliwienie i wypał, 150 zł; test porównuje każdą komórkę z tą listą na obu ekranach.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 2:"`
3. Sekcja „Kontakt” pokazuje zapisy telefoniczne pod numerem 600 100 200, od poniedziałku do piątku, 10:00–16:00, na obu ekranach.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 3:"`
4. Sekcja „Kontakt” pokazuje adres „ul. Przykładowa 5, Kraków”, a stopka pokazuje „© Pracownia Gliny”, na obu ekranach.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 4:"`
5. Adres strony z dopiskiem „#zajecia” pokazuje sekcję „Zajęcia”, a z dopiskiem „#kontakt” sekcję „Kontakt”, tak jak linki, które ktoś już udostępnił: nagłówek właściwej sekcji jest w widocznej części ekranu, a sekcja jest celem adresu.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 5:"`
6. Na ekranie telefonu (375 px) cała treść mieści się w szerokości ekranu: strony nie trzeba przewijać w bok, a tabela zajęć jest widoczna w całości.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 6:"`
7. Na ekranie komputera (1280 px) nagłówek ma brązowe tło (#8a5a3b) i biały napis, tło strony jest jasnokremowe (#faf6f1), a kolumna z treścią jest wyśrodkowana i ma najwyżej 760 pikseli szerokości.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 7:"`
8. Strona ma zapisany język polski i nie ma żadnego formularza, pola do wpisania danych ani logowania; gdy wszystkie kroki przeszły, właściciel wie, że może scalić zmianę, a gdy któryś nie przeszedł, test mówi, który krok i co się nie zgadza.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 8:"`

**Kogo dotyczy.** Właściciel pracowni, który zmienia treść strony (pierwszy raz w S-02), i Factory, która uruchamia testy przed każdym scaleniem. Pośrednio odwiedzający, którzy otwierają stronę z telefonu albo z komputera (PRD, ### Scenariusz pierwszej wersji; ## Ograniczenia w context/foundation/streszczenie.md: dwa rozmiary ekranu, telefon i komputer), więc testy w przeglądarce biegną na ekranie telefonu (375 px) i komputera (1280 px), a kroki 6 i 7 tylko na ekranie, który PRD dla nich nazywa.

**Ograniczenia.**
- Pliki strony index.html i styl.css zostają bez zmian, nie są przenoszone ani usuwane (PRD, ## Constraints & Compatibility).
- README.md, CLAUDE.md i .gitignore dostają tylko linie dopisane na końcu; zdanie właściciela w README.md zostaje bez zmian. Wyjątek: linia polecenia w ## Verify w CLAUDE.md, którą zapisał start Factory, zmienia się na polecenie testów.
- Narzędzie testów to @playwright/test w wersji 1.65.0 (dokładnie, bez zakresu), z plikiem blokady package-lock.json; przeglądarka Chromium z obrazu mcr.microsoft.com/playwright:v1.65.0-noble, który już jest na komputerze, w Dockerze bez roota (context/foundation/test-plan.md, 4. Stack).
- Oczekiwane wartości testów biorą się z PRD (### Scenariusz pierwszej wersji), a nie z index.html (test-plan, ryzyko 1).
- Testy otwierają stronę z plików repozytorium przez lokalny serwer na 127.0.0.1, nigdy publiczny adres (test-plan, ryzyko 3).
- Wygląd sprawdzany odczytem stałych cech (kolory, położenie i szerokość kolumny, szerokość treści), bez porównania zrzutów ekranu (start.md, ## Pytania do człowieka, krok prd).
- Żaden plik .md w repozytorium, w tym ten opis, testy i opisy planu, nie zawiera podwójnego nawiasu klamrowego ani nawiasu klamrowego z procentem (D-001).
- Polecenie sprawdzające z ## Verify przechodzi bez uruchomionego kontenera; testy w przeglądarce, które potrzebują kontenera, stoją w poleceniu z ## Testy w CI. Autopilot przed scaleniem przejętego projektu uruchamia oba polecenia (## Verify i ## Testy w CI), więc osiem kroków w przeglądarce sprawdza każde scalenie; właściciel ma jedno polecenie `npm test`, które uruchamia oba zestawy.

**Czego nie robimy.**
- Nie zmieniamy treści ani wyglądu strony; piątkowe zajęcia dla dzieci i karnet idą w S-02. Czego nie będzie: po tym kawałku strona dalej nie pokazuje zajęć dla dzieci.
- Nie dodajemy pliku workflow GitHub Actions ani CI gałęzi: plik w .github/workflows/ jest chroniony, a roadmapa go nie przewiduje; testy uruchamia autopilot przed scaleniem poleceniami z ## Verify i ## Testy w CI. Czego nie będzie: GitHub nie pokaże wyniku testów przy commicie.
- Nie dodajemy pliku .nojekyll ani nie zmieniamy sposobu publikacji (przejęcie bez przystosowania).
- Nie dodajemy lintera ani formatera HTML i CSS (health-check, fix 3) ani .editorconfig (fix 4).
- Nie testujemy przeglądarek innych niż Chromium ani wyglądu piksel po pikselu (test-plan, „Not tested on purpose”).
- Nie sprawdzamy w testach publicznego adresu; publikację po scaleniu sprawdza sesja na końcu kawałka.

**Decyzje z góry.**
- Testy w przeglądarce na ekranie telefonu (375 px) i komputera (1280 px). Źródło: agent — context/foundation/start.md, ## Pytania do człowieka, krok prd.
- Playwright 1.65.0 w obrazie mcr.microsoft.com/playwright:v1.65.0-noble w Dockerze bez roota. Źródło: agent — context/foundation/start.md, ## Pytania do człowieka, krok przygotowanie-posiedzenia, i context/foundation/test-plan.md.
- Przejęcie bez przystosowania: sposób publikacji zostaje taki jak dziś. Źródło: człowiek — context/foundation/start.md, ## Akceptacja: „Tak, bez zmian w projekcie”.
- Skrypty w package.json: `test:pliki` (testy bez przeglądarki: pliki .md bez znaczników szablonu i lokalny serwer strony), `test:przegladarka` (testy ośmiu kroków w przeglądarce w kontenerze, nazwy testów zaczynają się od „krok <n>:”), `test` (oba po kolei) i `start` (lokalny serwer strony). ## Verify: `npm ci && npm run test:pliki`; ## Testy w CI: `npm run test:przegladarka`. Źródło: agent — ta intencja, według reguły kawałka o teście z usługą lokalną poza poleceniem sprawdzającym.
- Lokalny serwer strony to mały skrypt Node bez zależności, który podaje pliki repozytorium, słucha tylko na 127.0.0.1 i bierze port ze zmiennej PORT (domyślnie 8080). Źródło: agent — ta intencja (reguła kawałka o uruchomieniu lokalnym).

**Kryteria akceptacji.**

- **C1.** Żaden plik .md śledzony w repozytorium nie zawiera znacznika szablonu Jekylla (podwójny nawias klamrowy albo nawias klamrowy z procentem), a test bez przeglądarki pilnuje tego przy każdym uruchomieniu.
  - Sprawdzenie: polecenie `! git grep -nE '\{(\{|%)' -- '*.md' && npm run test:pliki`
- **C2.** Testy w przeglądarce ośmiu kroków scenariusza (nazwy od „krok 1:” do „krok 8:”) przechodzą na stronie podanej z plików repozytorium, każdy na ekranach z ## Sprawdzalność scenariusza w context/foundation/start.md.
  - Sprawdzenie: polecenie `npm ci && npm run test:przegladarka`
- **C3.** Testy otwierają stronę z lokalnego serwera na 127.0.0.1, nie z publicznego adresu, oczekiwane wartości są w testach wpisane wprost według PRD, a brak strony daje błąd testu zamiast przejścia.
  - Sprawdzenie: weryfikator — czyta konfigurację Playwright (adres bazowy i serwer) i pliki testów: adres bazowy to 127.0.0.1, żadnego adresu github.io, wartości oczekiwane to stałe z PRD, a test nie pomija kroku, gdy strona się nie wczytała; tego nie rozstrzyga jedno polecenie, bo chodzi o źródło wartości i adresu w kodzie testów.
- **C4.** Pliki index.html i styl.css są bez zmian względem gałęzi main.
  - Sprawdzenie: polecenie `git diff --quiet main -- index.html styl.css`
- **C5.** `npm start` podaje stronę z plików repozytorium na 127.0.0.1 pod portem ze zmiennej PORT (domyślnie 8080), a test bez przeglądarki to sprawdza.
  - Sprawdzenie: polecenie `npm run test:pliki`
- **C6.** Pierwsze linie README.md (tytuł i zdanie właściciela) są bez zmian, a opis jest dopisany po nich.
  - Sprawdzenie: polecenie `test "$(git show main:README.md)" = "$(head -n "$(git show main:README.md | wc -l)" README.md)"`
- **C7.** README.md opisuje na końcu wymagania (Node z mise.toml, Docker bez roota z obrazem Playwright), uruchomienie strony (`npm start`) i oba polecenia testów.
  - Sprawdzenie: weryfikator — czyta dopisaną część README.md i sprawdza, że podane polecenia istnieją w package.json; to opis dla ludzi, więc rozstrzyga przegląd.
- **C8.** CLAUDE.md ma w ## Verify polecenie `npm ci && npm run test:pliki` zamiast komunikatu o braku testów oraz dopisane sekcje ## Testy w CI (`npm run test:przegladarka`) i ## Uruchomienie lokalne (`npm start`).
  - Sprawdzenie: polecenie `grep -qF 'npm ci && npm run test:pliki' CLAUDE.md && grep -q '^## Testy w CI' CLAUDE.md && grep -q '^## Uruchomienie lokalne' CLAUDE.md && ! grep -q 'Projekt nie ma jeszcze testów' CLAUDE.md`
- **C9.** package.json przypina @playwright/test dokładnie na 1.65.0, a package-lock.json jest w repozytorium i zgodny z package.json.
  - Sprawdzenie: polecenie `npm ci && test "$(node -p "require('./package.json').devDependencies['@playwright/test']")" = 1.65.0 && git ls-files --error-unmatch package-lock.json`
- **C10.** Polecenie sprawdzające i testy w przeglądarce przechodzą, a zmiana dotyka tylko plików z planu.
  - Sprawdzenie: polecenie `npm ci && npm run test:pliki && npm run test:przegladarka && python3 /etc/claude-code/.claude/skills/impl-review/scripts/validate_change.py testy-dzisiejszej-strony --rules 6`

**Ryzyko.** Niskie. Zmiana dodaje tylko testy, lokalny serwer i opis; nie zmienia plików strony, danych, logowania, płatności, uprawnień ani publicznego API, a @playwright/test nie łączy się z siecią poza lokalnym serwerem testów i nie wysyła danych.

**Zgodność z piramidą.**
- Po co: pozycja roadmapy S-01 testy-dzisiejszej-strony (PRD: US-01, FR-001–FR-005 zachowane; [new] opis uruchomienia, testy, skrypt testów).
- Zakłady: wzmacnia ograniczenia PRD (treść, wygląd i adresy sekcji bez zmian, strona tylko do odczytu), bo każda następna zmiana przechodzi przez testy; nie łamie wykluczeń PRD (bez formularzy, zapisów online, logowania, zmian publikacji), bo nie dotyka strony ani publikacji.
- Granice:
  - Instalacja: zależność projektu @playwright/test 1.65.0 w node_modules repozytorium; obraz kontenera i Docker już są na komputerze i zaakceptowane w starcie.
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) sprawdzenie treści bez przeglądarki, przez odczyt index.html — nie sprawdza kroków 5–7 (położenie sekcji, szerokość, kolory), które PRD każe sprawdzać w przeglądarce; (b) testy tylko na jednym ekranie komputera — PRD nazywa dla kroków telefon i komputer, a przewijanie w bok widać tylko na telefonie.
- Najbliżej konfliktu: ograniczenie PRD „README.md, CLAUDE.md i .gitignore dostają tylko linie dopisane na końcu”; przechodzi, bo README.md i .gitignore dostają tylko dopiski, a w CLAUDE.md zmienia się tylko linia ## Verify dopisana przez start Factory, którą roadmapa S-01 każe zmienić.
- Niezależny przegląd: 2 konflikty; poprawione: (1) ## Verify bez testów w przeglądarce wobec roadmapy „np. `npm ci && npm test`” — blok mówi wprost, że autopilot przed scaleniem uruchamia ## Verify i ## Testy w CI, a `npm test` uruchamia oba zestawy dla właściciela; (2) zmiana linii ## Verify wobec ograniczenia PRD o samych dopiskach — kryje ją roadmapa S-01, zmieniana linia jest linią Factory, opisane w Ograniczeniach i niżej; usunięte elementy ponad minimum: skrót obrazu, zdanie o plikach testów i powtórzenie PRD o zrzutach ekranu; do decyzji: nic

## Pytania do człowieka

- rodzaj: inne · krok: intent · pytanie: Jak testy łączą się z przeglądarką w kontenerze bez roota i jak kontener widzi stronę z plików repozytorium · rekomendacja: cały zestaw testów w przeglądarce biegnie w kontenerze z obrazu mcr.microsoft.com/playwright:v1.65.0-noble z zamontowanym repozytorium; serwer plików i przeglądarka są w tym samym kontenerze na 127.0.0.1, bez sieci do komputera · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: intent · pytanie: Czy sprawdzenie kroku 5 rozróżnia coś na ekranie komputera, gdzie krótka strona mieści obie sekcje bez przewijania · rekomendacja: test sprawdza oprócz widoczności nagłówka, że sekcja jest celem adresu (selektor :target), więc usunięte albo zmienione id daje czerwony test także na komputerze · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: przygotowanie-wdrozenia · pytanie: Opis: audyt zależności biegnie w folderze tymczasowym bez mise.toml, więc npm z shimów mise nie startuje; ustawienie Node 26.14.0 jako domyślnej wersji konta factory (jedna linia w ~/.config/mise/config.toml, bez instalacji) odblokowuje audyt. Rekomendacja: tak, zmiana mała i odwracalna (mise unuse -g node). Pytanie: czy mogę ustawić Node 26.14.0 jako domyślną wersję konta factory na serwerze (mise use -g node@26.14.0)? (odpowiedź człowieka: „tak”) · rekomendacja: tak · wybór: rekomendacja · rozstrzygnął: maestro · granica: brak wiersza tabeli granic w wiadomości Maestro

## Zatrzymania autopilota

- czas: 2026-12-01 16:26 · krok: implement · powód: odmowa uprawnień: Bash: printf dopisujący do README.md znacznik szablonu (nawias klamrowy z procentem i słowem raw), potem npm run test:pliki z zapisem wyniku do pliku tymczasowego, przywrócenie README.md przez git checkout i usunięcie test-results · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-01 16:33 · krok: impl-review · powód: odmowa uprawnień: Bash: npm run test:pliki; echo "EXIT=$?"; npm ci && npm run test:pliki && npm run test:przegladarka && python3 /etc/claude-code/.claude/skills/impl-review/scripts/validate_change.py testy-dzisiejszej-strony --rules 6; echo "EXIT=$?"; Bash: D=context/changes/testy-dzisiejszej-stron… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-01 16:33 · krok: przygotowanie-wdrozenia · powód: audyt zależności nie dał wyniku do porównania z rejestrem ograniczeń (Expecting value: line 1 column 1 (char 0)); polecenie npm audit --json --package-lock-only zakończyło się kodem 1: / mise ERROR No version is set for shim: npm / Set a global default version with one of the following: / mise use … · zrobiono: po zgodzie właściciela ustawiono Node 26.14.0 jako domyślną wersję mise konta factory (mise use -g node@26.14.0); npm z shimów mise działa w folderze bez projektu (kod 0) · skutek: —

## Decyzje triage

### context/changes/testy-dzisiejszej-strony/reviews/impl-review.md

- F1 — Znacznik szablonu Jekylla w change.md łamie C1 i polecenie z ## Verify (CRITICAL, context/changes/testy-dzisiejszej-strony/change.md:122): AUTO-FIX (normalne używanie): Linia 122 w change.md zawiera nawias klamrowy z procentem, więc `npm ci && npm run test:pliki` z ## Verify jest czerwone na HEAD, C1, C5 i C10 są niespełnione, a po scaleniu GitHub Pages przerwałby publikację (D-001). Poprawka zmienia tylko wpis w „## Zatrzymania autopilota”, a nie intencję ani kryteria, więc nie trafia na żadną bramkę. · commit 77655a1
- F2 — Test portu domyślnego nie przechodzi, gdy działa `npm start` (WARNING, testy/pliki/pliki.test.mjs:76-81): AUTO-FIX (normalne używanie): README każe właścicielowi uruchomić `npm start` na porcie 8080 i testy. Gdy strona działa, a to zwykła ścieżka ze scenariusza „każdy uruchamia stronę i testy u siebie według README.md”, test portu domyślnego kończy się błędem EADDRINUSE, a ## Verify jest czerwone, choć strona i serwer działają. Poprawka dotyczy tylko pliku testu i zostawia sprawdzenie domyślnego portu 8080 z C5 i planu. · commit 77655a1
- F3 — Nieaktualny opis dawnego polecenia ## Verify w dokumentach foundation (OBSERVATION, context/foundation/start.md:136, context/foundation/health-check.md:56): AUTO-SKIP (styl): Chodzi tylko o nieaktualny opis dawnego polecenia w dokumentach foundation (start.md, health-check.md). Nie psuje żadnego kryterium ani działania i nie dotyczy plików tej zmiany.
- F4 — Krok 8 nie sprawdza linku logowania bez pól (OBSERVATION, testy/przegladarka/strona.spec.mjs:97-103): AUTO-SKIP (przypadek szczególny): Strona nie ma dziś żadnego linku do logowania. Link „Zaloguj” dodany w przyszłości to przypadek wymyślony. Zmiana nie ma modelu zagrożenia, więc przyjmuję „przypadkowy błąd agenta, nie celowe obejście”, a w „Chroni przed” takiego przypadku nie ma. Sprawdzenie PRD wymienia tylko formularze i pola.
- F5 — Pusta zmienna PORT uruchamia serwer na losowym porcie (OBSERVATION, serwer.mjs:10): AUTO-SKIP (przypadek szczególny): Pusta zmienna `PORT=` to przypadek hipotetyczny, którego nie ma w scenariuszu ani w kryteriach. Serwer i tak słucha tylko na 127.0.0.1, więc nie ma tu sprawy bezpieczeństwa.
