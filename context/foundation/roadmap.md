---
project: Pracownia Gliny
version: 1
status: draft
created: 2026-12-01
updated: 2026-12-01
prd_version: 1
---

# Roadmap: Pracownia Gliny (przejęcie)

> Derived from `context/foundation/prd.md` (v1). Items in dependency order; the table is the index.
>
> Przejęcie (brownfield): roadmapa zawiera tylko pozycje [new] z `## Scope of Change`, które nie są jeszcze w repo. Pliki Factory (`.factory-projekt`, `context/`, `mise.toml`, `.claude/`, linie na końcu `CLAUDE.md` i `.gitignore`) dołożyły już kroki startu. Prośba właściciela o piątkowe zajęcia dla dzieci i karnet nie wchodzi do roadmapy przejęcia: idzie po przejęciu zwykłą drogą zmiany. Brak `context/foundation/infrastructure.md`, więc roadmapa nie ma pozycji wdrożenia ani wyboru hostingu; publikacja zostaje taka jak dziś (GitHub Pages z gałęzi `main`).

## At a glance

| ID   | Change ID                | Outcome (user can …)                                                                                                   | Prerequisites                                                                                         | PRD refs                                         | Status |
| ---- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------ |
| S-01 | testy-dzisiejszej-strony | właściciel może zmieniać stronę, wiedząc, że testy sprawdzą dzisiejszą treść, linki i wygląd na telefonie i komputerze przed publikacją | przed wysyłką na gałąź main: pliki Factory bez znaczników szablonu Jekylla, publikacja po wysyłce sprawdzona (D-001) | US-01, FR-001, FR-002, FR-003, FR-004, FR-005 | done |
| S-02 | zajecia-dla-dzieci-i-karnet | odwiedzający widzi w tabeli piątkowe zajęcia dla dzieci (16:00–17:30, 80 zł) i informację o karnecie na 4 zajęcia za 400 zł | S-01 | FR-002 | done |

## Foundations

Brak. Szkielet przejęcia już jest (Node 26.14.0 w `mise.toml`, obraz przeglądarki testów na komputerze, zabezpieczenia w `.claude/`), a narzędzie testów wchodzi z pierwszym kawałkiem, który go używa.

## Slices

### S-01: Testy dzisiejszej strony i opis uruchomienia

- **Outcome:** właściciel może zmieniać stronę pracowni, wiedząc, że jedno polecenie testów sprawdza przed publikacją nagłówek, tabelę trzech zajęć z cenami, kontakt, adres, linki `#zajecia` i `#kontakt`, język, brak formularzy i wygląd na ekranie telefonu (375 px) i komputera (1280 px); każdy może uruchomić stronę i testy według README.md.
- **Change ID:** testy-dzisiejszej-strony
- **PRD refs:** US-01, FR-001, FR-002, FR-003, FR-004, FR-005 (wszystkie [preserved]); [new] z `## Scope of Change`: opis uruchomienia w README.md, testy dzisiejszego zachowania strony, skrypt testów i jego zależności.
- **Zakres:**
  - Testy w przeglądarce ośmiu kroków `### Scenariusz pierwszej wersji` z `context/foundation/prd.md` na stronie podanej z plików repozytorium, każdy krok na ekranach, które PRD dla niego nazywa (`## Sprawdzalność scenariusza` w `context/foundation/start.md`): 1 nagłówek, podtytuł i tytuł karty; 2 tabela zajęć komórka po komórce; 3 zapisy telefoniczne; 4 adres i stopka; 5 dopiski `#zajecia` i `#kontakt`; 6 brak przewijania w bok na telefonie; 7 kolory `#8a5a3b` i `#faf6f1` oraz wyśrodkowana kolumna do 760 px na komputerze; 8 język polski i brak pól do wpisania danych.
  - Cytowane zachowanie do ochrony (z `## Constraints & Compatibility`): treść strony bez zmian (nagłówek z podtytułem, tabela trzech zajęć z godzinami i cenami, zapisy pn–pt 10:00–16:00, adres w Krakowie, stopka); wygląd bez zmian (kolory, układ, szerokość kolumny, czytelność na telefonie); adresy sekcji `#zajecia` i `#kontakt` działają dalej; strona po polsku, tylko do odczytu, bez formularzy i logowania; pliki strony (`index.html`, `styl.css`) nie są zmieniane, przenoszone ani usuwane.
  - Skrypt testów i jego zależności z plikiem blokady (droga z `context/foundation/health-check.md`, fix 1 i 2); przeglądarka z obrazu kontenera, który już jest na komputerze.
  - Opis uruchomienia strony i testów dopisany na końcu README.md, pod zdaniem właściciela, bez zmiany tego zdania.
  - Polecenie w `## Verify` w `CLAUDE.md` zmienione z komunikatu o braku testów na polecenie testów projektu (np. `npm ci && npm test`).
- **Potrzebuje:** nic
- **Prerequisites:** przed wysyłką na gałąź main (nie przed planem ani budową): pliki Factory, które idą na main, nie zawierają znaczników szablonu Jekylla (podwójny nawias klamrowy albo nawias klamrowy z procentem; dziś są w opisie D-001 w `context/foundation/limitations.md` i w `context/foundation/stack-assessment.md`), a po wysyłce sprawdzone, że publikacja strony pod https://luke-maestro.github.io/pracownia-gliny/ się udała (D-001)
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:**
  - Jak testy uruchamiane z Node w `mise.toml` łączą się z przeglądarką w kontenerze bez roota i jak ten kontener widzi stronę podaną z plików repozytorium? — Owner: team. Block: no.
  - Czy sprawdzenie kroku 5 (nagłówek sekcji w widocznej części ekranu) rozróżnia coś na ekranie komputera, gdzie krótka strona może mieścić obie sekcje bez przewijania? — Owner: team. Block: no.
- **Risk:** pierwszy, bo bez testów każda zmiana treści (np. piątkowe zajęcia dla dzieci) trafia na publiczną stronę bez sprawdzenia; ryzyko: test wyglądu zależny od czcionki systemu albo od kontenera przeglądarki; kawałek kończy PRD przejęcia.
- **Status:** done


### S-02: Piątkowe zajęcia dla dzieci i karnet

- **Outcome:** odwiedzający widzi na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł; reszta strony bez zmian.
- **Change ID:** zajecia-dla-dzieci-i-karnet
- **PRD refs:** FR-002 [modified]
- **Prośba człowieka:** dodać na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł (z wiadomości przejęcia)
- **Zakres:** nowy wiersz w tabeli zajęć, informacja o karnecie, przegląd podtytułu „dla dorosłych”; testy S-01 zaktualizowane o nową treść.
- **Potrzebuje:** nic
- **Prerequisites:** S-01
- **Parallel with:** —
- **Blockers:** —
- **Unknowns:**
  - Karnet 4 zajęć za 400 zł kosztuje więcej niż 4 pojedyncze zajęcia dla dzieci (4 × 80 zł = 320 zł): pomyłka czy karnet na inne zajęcia? — Owner: właściciel, w akceptacji opisu zmiany. Block: no.
- **Risk:** niski — zmiana samej treści strony; każda scalona zmiana trafia od razu na publiczną stronę (brak wersji próbnej).
- **Status:** done

## Done

- **S-01: właściciel może zmieniać stronę pracowni, wiedząc, że jedno polecenie testów sprawdza przed publikacją nagłówek, tabelę trzech zajęć z cenami, kontakt, adres, linki `#zajecia` i `#kontakt`, język, brak formularzy i wygląd na ekranie telefonu (375 px) i komputera (1280 px); każdy może uruchomić stronę i testy według README.md.** — Archived 2026-12-01 → `context/archive/2026-12-01-testy-dzisiejszej-strony/`. Lesson: —.
- **S-02: odwiedzający widzi na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł; reszta strony bez zmian.** — Archived 2026-12-01 → `context/archive/2026-12-01-zajecia-dla-dzieci-i-karnet/`. Lesson: —.
