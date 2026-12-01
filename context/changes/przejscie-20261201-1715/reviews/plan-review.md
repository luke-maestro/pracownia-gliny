<!-- PLAN-REVIEW-REPORT -->
# Plan Review: Przejście na produkcję — plan implementacji

- **Plan**: context/changes/przejscie-20261201-1715/plan.md
- **Mode**: Deep
- **Date**: 2026-12-01
- **Verdict**: SOUND
- **Findings**: 0 critical, 1 warning, 3 observations

## Grounding

Grounding: 6/6 istniejących ścieżek ✓ (`CLAUDE.md`, `serwer.mjs`, `index.html`, `context/foundation/limitations.md`, `context/foundation/infrastructure.md`, `.claude/hooks/guardrails/guardlib.py`; `sprawdzenia/` i `chronione/` plan tworzy), 5/5 symboli ✓ (`SECRET_PATTERNS` w `guardlib.py:40-45`, `## Wdrożenie` z polami `kopia/przywrócenie/przeniesienie/porównanie: brak`, D-001 i D-002 bez `- Termin:`, `before_production` i `transition_missing` w `<factory>/scripts/autopilot.py`, parser `## Sprawdzenie na żywo` z poleceniem w jednej parze backticków). PyYAML 6.0.3 jest dostępny dla poleceń Fazy 1. Progress↔Phase: zgodne (3/5/3 wiersze). Kryteria (R4): `validate_change.py --rules 4` → exit 0. Brak `docs/reference/contract-surfaces.md` i `context/foundation/lessons.md`.

Najmniejsza zmiana spełniająca intencję: pola `## Wdrożenie` (`kopia`, `przywrócenie`, `przeniesienie`, `porównanie`: `brak`) już są, więc wystarczy (1) `strona.yml` w `chronione/` według `infrastructure.md` (wymaga go `workflow: strona.yml` i zgoda w `## Zgody`), (2) polecenia trzech sprawdzeń scenariusza (`przejscie-bezpieczenstwo`, `przejscie-dane`, `przejscie-odlozone`) w `## Sprawdzenie na żywo`, bez których autopilot zatrzymuje merge (`przejscie-kopia` dostaje „nie dotyczy”), (3) `przejscie.md` z czterema wynikami i dowodami. Plan robi dokładnie to; wspólny moduł `sprawdzenia/wspolne.mjs` usuwa potrójne powtórzenie zapisu wyniku i startu serwera, nie jest elementem ponad najmniejszą zmianę.

Weryfikacja w kodzie (sub-agent): format linii sprawdzeń, „nie dotyczy” dla `przejscie-kopia`, pola pliku wyniku (`live_verdict`, `autopilot.py:11916-11974`), konwencja `chronione/` z linią `zgoda: plik .github/workflows/strona.yml` (`autopilot.py:13861-13957`), brak `secrets.` (`autopilot.py:11420-11421`), wyzwalacz tylko `push` na `main` (`publication()`, `autopilot.py:4950-4963`) — potwierdzone. Hooki nie blokują zapisu `chronione/.github/workflows/strona.yml` ani `sprawdzenia/*.mjs`.

## Findings

### F1 — Starter `przejscie-odlozone` liczy otwarte wpisy inaczej niż bramka autopilota

- **Severity**: ⚠️ WARNING
- **Location**: Phase 2 — #### 4. Starter kroku 4 (odłożone sprawy), Contract
- **Detail**: Plan: „wpis z linią `- Termin: przed produkcją` liczy jako otwarty”. Bramka `before_production` (`<factory>/scripts/autopilot.py:6469-6482`) liczy wpis tylko, gdy jego pierwsze `- Status:` nie zaczyna się od `nieaktualne` i gdy jedna z wartości `- Termin:` jest dokładnie `przed produkcją`; pomija też bloki kodu w płotkach (`pomiar.py:869-898`). Starter z planu policzyłby jako otwarty wpis już nieaktualny, wbrew własnemu stanowi końcowemu („obowiązującego wpisu … bez decyzji właściciela”, `change.md:34`), i zatrzymałby sprawdzenie po publikacji, choć bramka przepuszcza. Dziś bez skutku (D-001, D-002 nie mają `- Termin:` ani `- Status:`), ale rejestr zmienia się przy zwykłej pracy.
- **Fix A ⭐ Recommended**: W Contract startera liczyć wpis `## D-` jako otwarty tylko, gdy jego pierwsza linia `- Status:` nie zaczyna się od `nieaktualne`, a jedna z linii `- Termin:` ma wartość dokładnie `przed produkcją`, z pominięciem bloków kodu w płotkach — jak `before_production`.
  - Intent: within
- **Decision**: AUTO-FIX (normalne używanie): Starter liczy jako otwarty także wpis ze statusem `nieaktualne`, a to inny stan końcowy niż w kroku 4 scenariusza („obowiązującego wpisu”, `change.md:34`). Zamknięcie wpisu z `- Termin: przed produkcją` przez zmianę jego statusu to zwykła praca z rejestrem, więc sprawdzenie odmówiłoby wtedy przejścia, choć bramka autopilota je przepuszcza.

### F2 — Sprzątanie `przejscie-dane` różni się od tekstu scenariusza

- **Severity**: 👁 OBSERVATION
- **Location**: Phase 2 — #### 3. Starter kroku 2 (dane); Phase 3 — `## Dane`
- **Detail**: Scenariusz kroku 2 ma „sprzątanie: przywraca dane testowe wersji próbnej sprzed próby” (`change.md:24`), a starter zapisze `sprzatanie.wynik: "nic nie tworzy"`. Walidator wyniku (`live_verdict`) nie porównuje tego pola z tekstem scenariusza, więc sprawdzenie przejdzie; plan wyjaśnia to w `powod`, ale przegląd kodu może zapytać o rozjazd.
- **Fix**: W `## Dane` w `przejscie.md` dopisać jedno zdanie, że sprzątanie ze scenariusza nie dotyczy, bo wersja próbna nie ma danych testowych.
- **Decision**: AUTO-SKIP (styl): To tylko opis: walidator wyniku nie porównuje pola `sprzatanie` z tekstem scenariusza, a plan już wyjaśnia w `powod`, że aplikacja nie ma danych testowych do przywrócenia.

### F3 — Zadanie `build` w `strona.yml` dostaje domyślne uprawnienia tokenu repozytorium

- **Severity**: 👁 OBSERVATION
- **Location**: Phase 1 — #### 1. Workflow GitHub Pages, Contract
- **Detail**: Contract ustawia `permissions` tylko w zadaniu `deploy`; zadanie `build` (`actions/checkout@v7`) dostaje uprawnienia domyślne repozytorium, które mogą obejmować zapis. Wyzwalacz to tylko `push` na `main`, bez kodu z zewnątrz, więc ryzyko jest małe.
- **Source**: GitHub Docs — „Security hardening for GitHub Actions” / „Controlling permissions for GITHUB_TOKEN”: ustawić najmniejsze uprawnienia jawnie, np. `permissions: contents: read` na poziomie workflow, i podnosić je tylko w zadaniu, które ich potrzebuje.
- **Fix**: Dodać w Contract `permissions: contents: read` na poziomie workflow (zadanie `deploy` zostaje ze swoimi uprawnieniami).
- **Decision**: AUTO-FIX (bezpieczeństwo B): Zabezpieczyłem uprawnienia tokenu w zadaniu `build` pliku `strona.yml`, stosując jawne `permissions: contents: read` na poziomie workflow według GitHub Docs („Controlling permissions for GITHUB_TOKEN”), przy czym zadanie `deploy` zostaje ze swoimi uprawnieniami, a zmiana mieści się w zgodzie na plik `.github/workflows/strona.yml` z `## Zgody`.

### F4 — Polecenie 2.4 złapie słowo „timeoutów” w komentarzu startera

- **Severity**: 👁 OBSERVATION
- **Location**: Phase 2 — Success Criteria, Automated (2.4)
- **Detail**: `grep -nE 'timeout|…' sprawdzenia/*.mjs` pasuje też do polskiego komentarza typu „bez timeoutów”, więc kryterium padnie bez prawdziwego timeoutu.
- **Fix**: Dopisać w Phase 2 notkę, że komentarze starterów nie używają słowa „timeout” (polecenie zostaje bez zmian).
- **Decision**: AUTO-SKIP (przypadek szczególny): Kryterium 2.4 zawiedzie tylko wtedy, gdy implementujący sam wpisze słowo „timeout” w komentarzu. Tego przypadku nie ma w scenariuszu ani w kryteriach. Zmiana nie ma „Chroni przed”, więc przyjąłem model „przypadkowy błąd agenta, nie celowe obejście”, a taki błąd od razu pokaże niezaliczone polecenie kryterium.
