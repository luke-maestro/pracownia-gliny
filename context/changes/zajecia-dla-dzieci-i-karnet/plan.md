# Plan: Piątkowe zajęcia dla dzieci i karnet na stronie

## Overview

Krótka ścieżka (ryzyko niskie). Jedna faza: w index.html nowy podtytuł, czwarty wiersz tabeli (Piątek) i zdanie o karnecie pod tabelą; w testach kroków 1 i 2 wartości oczekiwane przepisane wprost z kroków 1 i 2 PRD (### Scenariusz pierwszej wersji). styl.css i testy kroków 3–8 bez zmian.

## Decyzje planu

- Zdanie o karnecie stoi w osobnym akapicie `<p>` w sekcji `#zajecia`, zaraz po tabeli — tak mówi intencja („pod tabelą”, „w akapicie pod tabelą”), a akapit nie wymaga zmiany styl.css.
- Test zdania o karnecie leży w teście kroku 2 (szuka go w sekcji „Zajęcia” po dokładnym tekście), a nazwa testu kroku 2 mówi o czterech wierszach i karnecie — reguła „jeden test na krok”, kryteria C1 i C2 należą do kroku 2.
- Testy biegną na obu ekranach (telefon 375 px, komputer 1280 px) z istniejącej konfiguracji Playwright — `**Kogo dotyczy.**` nazywa oba, konfiguracja się nie zmienia.
- C4 (zgodność tekstu testów z PRD) sprawdza krok automatyczny poleceniem `grep -F` na wartościach z PRD w pliku testów; ocenę zgodności dwóch tekstów robi dalej weryfikator w przeglądzie kodu.

## What We're NOT Doing

- Bez zmian w styl.css, playwright.config.mjs, serwer.mjs, README.md i PRD (PRD poprawione już razem z intencją).
- Bez osobnej sekcji dla dzieci, formularza, zapisów online i opisu, na które zajęcia jest karnet.
- Bez nowych plików testów i bez zmian w testach kroków 3–8.

## Phase 1: Treść strony i testy kroków 1 i 2

**Criteria**: C1, C2, C3, C4, C5, C6

### Overview

Strona pokazuje zajęcia dla dzieci, karnet i nowy podtytuł; testy kroków 1 i 2 sprawdzają te wartości według PRD.

### Changes Required:

#### 1. Treść strony

**File**: `index.html`

**Intent**: podtytuł „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.”; wiersz Piątek, 16:00–17:30, Zajęcia dla dzieci, 80 zł między czwartkiem a sobotą; akapit „Karnet na 4 zajęcia: 400 zł.” pod tabelą w sekcji `#zajecia`.

#### 2. Testy kroków 1 i 2

**File**: `testy/przegladarka/strona.spec.mjs`

**Intent**: krok 1 oczekuje nowego podtytułu; krok 2 oczekuje czterech wierszy (z piątkowym) i zdania o karnecie w sekcji „Zajęcia”, wartości wpisane wprost z PRD.

### Success Criteria:

#### Automated Verification:

- Kroki 1 i 2 przechodzą na telefonie i komputerze: `npm run test:przegladarka -- --grep "krok [12]:"`
- Wartości testów zgodne z PRD: `grep -qF "Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach." testy/przegladarka/strona.spec.mjs && grep -qF "['Piątek', '16:00–17:30', 'Zajęcia dla dzieci', '80 zł']" testy/przegladarka/strona.spec.mjs && grep -qF "Karnet na 4 zajęcia: 400 zł." testy/przegladarka/strona.spec.mjs`
- styl.css bez zmian, kroki 3–8 przechodzą: `git diff --quiet proba -- styl.css && npm run test:przegladarka -- --grep "krok [3-8]:"`
- Pełny zestaw: `npm ci && npm run test:pliki && npm run test:przegladarka && python3 /etc/claude-code/.claude/skills/impl-review/scripts/validate_change.py zajecia-dla-dzieci-i-karnet --rules 6`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Treść strony i testy kroków 1 i 2

#### Automated

- [x] 1.1 Kroki 1 i 2 przechodzą na telefonie i komputerze — 927e1a6
- [x] 1.2 Wartości testów kroków 1 i 2 zgodne z PRD — 927e1a6
- [x] 1.3 styl.css bez zmian, kroki 3–8 przechodzą — 927e1a6
- [x] 1.4 Pełny zestaw testów i zakres plików — 927e1a6
