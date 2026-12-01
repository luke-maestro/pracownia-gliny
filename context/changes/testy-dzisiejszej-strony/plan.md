# Plan: testy-dzisiejszej-strony

## Overview

Dodajemy do repozytorium strony testy dzisiejszego zachowania (osiem kroków scenariusza z PRD) w @playwright/test 1.65.0, uruchamiane w kontenerze z obrazem Playwright, lokalny serwer plików bez zależności i testy bez przeglądarki (pliki .md bez znaczników szablonu, serwer). Potem dopisujemy opis uruchomienia do README.md i zmieniamy polecenia w CLAUDE.md. Pliki strony (index.html, styl.css) zostają bez zmian. Kryteria: `context/changes/testy-dzisiejszej-strony/change.md`, sekcja **Kryteria akceptacji.**

## Decyzje planu

- Testy bez przeglądarki (`test:pliki`) idą wbudowanym narzędziem testów Node (`node --test`), bez dodatkowej zależności; jedyna zależność projektu to @playwright/test, którą nazywa change.md.
- Testy w przeglądarce uruchamia `docker run --rm --network none` z obrazem `mcr.microsoft.com/playwright:v1.65.0-noble` przypiętym skrótem sha256 z test-plan.md (obraz jest już na komputerze, więc nic się nie pobiera), z repozytorium zamontowanym w kontenerze; serwer plików i Chromium biegną w tym samym kontenerze na 127.0.0.1, zgodnie z decyzją agenta w change.md.
- Ekrany to dwa projekty Playwright, telefon (375 px) i komputer (1280 px); krok 6 biegnie tylko na telefonie, a krok 7 tylko na komputerze przez filtr nazw testów w projekcie, bez pomijania testu w kodzie, bo C3 zabrania pomijania kroku.
- Szerokość kolumny w kroku 7 to szerokość treści elementu main (styl obliczony), bo styl.css ustawia 760 px jako max-width treści, a ramka z odstępami jest szersza.
- Port serwera w testach w przeglądarce to 8080 (wartość domyślna serwera), bo kontener nie ma sieci i nie dzieli portów z komputerem; test serwera bez przeglądarki sprawdza port ze zmiennej PORT i wartość domyślną.
- .gitignore dostaje dopisane na końcu node_modules i katalogi wyników Playwright, żeby wyniki testów nie trafiały do repozytorium.

## What We're NOT Doing

- Nie zmieniamy index.html ani styl.css.
- Nie dodajemy workflow GitHub Actions, .nojekyll, lintera, formatera ani .editorconfig.
- Nie testujemy przeglądarek innych niż Chromium ani zrzutów ekranu; nie otwieramy publicznego adresu.

## Phase 1: Testy i lokalny serwer

**Criteria**: C1, C2, C3, C4, C5, C9

### Changes Required:

#### 1. Zależność i skrypty

**File**: `package.json`, `package-lock.json`, `.gitignore`

**Intent**: @playwright/test przypięty dokładnie na 1.65.0 z plikiem blokady; skrypty `start`, `test:pliki`, `test:przegladarka` i `test` według decyzji z góry w change.md; wyniki testów i node_modules poza repozytorium (dopisek na końcu .gitignore).

#### 2. Lokalny serwer strony

**File**: `serwer.mjs`

**Intent**: mały serwer Node bez zależności, który podaje pliki repozytorium, słucha tylko na 127.0.0.1 i bierze port ze zmiennej PORT (domyślnie 8080).

#### 3. Testy bez przeglądarki

**File**: `testy/pliki/`

**Intent**: test, że żaden śledzony plik .md nie zawiera znacznika szablonu Jekylla (C1), i test serwera: port z PORT, port domyślny 8080, strona z plików repozytorium pod 127.0.0.1 (C5).

#### 4. Testy w przeglądarce

**File**: `playwright.config.mjs`, `testy/przegladarka/`

**Intent**: konfiguracja z adresem bazowym na 127.0.0.1 i serwerem z `serwer.mjs`, projekty telefon i komputer; osiem testów o nazwach od „krok 1:” do „krok 8:” z wartościami oczekiwanymi wpisanymi wprost według PRD, a brak strony daje błąd testu.

### Success Criteria:

#### Automated Verification:

- `npm ci && npm run test:pliki`
- `! git grep -nE '\{(\{|%)' -- '*.md' && npm run test:pliki`
- `npm ci && npm run test:przegladarka`
- `git diff --quiet main -- index.html styl.css`
- `npm ci && test "$(node -p "require('./package.json').devDependencies['@playwright/test']")" = 1.65.0 && git ls-files --error-unmatch package-lock.json`

## Phase 2: Opis uruchomienia i polecenia sprawdzające

**Criteria**: C6, C7, C8, C10

### Changes Required:

#### 1. README.md

**File**: `README.md`

**Intent**: po dzisiejszych liniach (bez ich zmiany) dopisany opis wymagań (Node z mise.toml, Docker bez roota z obrazem Playwright), uruchomienia strony (`npm start`) i obu poleceń testów oraz `npm test`.

#### 2. CLAUDE.md

**File**: `CLAUDE.md`

**Intent**: linia polecenia w ## Verify zmieniona na `npm ci && npm run test:pliki`; dopisane na końcu sekcje ## Testy w CI (`npm run test:przegladarka`) i ## Uruchomienie lokalne (`npm start`).

### Success Criteria:

#### Automated Verification:

- `test "$(git show main:README.md)" = "$(head -n "$(git show main:README.md | wc -l)" README.md)"`
- `grep -qF 'npm ci && npm run test:pliki' CLAUDE.md && grep -q '^## Testy w CI' CLAUDE.md && grep -q '^## Uruchomienie lokalne' CLAUDE.md && ! grep -q 'Projekt nie ma jeszcze testów' CLAUDE.md`
- `npm ci && npm run test:pliki && npm run test:przegladarka && python3 /etc/claude-code/.claude/skills/impl-review/scripts/validate_change.py testy-dzisiejszej-strony --rules 6`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Testy i lokalny serwer

#### Automated

- [x] 1.1 Testy bez przeglądarki przechodzą — f589529
- [x] 1.2 Pliki .md bez znaczników szablonu — f589529
- [x] 1.3 Osiem kroków w przeglądarce przechodzi na telefonie i komputerze — f589529
- [x] 1.4 Pliki strony bez zmian — f589529
- [x] 1.5 Playwright przypięty na 1.65.0 z plikiem blokady — f589529

### Phase 2: Opis uruchomienia i polecenia sprawdzające

#### Automated

- [x] 2.1 README.md zaczyna się dzisiejszymi liniami — 9ea4d41
- [x] 2.2 CLAUDE.md ma nowe polecenia — 9ea4d41
- [x] 2.3 Pełny zestaw testów i zakres plików — 9ea4d41
