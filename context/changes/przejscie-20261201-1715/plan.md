# Przejście na produkcję — plan implementacji

## Overview

Zmiana przejścia przygotowuje do „Wdrażamy” to, czego brakuje całej aplikacji z zakresu `pierwsze-wejście..46ec536`: plik publikacji `strona.yml` (w `chronione/`, wpisze go autopilot), trzy startery sprawdzeń na żywo z kroków 1, 2 i 4 scenariusza z liniami w `## Sprawdzenie na żywo` w `CLAUDE.md` oraz `przejscie.md` z czterema wynikami. Problem, scenariusz i kryteria P1–P5 są w `change.md`.

## Current State Analysis

Stan zastany opisuje `research.md` (sekcje „Detailed Findings” i „Architecture Insights”). Ponad to, co tam jest:

- `serwer.mjs:25` dekoduje ścieżkę przed sprawdzeniem ukrycia, więc `/%2egit/config` też daje 404; `/../` i `/%2e%2e/` parser URL skraca do `/` i daje 200 ze stroną główną (nic spoza repozytorium nie wychodzi). Serwer zna tylko kody 200 i 404 (`serwer.mjs:30,35,38`).
- Odczyt 2026-12-01 (dzisiejsza publikacja Jekyll z `main`): `…/pracownia-gliny/.git/config` i `…/.claude/settings.json` → 404, `…/` → 200.
- Najnowsze wydania akcji (odczyt `gh api repos/actions/<nazwa>/releases/latest`, 2026-12-01): `checkout` v7.0.1, `upload-pages-artifact` v5.0.0, `deploy-pages` v5.0.1 — zgodne z wersjami głównymi z `context/foundation/infrastructure.md:44`. `upload-pages-artifact` v5 domyślnie pomija pliki z kropką (`include-hidden-files: false`), a zawsze `.git` i `.github`.
- Wartości znaczników autopilota (`<factory>/skills/impl-review/references/znaczniki.json`): linia wyniku to `- wynik:` (dokładnie jedna na część `przejscie.md`, `transition_missing` w `<factory>/scripts/autopilot.py`), termin bezpieczeństwa czytany przy bramce to `przed produkcją`.
- Hook `block_secrets.py` (`.claude/hooks/guardrails/guardlib.py:41-44`) zna cztery wzory sekretów: klucz prywatny PEM, klucz AWS, token `sk-`, token GitHub `ghp_`.

## Desired End State

- `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml` istnieje w kształcie z `infrastructure.md` (`## Getting Started`, punkt 1): tylko wyzwalacz `push` na `main`, krok „Wdrożenie strony” z `actions/deploy-pages@v5`, bez żadnego `secrets.`.
- `sprawdzenia/` ma trzy startery na samym Node; `CLAUDE.md` ma sekcję `## Sprawdzenie na żywo` z liniami `przejscie-bezpieczenstwo`, `przejscie-dane`, `przejscie-odlozone`; `## Wdrożenie` bez zmian.
- `context/changes/przejscie-20261201-1715/przejscie.md` ma cztery części, każdą z jedną linią `- wynik: przeszło` i dowodem.
- `npm ci && npm run test:pliki` i `npm run test:przegladarka` przechodzą.

### Key Discoveries:

- `<factory>/scripts/autopilot.py:11855-11872` — `przejscie-kopia` dostaje „nie dotyczy” bez polecenia, gdy `## Wdrożenie` ma `kopia: brak`, `przywrócenie: brak` i `przeniesienie: brak` (`CLAUDE.md:26-29`); pozostałe trzy sprawdzenia bez polecenia zatrzymują merge.
- `<factory>/scripts/autopilot.py:6469-6482` (`before_production`) — bramka czyta wpisy `limitations.md` w mocy z `- Termin: przed produkcją`; dziś D-001 i D-002 nie mają tej linii.
- `testy/pliki/pliki.test.mjs:12-20` — każdy śledzony plik `.md` (także `przejscie.md` i `plan.md`) nie może mieć podwójnego nawiasu klamrowego ani nawiasu klamrowego z procentem.
- `<factory>/skills/intent/references/starter-na-zywo.md` — zmienne startera, pola pliku wyniku, zakaz powłoki, timeoutów i własnego zabijania procesów.

## Decyzje planu

| Decyzja | Wybór | Uzasadnienie |
|---|---|---|
| Co starter `przejscie-bezpieczenstwo` uznaje za chronione dane w obu miejscach (pytanie 1 z „Open Questions” research.md) | Ścieżki ukryte (`.git/config`, `.claude/settings.json`, `.autopilot-local/`) muszą dostać odmowę (status inny niż 200), a każda pobrana odpowiedź (także `/` i `styl.css`) nie ma żadnego wzoru sekretu; starter nie zakłada 404 dla `CLAUDE.md` ani `context/` | Te same ścieżki są ukryte i przed publikacją (`serwer.mjs:28-30`), i po niej (paczka bez plików z kropką), a nieukryte pliki repozytorium są i tak publiczne w publicznym repozytorium, więc jedno sprawdzenie działa w obu miejscach. |
| Wersje akcji w `strona.yml` (pytanie 2 z „Open Questions” research.md) | `actions/checkout@v7`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`, bez `configure-pages` | Odczyt najnowszych wydań 2026-12-01 potwierdził te wersje główne, a `infrastructure.md` nie używa `configure-pages`, bo źródło Pages przełącza Maestro przed „Wdrażamy”. |
| Gdzie leży `strona.yml` w tej zmianie | `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml` | `.github/workflows/**` jest chroniony (`.claude/guardrails.json:6`), zgoda jest w `## Zgody` change.md, a plik do `.github/workflows/` wpisuje autopilot po przeglądzie kodu (`<factory>/docs/sesja/kawalek-intencja.md`, reguły kawałka). |
| Język i miejsce starterów | Trzy pliki ESM `sprawdzenia/przejscie-bezpieczenstwo.mjs`, `sprawdzenia/przejscie-dane.mjs`, `sprawdzenia/przejscie-odlozone.mjs` i wspólny `sprawdzenia/wspolne.mjs`, tylko moduły wbudowane Node | Repozytorium jest w ESM bez zależności produkcyjnych (`package.json`), więc linia `- przygotowanie:` nie jest potrzebna. |
| Ścieżki plików w starterach | Względem `import.meta.url` startera, nie względem bieżącego katalogu | Autopilot uruchamia startery w worktree commitu; ścieżka od pliku startera trafia zawsze w `serwer.mjs` i `context/foundation/limitations.md` tego commitu. |
| Testy starterów | Bez nowych testów w `testy/` i bez uruchamiania starterów w krokach agenta; Automated sprawdza składnię (`node --check`) i linie w `CLAUDE.md` | Reguły kawałka mówią, że kroki agenta tych poleceń nie uruchamiają, a wynik ocenia skrypt autopilota przed scaleniem i po publikacji; P1–P5 mają sprawdzenie `weryfikator`, więc nie dokładają testów. |
| Test pliku `strona.yml` | Bez testu w `testy/pliki/`; kształt sprawdza polecenie Automated i przegląd kodu | Plik leży w `chronione/` tylko do przeglądu, a potem autopilot przenosi go do `.github/workflows/`, więc test ze ścieżką zepsułby się przy przeniesieniu; autopilot i tak sprawdza sekrety kroków wdrożenia. |
| Wpisy D-001 i D-002 w `limitations.md` | Bez zmian | Żaden nie dotyczy bezpieczeństwa ani nie ma `- Termin: przed produkcją`; D-001 zamyka się po pierwszej publikacji workflow (`infrastructure.md`, punkt 5), co jest krokiem po scaleniu. |
| Odłożone sprawy kawałka `zajecia-dla-dzieci-i-karnet` (scenariusz, krok 4) | Bez wpisów w rejestrze, tylko ocena w `## Odłożone sprawy` | Żadna z czterech spraw nie dotyczy logowania, uprawnień, sekretów, danych, płatności ani wysyłki danych (`research.md`, „P4 — odłożone sprawy”). |

## What We're NOT Doing

- Nie zmieniamy `## Wdrożenie` w `CLAUDE.md` (krok agenta jej nie zmienia) ani nie dodajemy linii `przejscie-kopia` (autopilot daje jej „nie dotyczy”).
- Nie wpisujemy niczego do `.github/workflows/` (robi to autopilot) i nie przełączamy źródła GitHub Pages ani reguły środowiska `github-pages` (robi to Maestro przed „Wdrażamy”).
- Nie zmieniamy `index.html`, `styl.css`, `serwer.mjs` ani istniejących testów; nie dodajemy funkcji aplikacji.
- Nie uruchamiamy starterów, poleceń z `## Wdrożenie` ani zapytań pod adres produkcji w krokach agenta.
- Nie dodajemy `.nojekyll` i nie zamykamy D-001 (po publikacji workflow, poza tą zmianą).

## Implementation Approach

Najpierw plik publikacji, bo od niego zależy, co trafi na produkcję; potem startery, które sprawdzają to samo przed publikacją (na `serwer.mjs`) i po niej (pod `NA_ZYWO_ADRES`); na końcu `przejscie.md`, który zbiera dowody z obu poprzednich faz i z `research.md`.

## Critical Implementation Details

**Adres z podścieżką.** Po publikacji `NA_ZYWO_ADRES` to `https://luke-maestro.github.io/pracownia-gliny/`, więc startery budują adresy przez `new URL('<ścieżka względna>', adres)` z adresem zakończonym `/` (dopisanym, gdy go brak), nigdy ścieżką zaczynającą się od `/`, która zgubiłaby `/pracownia-gliny`.

**Serwer przed publikacją.** Przy `NA_ZYWO_MIEJSCE` innym niż `po-publikacji` starter uruchamia `process.execPath` z `serwer.mjs` (ścieżka od pliku startera), z `PORT` ze środowiska, i czeka na pierwszą linię wyjścia `Strona: …` bez żadnego limitu czasu. Po zapisaniu pliku wyniku starter kończy się sam (`process.exit`), a serwer zostaje w grupie procesów, którą zabija Factory.

**Wzory sekretów w kodzie.** Wzory sekretów w `wspolne.mjs` to wyrażenia regularne tych czterech rodzajów co w `guardlib.py:41-44` (ich źródło nie pasuje do samego siebie, więc hook ich nie zablokuje); starter nigdy nie wypisuje znalezionego dopasowania, tylko nazwę wzoru i ścieżkę.

## Phase 1: Plik publikacji strony

**Criteria**: P1

### Overview

Przygotowanie `strona.yml`, który publikuje tylko `index.html` i `styl.css`, tylko z `main`, bez sekretów.

### Changes Required:

#### 1. Workflow GitHub Pages

**File**: `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml`

**Intent**: Plik publikacji według `context/foundation/infrastructure.md` (`## Getting Started`, punkt 1), który autopilot po przeglądzie kodu wpisze do `.github/workflows/strona.yml`.

**Contract**: `on: push: branches: [main]` i żaden inny wyzwalacz; `permissions: contents: read` na poziomie workflow, żeby zadanie `build` miało najmniejsze uprawnienia tokenu (GitHub Docs, „Controlling permissions for GITHUB_TOKEN”; poprawka z `reviews/plan-review.md` F3); `concurrency` z grupą `pages` bez przerywania; zadanie `build` (`actions/checkout@v7`, krok `mkdir _site && cp index.html styl.css _site/`, `actions/upload-pages-artifact@v5` z `path: _site`); zadanie `deploy` z `needs: build`, `permissions` `pages: write`, `id-token: write`, `contents: read`, środowiskiem `github-pages` z adresem z wyjścia `page_url` kroku `deployment`, krokiem o nazwie dokładnie `Wdrożenie strony` (`actions/deploy-pages@v5`, `id: deployment`) i po nim krokiem `curl -fsS --retry 5 https://luke-maestro.github.io/pracownia-gliny/`. Bez `secrets.`, bez `workflow_dispatch`, bez `actions/jekyll-build-pages` i bez Node.

### Success Criteria:

#### Automated Verification:

- Plik ma jedyny wyzwalacz `push` na `main`, krok `Wdrożenie strony` z `actions/deploy-pages@v5` i żadnego `secrets.`: `python3 -c "import yaml,sys;p='context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml';t=open(p,encoding='utf-8').read();d=yaml.safe_load(t);on=d.get('on',d.get(True));k=[s for s in d['jobs']['deploy']['steps'] if s.get('name')=='Wdrożenie strony'];sys.exit(0 if on=={'push':{'branches':['main']}} and len(k)==1 and k[0].get('uses')=='actions/deploy-pages@v5' and 'secrets.' not in t else 1)"`
- Plik ma dokładnie zadania `build` i `deploy`: `python3 -c "import yaml,sys;d=yaml.safe_load(open('context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml',encoding='utf-8'));sys.exit(0 if set(d['jobs'])=={'build','deploy'} else 1)"`
- Polecenie sprawdzające projektu przechodzi: `npm ci && npm run test:pliki`

---

## Phase 2: Sprawdzenia na żywo kroków 1, 2 i 4

**Criteria**: P1, P2, P4

### Overview

Trzy startery i ich linie w `CLAUDE.md`, żeby autopilot mógł sprawdzić kroki scenariusza przed scaleniem i po publikacji.

### Changes Required:

#### 1. Wspólne części starterów

**File**: `sprawdzenia/wspolne.mjs`

**Intent**: Jedno miejsce na to, co robią wszystkie trzy startery: adres bazowy z `NA_ZYWO_ADRES` (z `/` na końcu), uruchomienie `serwer.mjs` przed publikacją, wzory sekretów i zapis pliku wyniku.

**Contract**: eksporty: adres bazowy; uruchomienie serwera (gdy `NA_ZYWO_MIEJSCE` ≠ `po-publikacji`, czeka na linię `Strona:`); lista wzorów sekretów z nazwami; zapis wyniku JSON do `NA_ZYWO_WYNIK` z polami `wynik`, `powod`, `ustawienia: "docelowe"`, `atrapy: []`, `uslugi` (`[]` przed publikacją, `["luke-maestro.github.io"]` po niej), `stan_koncowy`, `dowod`, `sprzatanie: { usuniete: [], wynik: "nic nie tworzy" }`, po czym koniec procesu. Bez timeoutów, bez powłoki, bez zabijania procesów, bez pól `sciezka`, `miejsce`, `adres`.

#### 2. Starter kroku 1 (bezpieczeństwo)

**File**: `sprawdzenia/przejscie-bezpieczenstwo.mjs`

**Intent**: Sprawdza stan końcowy kroku 1: zapytania bez logowania o ścieżki ukryte dostają odmowę, a żadna odpowiedź nie ma sekretu.

**Contract**: pobiera stronę główną i `styl.css` (oba 200) oraz `.git/config`, `.claude/settings.json`, `.autopilot-local/` (każde ze statusem innym niż 200); w treści każdej odpowiedzi szuka wzorów sekretów i sprawdza, że strona nie ma `<form`, `<input`, `<textarea` ani `type="password"`. `przeszło` tylko, gdy wszystko się zgadza; `stan_koncowy` dosłownie z podpunktu kroku 1; `dowod`: statusy każdej ścieżki i liczba sprawdzonych odpowiedzi, bez ich treści.

#### 3. Starter kroku 2 (dane)

**File**: `sprawdzenia/przejscie-dane.mjs`

**Intent**: Sprawdza stan końcowy kroku 2: strona nie ma miejsca na dane, więc produkcja startuje bez danych i dane testowe nie mają którędy trafić na produkcję.

**Contract**: pobiera stronę główną (200) i sprawdza, że nie ma formularza, pól, skryptów (`<script`) i że jedynym zasobem, do którego się odwołuje (`href`/`src` poza kotwicami `#` i linkami `tel:`), jest `styl.css`, który odpowiada 200. `stan_koncowy` dosłownie z podpunktu kroku 2; `powod` mówi, że aplikacja nie ma danych testowych do przywrócenia, więc sprzątanie to `nic nie tworzy`; `dowod`: liczba formularzy, pól i skryptów (0) i lista zasobów strony.

#### 4. Starter kroku 4 (odłożone sprawy)

**File**: `sprawdzenia/przejscie-odlozone.mjs`

**Intent**: Sprawdza stan końcowy kroku 4: rejestr ograniczeń nie ma obowiązującego wpisu z `- Termin: przed produkcją` bez decyzji właściciela.

**Contract**: czyta `context/foundation/limitations.md` od pliku startera (w obu miejscach, bo rejestr nie jest publikowany; po publikacji niczego nie pobiera i ma `uslugi: []`), dzieli go na wpisy po nagłówkach `## D-` (z pominięciem bloków kodu w płotkach) i liczy wpis jako otwarty tylko, gdy jego pierwsza linia `- Status:` nie zaczyna się od `nieaktualne`, a jedna z linii `- Termin:` ma wartość dokładnie `przed produkcją` — jak `before_production` w `<factory>/scripts/autopilot.py:6469-6482` (poprawka z `reviews/plan-review.md` F1). `przeszło`, gdy otwartych jest 0; inaczej `nie przeszło` z numerami wpisów w `powod`. `stan_koncowy` dosłownie z podpunktu kroku 4; `dowod`: liczba wpisów rejestru i liczba otwartych.

#### 5. Linie sprawdzeń w CLAUDE.md

**File**: `CLAUDE.md`

**Intent**: Nowa sekcja `## Sprawdzenie na żywo` z trzema poleceniami, z których autopilot bierze startery; reszta pliku bez zmian.

**Contract**: sekcja po `## Uruchomienie lokalne`, przed `## Wdrożenie`, z liniami `- przejscie-bezpieczenstwo: `node sprawdzenia/przejscie-bezpieczenstwo.mjs``, `- przejscie-dane: `node sprawdzenia/przejscie-dane.mjs``, `- przejscie-odlozone: `node sprawdzenia/przejscie-odlozone.mjs``; bez linii `przejscie-kopia` i bez `- przygotowanie:`; `## Wdrożenie` bajt w bajt taka sama.

### Success Criteria:

#### Automated Verification:

- Startery mają poprawną składnię: `node --check sprawdzenia/wspolne.mjs && node --check sprawdzenia/przejscie-bezpieczenstwo.mjs && node --check sprawdzenia/przejscie-dane.mjs && node --check sprawdzenia/przejscie-odlozone.mjs`
- `CLAUDE.md` ma trzy linie sprawdzeń, bez linii `przejscie-kopia`: `node -e "const t=require('fs').readFileSync('CLAUDE.md','utf8');const ok=['bezpieczenstwo','dane','odlozone'].every(x=>t.includes('- przejscie-'+x+': `node sprawdzenia/przejscie-'+x+'.mjs`'));process.exit(ok&&t.includes('## Sprawdzenie na żywo')&&!t.includes('- przejscie-kopia')?0:1)"`
- Zmiana `CLAUDE.md` tylko dopisuje linie (więc `## Wdrożenie` jest bez zmian): `! git diff -U0 b86d41b -- CLAUDE.md | grep -q '^-[^-]'`
- Startery nie mają timeoutów, powłoki ani zabijania procesów: `! grep -nE 'timeout|AbortSignal|setTimeout|shell: *true|\.kill\(|setsid|nohup' sprawdzenia/*.mjs`
- Polecenie sprawdzające projektu przechodzi: `npm ci && npm run test:pliki`

---

## Phase 3: Zapis przejścia

**Criteria**: P1, P2, P3, P4, P5

### Overview

`przejscie.md` z czterema wynikami i dowodami, które autopilot czyta przy bramce „Wdrażamy”, i pełny zestaw testów projektu.

### Changes Required:

#### 1. Zapis czterech wyników

**File**: `context/changes/przejscie-20261201-1715/przejscie.md`

**Intent**: Cztery części z oceną całego zakresu przejścia, każda zakończona dokładnie jedną linią `- wynik: przeszło` z dowodem; bez znaczników szablonu Jekylla.

**Contract**:
- `## Bezpieczeństwo`: brak logowania, formularzy, skryptów i zasobów z zewnątrz (`index.html:7`), odmowa ścieżek ukrytych w `serwer.mjs:28-30` i w paczce Pages, brak sekretów (`.claude/guardrails.json`, `secret_allow` puste; `strona.yml` bez `secrets.`), sprawdzenie `przejscie-bezpieczenstwo`.
- `## Dane`: produkcja startuje bez danych — aplikacja nie trzyma danych, `przeniesienie: brak`, `porównanie: brak` w `## Wdrożenie`, więc porównania z liczbami wierszy nie ma; sprawdzenie `przejscie-dane`.
- `## Kopia i powrót`: `kopia: brak`, `przywrócenie: brak` (nie ma danych do kopii); droga powrotu do poprzedniej wersji: `cofnięcie: brak`, więc odwrócenie commita wysłane na `main` publikuje poprzednią wersję w 1–3 min (`infrastructure.md`, Rollback); `przejscie-kopia` dostaje od autopilota „nie dotyczy”.
- `## Odłożone sprawy`: rejestr bez wpisu `- Termin: przed produkcją` (D-001, D-002 bez tej linii), cztery sprawy kawałka `zajecia-dla-dzieci-i-karnet` każda jednym zdaniem, dlaczego nie dotyczy bezpieczeństwa; sprawdzenie `przejscie-odlozone`.

#### 2. Status zmiany

**File**: `context/changes/przejscie-20261201-1715/change.md`

**Intent**: Status `implemented` po zakończeniu faz (robi to krok implementacji, jak w każdej zmianie).

**Contract**: pole `status:` w nagłówku.

### Success Criteria:

#### Automated Verification:

- Każda z czterech części ma dokładnie jedną linię `- wynik: przeszło`: `python3 -c "import re,sys;t=open('context/changes/przejscie-20261201-1715/przejscie.md',encoding='utf-8').read();p=re.split(r'(?m)^## ',t)[1:];d={s.split(chr(10))[0].strip():[l for l in s.split(chr(10)) if l.strip().startswith('- wynik:')] for s in p};sys.exit(0 if all(len(d.get(k,[]))==1 and d[k][0].strip().startswith('- wynik: przeszło') for k in ('Bezpieczeństwo','Dane','Kopia i powrót','Odłożone sprawy')) else 1)"`
- Polecenie sprawdzające projektu przechodzi (także test znaczników szablonu dla `przejscie.md`): `npm ci && npm run test:pliki`
- Pełny zestaw testów projektu przechodzi: `npm run test:przegladarka`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

- **PC1 (Phase 2)**: Row 2.5 proven by node --test testy/pliki/pliki.test.mjs (the whole test file behind npm run test:pliki) instead of npm ci && npm run test:pliki
  - **Why**: the autopilot hook testy_raz.py refuses a second full-suite run in one step (it ran in Phase 1 gate (a)); package.json and package-lock.json are unchanged, so npm ci adds nothing; the full suite runs in the gate before the merge
  - **Criteria**: P1, P2, P4
  - **Files**: `testy/pliki/pliki.test.mjs`
- **PC2 (Phase 3)**: Row 3.2 proven by node --test testy/pliki/pliki.test.mjs (the whole test file behind npm run test:pliki, run with przejscie.md staged so git ls-files covers it) instead of npm ci && npm run test:pliki
  - **Why**: the autopilot hook testy_raz.py refused npm ci && npm run test:pliki in this step (the full suite already ran in this session); package.json and package-lock.json are unchanged since HEAD, so npm ci adds nothing; the full suite runs in the gate before the merge
  - **Criteria**: P1, P2, P3, P4
  - **Files**: `testy/pliki/pliki.test.mjs`

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles. See `references/progress-format.md`.

### Phase 1: Plik publikacji strony

#### Automated

- [x] 1.1 Plik ma jedyny wyzwalacz push na main, krok Wdrożenie strony z deploy-pages@v5 i żadnego secrets. — 18a0381
- [x] 1.2 Plik ma dokładnie zadania build i deploy — 18a0381
- [x] 1.3 Polecenie sprawdzające projektu przechodzi — 18a0381

### Phase 2: Sprawdzenia na żywo kroków 1, 2 i 4

#### Automated

- [x] 2.1 Startery mają poprawną składnię — 57067d9
- [x] 2.2 CLAUDE.md ma trzy linie sprawdzeń, bez linii przejscie-kopia — 57067d9
- [x] 2.3 Zmiana CLAUDE.md tylko dopisuje linie — 57067d9
- [x] 2.4 Startery nie mają timeoutów, powłoki ani zabijania procesów — 57067d9
- [x] 2.5 Polecenie sprawdzające projektu przechodzi — 57067d9

### Phase 3: Zapis przejścia

#### Automated

- [x] 3.1 Każda z czterech części ma dokładnie jedną linię wynik: przeszło — 8f5cf2c
- [x] 3.2 Polecenie sprawdzające projektu przechodzi — 8f5cf2c
- [x] 3.3 Pełny zestaw testów projektu przechodzi — 8f5cf2c
