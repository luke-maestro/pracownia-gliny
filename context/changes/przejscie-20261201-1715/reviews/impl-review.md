<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Przejście na produkcję — plan implementacji

- **Plan**: context/changes/przejscie-20261201-1715/plan.md
- **Scope**: Phase 1–3 of 3 (commity zmiany `62efbcb^..HEAD` i cały zakres przejścia `pierwsze-wejście..46ec536`: całe drzewo aplikacji w commicie 46ec536)
- **Date**: 2026-12-01
- **Verdict**: APPROVED
- **Findings**: 0 critical, 0 warnings, 2 observations

## Punkty przeglądu z polecenia

- **(1) Sekrety w CI** — przechodzi: `context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml` nie ma żadnego `secrets.`; `permissions: contents: read` na poziomie workflow (`strona.yml:7`), a `pages: write` i `id-token: write` ma tylko zadanie `deploy` (`strona.yml:30`) z krokiem `Wdrożenie strony` (`actions/deploy-pages@v5`, `strona.yml:40`) — narzędzie z pola „narzędzia z sekretami” w `## Wdrożenie` (`CLAUDE.md`) i z `context/foundation/infrastructure.md`. Uwaga utwardzająca o tokenie w kroku checkout: F2.
- **(2) Migracje bazy** — nie dotyczy: gałąź nie dodaje migracji, bazy ani schematu.
- **(3) Pełne sprawdzenie bezpieczeństwa przejścia** — przechodzi, bez otwartej sprawy bezpieczeństwa (brak sprawy A): `index.html` bez formularzy, pól, skryptów i zasobów z zewnątrz; `serwer.mjs` słucha tylko na 127.0.0.1 i odmawia ścieżek ukrytych i spoza repozytorium (`serwer.mjs:28-29`); publikowane są tylko `index.html` i `styl.css` (`strona.yml:21`); przeszukanie wzorów sekretów (klucze prywatne, AWS, `sk-`, `ghp_`, `github_pat_`, `xox*`, `AIza`, przypisania `password`/`token`/`api_key`) na 46ec536 i HEAD nic nie znalazło; hooki `.claude/hooks/guardrails/` są bajt w bajt kopiami z Factory.

## Wyniki sprawdzeń

- 1.1 `python3 -c "…on=={'push':{'branches':['main']}}…"` → exit 0 (uruchomione; RAN: brak wpisu na drzewie HEAD)
- 1.2 `python3 -c "…set(d['jobs'])=={'build','deploy'}…"` → exit 0 (uruchomione; RAN: jak wyżej)
- 1.3 / 2.5 / 3.2 `npm ci && npm run test:pliki` → exit 0, fail 0 (uruchomione; RAN: brak wpisu na drzewie HEAD)
- 2.1 `node --check sprawdzenia/*.mjs` (4 pliki) → przyjęte z O5 (runs/2026-12-01-173043-goal-implement.md), commit 57067d9
- 2.2 linie sprawdzeń w `CLAUDE.md` → exit 0
- 2.3 `! git diff -U0 b86d41b -- CLAUDE.md | grep -q '^-[^-]'` → exit 0
- 2.4 brak timeoutów, powłoki i zabijania procesów → exit 0
- 3.1 cztery części `przejscie.md` z jedną linią `- wynik: przeszło` → exit 0
- 3.3 `npm run test:przegladarka` → przyjęte z O13 (runs/2026-12-01-173043-goal-implement.md), commit 8f5cf2c

Kryteria akceptacji P1–P5 (weryfikator): spełnione — P1: punkt (3) wyżej i `przejscie.md:12`; P2: `przeniesienie: brak`, `porównanie: brak` w `## Wdrożenie` i `przejscie.md:19`; P3: `kopia: brak`, `przywrócenie: brak` i `przejscie.md:25`; P4: `context/foundation/limitations.md` (D-001, D-002) bez `- Termin: przed produkcją` i `przejscie.md:36`; P5: `reviews/plan-review.md` (SOUND) z F1 i F3 poprawionymi w 23aff7b, a ten przegląd nie ma uwagi blokującej produkcję.

## Findings

### F1 — Startery po publikacji nie zapisują pola `odpowiedz`

- **Severity**: 👁 OBSERVATION
- **Location**: sprawdzenia/wspolne.mjs:57-85
- **Detail**: Po publikacji startery wpisują `luke-maestro.github.io` do `uslugi`, ale nigdy nie zapisują pola `odpowiedz`, którego `<factory>/skills/intent/references/starter-na-zywo.md:38` oczekuje, gdy krok rozmawia z usługą z zewnątrz (`sprawdzenia/przejscie-bezpieczenstwo.mjs:19`, `sprawdzenia/przejscie-dane.mjs:13,29`). Gdy GitHub Pages odpowie 503 albo `fetch` rzuci błąd połączenia, wynik `nie przeszło` bez `odpowiedz` autopilot (`cause_kind`, `autopilot.py:11978`) zaliczy do przyczyny w kodzie, a nie w usłudze. Wynik w zwykłym działaniu strony jest poprawny.
- **Fix**: W gałęzi po publikacji zapisać status i treść ostatniej odpowiedzi (albo `status: null` przy błędzie połączenia) jako `odpowiedz: {status, tresc}`.
- **Decision**: AUTO-SKIP (przypadek szczególny): Pole `odpowiedz` jest w autopilocie opcjonalne (`cause_kind` bez niego daje przyczynę w kodzie, jak przed wprowadzeniem pola), a jego brak zmienia coś tylko wtedy, gdy po publikacji GitHub Pages odpowie 429/5xx albo zabraknie połączenia; tego nie ma w scenariuszu, w kryteriach ani w „Chroni przed” (zmiana nie ma modelu zagrożenia, więc przyjąłem „przypadkowy błąd agenta, nie celowe obejście”), a przy zwykłym działaniu strony starter daje poprawny wynik.

### F2 — Krok checkout w `strona.yml` zostawia token na maszynie zadania

- **Severity**: 👁 OBSERVATION
- **Location**: context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml:19
- **Detail**: `actions/checkout@v7` domyślnie zapisuje `GITHUB_TOKEN` (tylko do odczytu, `permissions: contents: read`) w konfiguracji git na maszynie zadania `build` na czas kolejnych kroków. Nie wycieka: paczka publikacji to tylko `_site` z `index.html` i `styl.css` (`strona.yml:21`), a krok checkout nie jest narzędziem wdrożenia. Akcje są przypięte wersją główną, nie SHA — to świadoma decyzja planu i `infrastructure.md`.
- **Source**: actions/checkout README — input `persist-credentials`; GitHub Docs, „Security hardening for GitHub Actions”. Gdy kolejne kroki nie używają gita z tokenem, ustawić `persist-credentials: false`, żeby token nie zostawał na maszynie.
- **Fix**: Dodać do kroku checkout `with: persist-credentials: false`.
- **Decision**: AUTO-FIX (bezpieczeństwo B): Zabezpieczyłem token repozytorium w zadaniu `build` pliku `strona.yml`, stosując `with: persist-credentials: false` w kroku checkout według README actions/checkout (input `persist-credentials`) i GitHub Docs „Security hardening for GitHub Actions”; zmiana mieści się w zgodzie na plik `.github/workflows/strona.yml` z `## Zgody` i nie zmienia pól `## Wdrożenie`.
