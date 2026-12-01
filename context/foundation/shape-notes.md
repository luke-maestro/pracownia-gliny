---
project: Pracownia Gliny
context_type: brownfield
incumbent: null
product_type: web-app
target_scale: { users: medium, qps: "niskie (strona wizytówka)", data_volume: "brak danych — sama treść strony" }
created: 2026-12-01
updated: 2026-12-01
checkpoint:
  current_phase: 8
  phases_completed: [1, 2, 3, 4, 5, 6, 7]
  gray_areas_resolved:
    - topic: "rodzaj pracy"
      decision: "przejęcie istniejącej strony bez zmiany treści; zmiana z prośby właściciela idzie po przejęciu zwykłą drogą zmiany — rozstrzygnął: agent (technika)"
    - topic: "runda sokratejska"
      decision: "pominięta — przejęcie nie ma rundy, bo nie niesie zmiany — rozstrzygnął: agent (technika)"
  frs_drafted: 5
  quality_check_status: warned
---

# Shape notes: Pracownia Gliny (przejęcie)

Źródło: `context/foundation/start.md`, sekcja `## Opis właściciela` (link do repozytorium i słowa właściciela), oraz kod klonu https://github.com/luke-maestro/pracownia-gliny.

## Current System

- **Cel:** jednostronicowa strona wizytówka pracowni ceramiki „Pracownia Gliny” w Krakowie: zajęcia, ceny i kontakt (README.md).
- **Gdzie działa:** według właściciela pod https://luke-maestro.github.io/pracownia-gliny/ (GitHub Pages, publikacja z repozytorium).
- **Budowa:** statyczny HTML i CSS, bez JavaScriptu, bez kroku budowania, bez zależności i bez testów. Pliki: `index.html` (cała treść), `styl.css` (wygląd), `README.md` (jedno zdanie opisu). Repo ma jeden commit („Strona pracowni”) na gałęzi `main`; brak workflow GitHub Actions w repo.
- **Treść strony dziś:**
  - nagłówek „Pracownia Gliny” z podtytułem „Zajęcia z ceramiki dla dorosłych w małych grupach.”;
  - sekcja „Zajęcia” (`#zajecia`) — tabela Dzień / Godzina / Zajęcia / Cena:
    - Wtorek, 18:00–20:00, Koło garncarskie — początkujący, 120 zł;
    - Czwartek, 18:00–20:00, Lepienie ręczne, 100 zł;
    - Sobota, 10:00–13:00, Szkliwienie i wypał, 150 zł;
  - sekcja „Kontakt” (`#kontakt`): zapisy telefonicznie 600 100 200, pn–pt 10:00–16:00; adres ul. Przykładowa 5, Kraków;
  - stopka „© Pracownia Gliny”.
- **Kto używa:** osoby szukające zajęć z ceramiki (dziś strona mówi o dorosłych), które czytają grafik i ceny i dzwonią, żeby się zapisać; właściciel pracowni utrzymuje treść. Strona nie zbiera żadnych danych i nie ma zapisów online.

## Vision & Problem Statement

Właściciel prowadzi stronę pracowni sam i chce móc bezpiecznie zmieniać jej treść (grafik, ceny, oferta) tak, żeby każda zmiana była sprawdzona, zanim trafi na publiczny adres. Przejęcie przez Factory nie zmienia dziś treści strony: ustala obecny stan jako punkt odniesienia, dokłada testy dzisiejszej treści i opis uruchomienia. Konkretna zmiana treści, o którą prosi właściciel, idzie po przejęciu osobną zmianą.

## User & Persona

- **Odwiedzający (główna):** osoba z Krakowa szukająca zajęć z ceramiki; otwiera stronę z telefonu lub komputera, sprawdza dzień, godzinę i cenę, potem dzwoni na numer z sekcji kontakt.
- **Właściciel pracowni:** jedyna osoba zmieniająca treść strony.

## Access Control

Strona publiczna, tylko do odczytu; brak logowania i kont. Treść zmienia wyłącznie właściciel przez repozytorium na GitHubie. No changes planned — current model preserved.

## Success Criteria

### Primary

1. Po przejęciu strona pod https://luke-maestro.github.io/pracownia-gliny/ pokazuje tę samą treść co przed przejęciem (grafik, ceny, kontakt, adres).
2. Repo ma testy, które sprawdzają dzisiejszą treść strony, i opis uruchomienia w README.md.

### Secondary

- Każda późniejsza zmiana treści jest sprawdzana testami przed publikacją.

### Guardrails

- Publiczny adres strony działa przez całe przejęcie.
- Treść i wygląd strony nie zmieniają się w ramach przejęcia.

## Functional Requirements

- FR-001: Odwiedzający może zobaczyć nazwę pracowni i krótki opis oferty. Priority: must-have. Change: preserved
- FR-002: Odwiedzający może zobaczyć tabelę zajęć z dniem, godziną, nazwą zajęć i ceną. Priority: must-have. Change: preserved
- FR-003: Odwiedzający może zobaczyć numer telefonu i godziny zapisów. Priority: must-have. Change: preserved
- FR-004: Odwiedzający może zobaczyć adres pracowni. Priority: must-have. Change: preserved
- FR-005: Odwiedzający może wygodnie czytać stronę na telefonie (strona ma ustawiony viewport i ograniczoną szerokość treści). Priority: must-have. Change: preserved

Runda sokratejska (Step 4.5) pominięta: przejęcie nie ma rundy, bo nie niesie zmiany.

## User Stories

### US-01: Odwiedzający sprawdza grafik i cenę

- **Given** strona jest opublikowana pod https://luke-maestro.github.io/pracownia-gliny/
- **When** odwiedzający otwiera ją na telefonie lub komputerze
- **Then** widzi tabelę zajęć (wtorek, czwartek, sobota) z godzinami i cenami oraz numer telefonu do zapisów — tak samo jak przed przejęciem

## Business Logic

No domain logic change. Strona nie liczy ani nie rozstrzyga niczego: pokazuje stałą treść grafiku, cen i kontaktu wpisaną w `index.html`.

## Constraints & Preserved Behavior

- Publiczny adres https://luke-maestro.github.io/pracownia-gliny/ musi działać dalej (GitHub Pages z tego repozytorium).
- Treść `index.html` i wygląd z `styl.css` zostają bez zmian w przejęciu: tabela trzech zajęć z cenami, kontakt telefoniczny pn–pt 10:00–16:00, adres w Krakowie.
- Strona pozostaje statyczna: bez danych osobowych, bez formularzy, bez logowania.
- Język strony: polski (`lang="pl"`).
- Brak integracji, API i migracji danych.

## Non-Goals

- Zmiana treści strony w ramach przejęcia — prośba właściciela idzie po przejęciu osobną zmianą.
- Zapisy i płatności online — dziś zapisy są telefoniczne; nic w słowach właściciela tego nie zmienia.
- Przebudowa wyglądu lub technologii strony — strona działa i jest prosta.

## Forward: tech-stack

- Obecnie: statyczny HTML + CSS bez kroku budowania — rozstrzygnął: agent (technika).

## Forward: technical-roadmap

- Publikacja dziś przez GitHub Pages; sposób publikacji (z gałęzi czy przez workflow) do sprawdzenia przez autopilota w ustawieniach repozytorium — rozstrzygnął: agent (technika).

## Quality cross-check

1. **Kto używa strony i ilu jest odwiedzających** — nie da się ustalić z kodu ani słów właściciela; `target_scale` przyjęte jako `medium` (strona lokalnej pracowni). Skutek: brak wpływu na przejęcie, tylko na ewentualne przyszłe decyzje o hostingu.
2. **Sposób publikacji na GitHub Pages** — repo nie ma workflow; publikacja prawdopodobnie z gałęzi `main` w ustawieniach repo. Skutek: do potwierdzenia przez sprawdzenie ustawień repozytorium przed wdrożeniem.
