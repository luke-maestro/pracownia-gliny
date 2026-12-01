---
project: pracownia-gliny
health_status: critical-issues
---

## Dependency Health

### Lockfile

missing, package manager none — projekt nie ma `package.json` ani żadnego innego pliku zależności i pliku blokady (`git ls-files`: `index.html`, `styl.css`, `README.md`, `CLAUDE.md`, `.gitignore` oraz pliki Factory). Strona nie ma zależności, więc brak pliku blokady nie psuje dziś powtarzalności publikacji; zgodnie z prośbą kroku niczego nie zainstalowano.

### Security Audit

`npm audit --json` → `ENOLOCK` („This command requires an existing lockfile”): skipped, bo projekt nie ma zależności ani pliku blokady; 0 CRITICAL, 0 HIGH, 0 MODERATE, 0 LOW. Strona nie ma JavaScriptu ani skryptów stron trzecich (sprawdzone odczytem `index.html`), więc nie ma czego audytować. Pierwszy kawałek roadmapy wnosi zależności testów (Playwright) z plikiem blokady; od wtedy `npm audit` ma co sprawdzać.

## Test Suite

Test runner: not detected (brak pliku ustawień narzędzia testów i plików testów)
Tests found: 0
Ustawienie: pierwszy kawałek roadmapy dodaje `package.json` z `npm init -y`, `npm install -D @playwright/test@1.65.0` (powstaje `package-lock.json`), testy scenariusza z `context/foundation/prd.md` w `tests/` na ekranach 375 px i 1280 px, skrypt `"test": "playwright test"` i zmienia polecenie w `## Verify` w `CLAUDE.md` na `npm ci && npm test` (przeglądarka w kontenerze `mcr.microsoft.com/playwright:v1.65.0-noble`, już na komputerze).

## CI/CD

not detected — brak `.github/workflows/` i innych plików CI; stages: lint nie, test nie, build nie (strona nie ma kroku budowania), type check nie (brak kodu programu), security nie. Publikacja: GitHub Pages z gałęzi `main` ustawieniem repozytorium, bez pliku workflow. W projekcie Factory polecenie z `## Verify` uruchamia autopilot przed każdym scaleniem.

## Recommended Fixes

### 1. Brak testów i narzędzia testów

**Impact**: agent nie ma jak sprawdzić, że zmiana (np. nowy wiersz zajęć dla dzieci) nie zepsuła tabeli, kontaktu, linków `#zajecia` i `#kontakt` ani wyglądu na telefonie; dziś każda scalona zmiana trafia od razu na publiczną stronę bez żadnego sprawdzenia.
**Severity**: critical
**Fix**: pierwszy kawałek roadmapy: `npm init -y`, `npm install -D @playwright/test@1.65.0`, testy 8 kroków scenariusza z PRD w `tests/`, skrypt `"test": "playwright test"`, potem `## Verify` w `CLAUDE.md` → `npm ci && npm test`.

### 2. Brak pliku blokady

**Impact**: dziś bez znaczenia (zero zależności), ale gdy pojawią się zależności testów bez pliku blokady, `npm ci` w czystej kopii przed scaleniem nie zadziała, a audyt nie ruszy.
**Severity**: high
**Fix**: plik `package-lock.json` powstaje razem z fixem 1 (`npm install -D …`); commitować go razem z `package.json`.

### 3. Brak lintera i formatera HTML/CSS

**Impact**: agent nie dostaje szybkiego sygnału o błędnym znaczniku (np. niezamkniętym `<tr>` w tabeli zajęć) ani o niespójnym formatowaniu; wzmacnia lukę „Convention-based: partial” z `stack-assessment.md` (brak frameworku i opisu układu).
**Severity**: medium
**Fix**: poza bramkami tego przejęcia; gdy właściciel zechce, dodać `npm install -D prettier html-validate` i skrypty `"lint": "html-validate index.html && prettier --check index.html styl.css"`. Do tego czasu kompensacją są wpisy „Układ strony” z `stack-assessment.md`.

### 4. Brak `.editorconfig`

**Impact**: niewielki; agent może zmieniać wcięcia lub końce linii w `index.html` i `styl.css`, co daje szum w różnicach.
**Severity**: low
**Fix**: opcjonalnie `.editorconfig` z `indent_style = space`, `indent_size = 2`, `charset = utf-8`, `end_of_line = lf`. `.env.example` nie dotyczy: strona nie ma zmiennych środowiska ani sekretów.

## Summary

Werdykt: critical-issues, wyłącznie dlatego, że projekt nie ma żadnych testów; poza tym strona jest zdrowa: dwa pliki HTML i CSS bez zależności, bez JavaScriptu, bez sekretów i bez luk do audytu, `.gitignore` jest, publikacja z `main` działa. Brakuje testów, pliku blokady (pojawi się z testami) i lintera; pierwszy kawałek roadmapy dodaje testy scenariusza z PRD i zmienia polecenie w `## Verify`.

Zależności: projekt nie ma pliku blokady, więc niczego nie zainstalowano (`npm ci` nie ma z czego instalować). Polecenie w `## Verify` w `CLAUDE.md` to na razie komunikat o braku testów zakończony kodem 1.

Uruchomienie lokalne: akceptacja to „przejęcie bez przystosowania” (`## Przystosowanie` w `start.md`: `nie do przystosowania: integracja`), więc ten krok nie dodaje workflow publikacji, pliku w `dane-testowe/` ani sekcji `## Uruchomienie lokalne` w `CLAUDE.md` (brak podglądu i wersji próbnej, D-002 w `limitations.md`). Strona nie ma danych ani zmiennych, więc dane testowe nie są jej potrzebne; do obejrzenia lokalnie wystarczy serwer plików, np. `python3 -m http.server "$PORT" --bind 127.0.0.1`.
