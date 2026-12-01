<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: testy-dzisiejszej-strony

- **Plan**: context/changes/testy-dzisiejszej-strony/plan.md
- **Scope**: Phases 1–2 of 2 (range bd0d548..85582e6)
- **Date**: 2026-12-01
- **Verdict**: REJECTED
- **Findings**: 1 critical, 1 warning, 3 observations

## Sprawdzenia

- `! git grep -nE '\{(\{|%)' -- '*.md' && npm run test:pliki` → exit 1 (git grep finds change.md:122)
- `npm run test:pliki` → exit 1 (test „śledzone pliki .md nie zawierają znaczników szablonu Jekylla” fails: actual `['context/changes/testy-dzisiejszej-strony/change.md']`). The implementation's run O10 (commit 9ea4d41) passed it, but commit 85582e6 then added the failing line in `context/`.
- `npm ci && npm run test:przegladarka` → `npm ci` taken from O10 (commit 9ea4d41); `npm run test:przegladarka` run → exit 0, 16 passed
- `git diff --quiet main -- index.html styl.css` → exit 0
- `npm ci && test … = 1.65.0 && git ls-files --error-unmatch package-lock.json` → exit 0
- `test "$(git show main:README.md)" = …` → exit 0
- `grep -qF 'npm ci && npm run test:pliki' CLAUDE.md && …` → taken from O9 (commit 9ea4d41), OK
- `npm ci && npm run test:pliki && npm run test:przegladarka && validate_change.py … --rules 6` → taken from O10 (commit 9ea4d41), but its `npm run test:pliki` part fails on HEAD (above)

Criteria: C1 niespełnione, C5 niespełnione (its command `npm run test:pliki` fails on HEAD), C10 niespełnione (same part); C2, C3 (playwright.config.mjs:6,13,16-18 — base URL 127.0.0.1, no github.io), C4, C6, C7 (README.md appended section; scripts exist in package.json:7-10), C8, C9 spełnione.

Extra review points: (1) Sekrety w CI — passes: the branch adds no file in .github/workflows/ or in context/changes/testy-dzisiejszej-strony/chronione/.github/workflows/. (2) Migracje bazy — passes: the branch adds no migration; the project has no database.

## Findings

### F1 — Znacznik szablonu Jekylla w change.md łamie C1 i polecenie z ## Verify

- **Severity**: ❌ CRITICAL
- **Location**: context/changes/testy-dzisiejszej-strony/change.md:122
- **Detail**: Commit 85582e6 („zatrzymanie autopilota w kroku implement”) appended the stop record, which quotes the refused command verbatim, including the printf argument with the word raw. The text contains a curly brace followed by a percent sign. `git grep` of C1 finds it and the test `testy/pliki/pliki.test.mjs:12` fails, so `npm ci && npm run test:pliki` (## Verify) is red on HEAD, C1, C5 and C10 are unmet, and after the merge GitHub Pages would stop the build (D-001).
- **Example**: tracked .md files at HEAD → expected: no file with the marker (C1); the test returns `['context/changes/testy-dzisiejszej-strony/change.md']`.
- **Fix**: In line 122, describe the refused command in words (printf with a curly brace, percent sign and the word raw appended to README.md, then npm run test:pliki and restoring README.md) instead of quoting it.
  - Intent: within
- **Decision**: AUTO-FIX (normalne używanie): Linia 122 w change.md zawiera nawias klamrowy z procentem, więc `npm ci && npm run test:pliki` z ## Verify jest czerwone na HEAD, C1, C5 i C10 są niespełnione, a po scaleniu GitHub Pages przerwałby publikację (D-001). Poprawka zmienia tylko wpis w „## Zatrzymania autopilota”, a nie intencję ani kryteria, więc nie trafia na żadną bramkę.

### F2 — Test portu domyślnego nie przechodzi, gdy działa `npm start`

- **Severity**: ⚠️ WARNING
- **Location**: testy/pliki/pliki.test.mjs:76-81
- **Detail**: The test `serwer bez zmiennej PORT słucha na 127.0.0.1:8080` really binds 127.0.0.1:8080 on the host. README tells the owner to run `npm start` (port 8080) and the tests; while the page server runs, or anything else holds 8080, `npm run test:pliki` (and ## Verify, `npm test`) fails with `EADDRINUSE` although the site and the server are fine. The finding agent reproduced it with a server on 8080: `Error: listen EADDRINUSE: address already in use 127.0.0.1:8080`, 1 fail.
- **Example**: owner runs `npm start` in one terminal and `npm test` in another → expected: tests pass (C5, README); actual: the default-port test fails with EADDRINUSE.
- **Fix**: In the default-port test, also accept a start that fails with `EADDRINUSE` on `127.0.0.1:8080` (it still proves the default host and port), and check the page content only when the server started.
  - Intent: within
- **Decision**: AUTO-FIX (normalne używanie): README każe właścicielowi uruchomić `npm start` na porcie 8080 i testy. Gdy strona działa, a to zwykła ścieżka ze scenariusza „każdy uruchamia stronę i testy u siebie według README.md”, test portu domyślnego kończy się błędem EADDRINUSE, a ## Verify jest czerwone, choć strona i serwer działają. Poprawka dotyczy tylko pliku testu i zostawia sprawdzenie domyślnego portu 8080 z C5 i planu.

### F3 — Nieaktualny opis dawnego polecenia ## Verify w dokumentach foundation

- **Severity**: 👁 OBSERVATION
- **Location**: context/foundation/start.md:136, context/foundation/health-check.md:56
- **Detail**: Both still say the check command ends with the „Projekt nie ma jeszcze testów…” message and exit 1; this change replaced that line in CLAUDE.md:6.
- **Fix**: Append a dated line to each saying S-01 changed ## Verify to `npm ci && npm run test:pliki`.
- **Decision**: AUTO-SKIP (styl): Chodzi tylko o nieaktualny opis dawnego polecenia w dokumentach foundation (start.md, health-check.md). Nie psuje żadnego kryterium ani działania i nie dotyczy plików tej zmiany.

### F4 — Krok 8 nie sprawdza linku logowania bez pól

- **Severity**: 👁 OBSERVATION
- **Location**: testy/przegladarka/strona.spec.mjs:97-103
- **Detail**: Step 8 checks `form`, input fields and textboxes; a link or button „Zaloguj” to an outside login would pass. The PRD check names only fields and forms.
- **Fix**: If the owner sets that rule, add a check for no „Zaloguj”/„login” links.
- **Decision**: AUTO-SKIP (przypadek szczególny): Strona nie ma dziś żadnego linku do logowania. Link „Zaloguj” dodany w przyszłości to przypadek wymyślony. Zmiana nie ma modelu zagrożenia, więc przyjmuję „przypadkowy błąd agenta, nie celowe obejście”, a w „Chroni przed” takiego przypadku nie ma. Sprawdzenie PRD wymienia tylko formularze i pola.

### F5 — Pusta zmienna PORT uruchamia serwer na losowym porcie

- **Severity**: 👁 OBSERVATION
- **Location**: serwer.mjs:10
- **Detail**: `Number(process.env.PORT ?? 8080)` gives 0 for `PORT=` (empty), so the OS picks a port instead of 8080. Hypothetical case.
- **Fix**: Use `Number(process.env.PORT || 8080)`.
- **Decision**: AUTO-SKIP (przypadek szczególny): Pusta zmienna `PORT=` to przypadek hipotetyczny, którego nie ma w scenariuszu ani w kryteriach. Serwer i tak słucha tylko na 127.0.0.1, więc nie ma tu sprawy bezpieczeństwa.
