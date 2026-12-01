# Test Plan

> Risk-based test plan for this project. Read before writing a new test.
>
> Last updated: 2026-12-01

## 1. Strategy

Strona to jeden plik HTML i jeden plik CSS bez kodu programu, więc nie ma warstwy testów jednostkowych: prawie wszystkie testy to testy w przeglądarce na stronie podanej z plików repozytorium, na ekranie telefonu (375 px) i komputera (1280 px), bo tylko przeglądarka pokazuje treść, położenie sekcji, szerokość i kolory, a PRD (### Scenariusz pierwszej wersji) każe tak sprawdzać każdy krok. Jedna strona i kilka odczytów na test to tani zestaw, więc cost × signal przemawia za nim, a nie przeciw. Obok nich stoi jedno tanie sprawdzenie plików bez przeglądarki: pliki `.md`, które trafią na gałąź publikacji, bez znaczników szablonu (D-001). Ryzyka biorą się z tego, że każda przyszła zmiana treści (pierwsza to piątkowe zajęcia dla dzieci i karnet z prośby właściciela) edytuje tę samą tabelę i sekcje, a każde scalenie od razu publikuje stronę pod publicznym adresem, bez wersji próbnej i podglądu (D-002).

## 2. Risk Map

| # | Risk (failure scenario) | Impact | Likelihood | Source (evidence, not anchor) | Response |
|---|---|---|---|---|---|
| 1 | Zmiana treści (np. dopisanie piątkowych zajęć dla dzieci) gubi albo przekręca istniejący wiersz tabeli, cenę, godzinę, numer telefonu, godziny zapisów, adres, nagłówek, tytuł karty albo stopkę; odwiedzający widzi złą cenę albo dzwoni pod zły numer | High | High | PRD ### Scenariusz pierwszej wersji, kroki 1–4; PRD ## Constraints & Compatibility (treść bez zmian); start.md ## Opis właściciela (zmiana grafiku i cen zaraz po przejęciu) | test czyta tytuł, nagłówek, podtytuł, nagłówki kolumn, każdą komórkę tabeli z liczbą wierszy, tekst „Kontakt” i stopkę i porównuje dokładnie z listą z PRD; test w przeglądarce na 375 i 1280 px; unikać wartości oczekiwanych przepisanych z `index.html` zamiast z PRD (test przejdzie na dzisiejszej literówce), a przy zmianie grafiku zmieniać oczekiwania tylko według kryteriów tej zmiany, nie według nowego HTML |
| 2 | Wysłanie plików Factory na gałąź publikacji przerywa publikację strony (znacznik szablonu w pliku `.md` przetwarzanym przez usługę publikacji), więc strona zostaje w starej wersji, a kolejne zmiany, także poprawki cen, nie wchodzą | High | High | limitations.md D-001; roadmap S-01, Prerequisites (pliki Factory bez znaczników szablonu, publikacja po wysyłce sprawdzona); stack-assessment.md, Stack Components (publikacja z gałęzi main bez `.nojekyll`) | przed wysyłką żaden plik `.md` w repo nie zawiera podwójnego nawiasu klamrowego ani nawiasu klamrowego z procentem, a po wysyłce publiczny adres pokazuje treść `index.html` z main; sprawdzenie plików bez przeglądarki plus ręczne sprawdzenie publikacji po wysyłce; unikać sprawdzania tylko kodu 200 publicznego adresu (stara wersja też odpowiada 200) |
| 3 | Testy są zielone, choć strona z repozytorium jest zepsuta, bo przeglądarka w kontenerze otwiera inną stronę (publiczny adres, pusty albo stary serwer plików) albo test nie dociera do strony i coś przechodzi bez sprawdzenia | High | Medium | roadmap S-01, Unknowns (jak przeglądarka w kontenerze widzi stronę z plików repozytorium); start.md ## Sprawdzenia przed posiedzeniem (przeglądarka w kontenerze bez roota); PRD ### Scenariusz pierwszej wersji (strona podana z plików repozytorium) | celowe zepsucie jednej komórki tabeli w kopii roboczej daje czerwony test, a brak serwera daje błąd zamiast przejścia; test w przeglądarce plus jednorazowe sprawdzenie celowym zepsuciem; unikać adresu bazowego wskazującego publiczną stronę i testów, które pomijają krok, gdy strona się nie wczytała |
| 4 | Na telefonie tabela zajęć wychodzi poza ekran (np. po dopisaniu wiersza z długą nazwą zajęć albo kolumny), więc odwiedzający musi przewijać w bok i nie widzi ceny | Medium | Medium | PRD ### Scenariusz pierwszej wersji, krok 6; FR-005; start.md ## Opis właściciela (nowe zajęcia w tabeli) | szerokość treści strony i tabeli nie większa niż szerokość ekranu 375 px; test w przeglądarce na ekranie telefonu; unikać sprawdzania samej widoczności tabeli, która przechodzi, gdy tabela wystaje poza ekran |
| 5 | Zmiana nazwy albo usunięcie `id` sekcji psuje udostępnione linki z `#zajecia` i `#kontakt`, które otwierają wtedy górę strony zamiast właściwej sekcji | Medium | Medium | PRD ### Scenariusz pierwszej wersji, krok 5; PRD ## Constraints & Compatibility (adresy sekcji działają dalej); stack-assessment.md, Recommended Instruction File Additions (stałe `id` sekcji) | po otwarciu adresu z dopiskiem nagłówek właściwej sekcji jest w widocznej części ekranu, a strona jest przewinięta do sekcji; test w przeglądarce na 375 i 1280 px; unikać sprawdzenia, które przechodzi bez dopisku, bo na krótkiej stronie na ekranie komputera obie sekcje mieszczą się bez przewijania (roadmap S-01, Unknowns) |
| 6 | Zmiana dodaje formularz albo pole do wpisania danych (np. zapis na zajęcia dla dzieci przez stronę), więc strona tylko do odczytu zaczyna zbierać dane osobowe odwiedzających bez decyzji właściciela, albo traci zapis języka polskiego | High | Low | PRD ### Scenariusz pierwszej wersji, krok 8; PRD ## Access Control Changes (strona publiczna, tylko do odczytu); shape-notes.md ## Non-Goals (bez zapisów i płatności online) | strona ma zapisany język polski i nie ma żadnego formularza ani pola do wpisania danych w całym dokumencie; test w przeglądarce; unikać szukania pól tylko wewnątrz formularza, bo pole poza formularzem też zbiera dane |
| 7 | Wygląd zmienia się po zmianie stylu albo treści: nagłówek traci brązowe tło (#8a5a3b) i biały napis, tło strony nie jest jasnokremowe (#faf6f1), a kolumna treści na komputerze nie jest wyśrodkowana albo jest szersza niż 760 px | Low | Medium | PRD ### Scenariusz pierwszej wersji, krok 7; PRD ## Constraints & Compatibility (wygląd bez zmian); start.md ## Pytania do człowieka, krok prd (odczyt stałych cech zamiast zrzutów ekranu) | kolory nagłówka i tła oraz położenie i szerokość kolumny odczytane z przeglądarki i porównane z wartościami z PRD; test w przeglądarce na ekranie komputera; unikać porównania zrzutów ekranu, które psuje się przy innej czcionce systemu |

Not tested on purpose: dostępność publicznego adresu i awarie usługi publikacji (to sprawa obserwacji strony, nie testu przed scaleniem), wygląd piksel po pikselu i przeglądarki inne niż Chromium (strona to sam HTML i CSS bez skryptów, więc różnice silników dają słaby sygnał przy dużym koszcie).

## 3. Risks by Roadmap Item

| Roadmap item | Risks |
|---|---|
| S-01 `testy-dzisiejszej-strony` — właściciel może zmieniać stronę, wiedząc, że testy sprawdzą dzisiejszą treść, linki i wygląd na telefonie i komputerze przed publikacją | #1, #2, #3, #4, #5, #6, #7 |

## 4. Stack

Test base: none — repozytorium nie ma pliku ustawień narzędzia testów ani żadnego pliku testów (context/foundation/health-check.md, Test Suite: 0 testów).

| Layer | Tool | Version | Notes |
|---|---|---|---|
| unit + integration | brak — strona nie ma kodu programu; sprawdzenie plików `.md` bez przeglądarki (#2) w tym samym narzędziu testów | — | Node 26.14.0 z `mise.toml`, npm 11.21.3 |
| e2e | @playwright/test (Chromium) | 1.65.0 | przeglądarka z obrazu `mcr.microsoft.com/playwright:v1.65.0-noble` (sha256:6e3fb709361521eb27161606e6da6d2674e5e89fa16516cb37d6fdd91372273d, już na komputerze) w Dockerze 29.10.1 bez roota; ekrany 375 px i 1280 px; strona z plików repozytorium przez lokalny serwer plików; pierwszy potrzebny w S-01 |

## 5. Quality Gates

The gates are the `## Verify` command in `CLAUDE.md` (and the CI tests section, when present); this plan does not repeat them.
