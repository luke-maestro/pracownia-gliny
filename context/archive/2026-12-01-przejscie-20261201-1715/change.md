---
change_id: przejscie-20261201-1715
title: Przejście na produkcję
status: archived
created: 2026-12-01
updated: 2026-12-01
archived_at: 2026-12-01T17:57:11Z
---

## Notes

**Problem.** Wersja próbna ma to, czego nie ma na produkcji (cała aplikacja w commicie 46ec536 (pierwsze wejście)), a ocena ryzyka przejścia dała: **Ryzyko.** Niskie. Żaden warunek z risk.md nie zachodzi dla całej aplikacji z commitu 46ec536: to statyczna strona (index.html, styl.css) bez danych do migracji, logowania, płatności, uprawnień, formularzy, usług z zewnątrz i publicznego API (serwer.mjs tylko lokalnie na 127.0.0.1, @playwright/test wyłącznie w testach z --network none), jej treść i wygląd pokrywają testy w przeglądarce, serwer.mjs testy plików, hooki .claude/ są kopiami testowanymi w Factory, a treść (zajęcia dla dzieci, karnet) stoi w PRD jako prośba właściciela.. Zanim to pójdzie na produkcję, przechodzi pełną drogą.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Wersja próbna ma to, czego nie ma na produkcji | Zakres przejścia nie przeszedł pełnej drogi przed produkcją | cała aplikacja w commicie 46ec536 (pierwsze wejście) | krok 1, krok 2, krok 3, krok 4, P5 |

**Oczekiwany efekt.** Wszystko, czego nie ma na produkcji, przeszło pełną drogę (badanie, przegląd planu, przegląd kodu), a context/changes/przejscie-20261201-1715/przejscie.md ma cztery części (`## Bezpieczeństwo`, `## Dane`, `## Kopia i powrót`, `## Odłożone sprawy`), każdą z linią `- wynik: przeszło` i dowodem.

**Scenariusz człowieka.**
1. Właściciel mówi „Wdrażamy”, a aplikacja nie pokazuje danych właściciela ani sekretów nikomu bez logowania i bez uprawnień.
   - Sprawdzenie: przejscie-bezpieczenstwo · stan końcowy: zapytanie bez logowania i bez uprawnień o chronione dane dostaje odmowę, a żadna odpowiedź nie ma sekretu · sprzątanie: brak, sprawdzenie tylko czyta
2. Na produkcji produkcja startuje bez danych: dane testowe wersji próbnej nie trafiają na produkcję.
   - Sprawdzenie: przejscie-dane · stan końcowy: produkcja startuje bez danych: dane testowe wersji próbnej nie trafiają na produkcję · sprzątanie: przywraca dane testowe wersji próbnej sprzed próby
3. Jest kopia danych sprzed wdrożenia i droga powrotu do poprzedniej wersji z tymi danymi.
   - Sprawdzenie: przejscie-kopia · stan końcowy: na danych testowych wersji próbnej kopia tym samym sposobem co pole `kopia:` w ## Wdrożenie powstaje po stronie, na której działa aplikacja, a sposób z pola `przywrócenie:` ją odtwarza · sprzątanie: usuwa tę kopię testową
4. Odłożone sprawy „przed produkcją” są zamknięte albo przyjęte przez właściciela.
   - Odłożone przez kawałki próbne z wyjątkiem ryzyka (**Czego nie robimy.** ich intencji):
     - context/archive/2026-12-01-zajecia-dla-dzieci-i-karnet: Nie dodajemy zapisów przez stronę, formularza ani płatności za karnet; zapisy zostają telefoniczne. Czego nie będzie: karnetu nie da się kupić na stronie, tylko zapytać o niego telefonicznie.
     - context/archive/2026-12-01-zajecia-dla-dzieci-i-karnet: Nie opisujemy, na które zajęcia jest karnet ani jak długo jest ważny, bo właściciel tego nie podał. Czego nie będzie: odwiedzający zobaczy tylko „Karnet na 4 zajęcia: 400 zł.” i o szczegóły zapyta telefonicznie.
     - context/archive/2026-12-01-zajecia-dla-dzieci-i-karnet: Nie zmieniamy wyglądu strony ani styl.css i nie dodajemy osobnej sekcji dla dzieci.
     - context/archive/2026-12-01-zajecia-dla-dzieci-i-karnet: Nie zmieniamy sposobu publikacji.
   - Każda z tych spraw, która dotyczy bezpieczeństwa (logowanie, uprawnienia, sekrety, dane, płatności, wysyłka danych), jest poprawiona w tej zmianie albo ma obowiązujący wpis w context/foundation/limitations.md z `- Co odłożone:`, `- Kategoria:` i `- Termin: przed produkcją`; inne zostają poza przejściem.
   - Sprawdzenie: przejscie-odlozone · stan końcowy: rejestr ograniczeń nie ma obowiązującego wpisu z `- Termin: przed produkcją` bez decyzji właściciela · sprzątanie: brak, sprawdzenie tylko czyta

**Kogo dotyczy.** właściciela aplikacji i każdego, kto zobaczy ją na produkcji.

**Ograniczenia.** Dane klientów nie wchodzą do kontekstu modelu: porównanie danych wypisuje tylko liczby wierszy i sumy kontrolne. Polecenia z ## Wdrożenie uruchamia tylko autopilot. Audyt zależności Pythona (także sprawa „audyt zależności nie był uruchomiony”) robi pip-audit Factory: `python3 <factory>/scripts/pip_audit.py -r <plik requirements> --format json`, instalowany przez Factory bez roota poza projektem, tylko po zgodzie właściciela na wysyłkę nazw i wersji pakietów do bazy luk; kod 3 (nie da się go zainstalować) to pytanie do właściciela jego językiem, z jedną rekomendacją. Żadnej kopii prawdziwych danych na serwerze Factory ani w folderze projektu: kopia powstaje po stronie produkcji, z ograniczonym dostępem.

**Czego nie robimy.** Nowych funkcji aplikacji: zmiana przejścia tylko sprawdza i poprawia to, co idzie na produkcję.

**Decyzje z góry.** Zakres przejścia to linia niżej; przegląd kodu obejmuje cały ten zakres, a nie tylko commity tej zmiany. Każda z czterech części przejscie.md kończy się linią `- wynik: przeszło` albo `- wynik: nie przeszło` z dowodem; część bez wyniku zatrzyma publikację. Każde sprawdzenie ze scenariusza dostaje polecenie w ## Sprawdzenie na żywo w CLAUDE.md (źródło: autopilot).

**Przejście.** pierwsze-wejście..46ec53615d56fe6a4ffd10748452fd06705d8120

**Kryteria akceptacji.**

- **P1.** Bezpieczeństwo logowania, uprawnień i sekretów całego zakresu przejścia jest sprawdzone, nie ma otwartej sprawy bezpieczeństwa, a `## Bezpieczeństwo` w przejscie.md ma `- wynik: przeszło`.
  - Sprawdzenie: weryfikator — przegląd kodu z pełnym sprawdzeniem bezpieczeństwa zakresu i część `## Bezpieczeństwo`
- **P2.** Produkcja startuje bez danych: dane testowe wersji próbnej nie trafiają na produkcję; ## Wdrożenie w CLAUDE.md ma pola `- przeniesienie:` i `- porównanie:` (polecenie albo `brak`, gdy układ danych się nie zmienia), a porównanie wypisuje tylko linie `<nazwa> <liczba wierszy> <suma kontrolna>`; `## Dane` w przejscie.md ma `- wynik: przeszło` z liczbami wierszy i sumami kontrolnymi albo z tym, że produkcja startuje bez danych.
  - Sprawdzenie: weryfikator — część `## Dane` z wynikiem porównania bez treści wierszy
- **P3.** ## Wdrożenie w CLAUDE.md ma pola `- kopia:` i `- przywrócenie:` (polecenie, które robi i odtwarza kopię po stronie produkcji z ograniczonym dostępem, poza serwerem Factory i folderem projektu, albo `brak` bez danych), a `## Kopia i powrót` w przejscie.md ma `- wynik: przeszło` z drogą powrotu do poprzedniej wersji z tymi danymi.
  - Sprawdzenie: weryfikator — pola kopii i przywrócenia w ## Wdrożenie i część `## Kopia i powrót`
- **P4.** Odłożone sprawy „przed produkcją” z context/foundation/limitations.md są zamknięte albo czekają na decyzję właściciela, a `## Odłożone sprawy` w przejscie.md ma `- wynik: przeszło`.
  - Sprawdzenie: weryfikator — część `## Odłożone sprawy` i wpisy rejestru z `- Termin: przed produkcją`; każda sprawa bezpieczeństwa z listy odłożonych przez kawałki próbne (scenariusz, krok 4) jest poprawiona albo ma taki wpis
- **P5.** Każda uwaga przeglądu planu i kodu, która blokuje produkcję, jest poprawiona w tej zmianie.
  - Sprawdzenie: weryfikator — raporty przeglądów w reviews/ i ich decyzje

**Ryzyko.** Wysokie. Żaden warunek z risk.md nie zachodzi dla całej aplikacji z commitu 46ec536: to statyczna strona (index.html, styl.css) bez danych do migracji, logowania, płatności, uprawnień, formularzy, usług z zewnątrz i publicznego API (serwer.mjs tylko lokalnie na 127.0.0.1, @playwright/test wyłącznie w testach z --network none), jej treść i wygląd pokrywają testy w przeglądarce, serwer.mjs testy plików, hooki .claude/ są kopiami testowanymi w Factory, a treść (zajęcia dla dzieci, karnet) stoi w PRD jako prośba właściciela; pierwsze wejście dodaje też usługę zewnętrzną: hosting i wdrożenie (warunek 3).

**Zgodność z piramidą.**
- Po co: przejście wersji próbnej na produkcję z pełną drogą (`context/foundation/prd.md`).
- Zakłady: wzmacnia bezpieczeństwo i dane właściciela; nic nie łamie.
- Granice:
  - Instalacja: nic
  - Pieniądze: płatny hosting i konto w usłudze tylko po pytaniu z bramek
  - Dane: kopia po stronie produkcji przed wdrożeniem, porównanie bez treści wierszy
  - Terminal człowieka: logowania narzędzi wdrożenia z pytania o dostępy
  - Nieodwracalne przed akceptacją: nic, publikacja dopiero po czterech wynikach
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) publikacja bez pełnej drogi — ryzyko wysokie idzie do ludzi; (b) osobna zmiana na każdy wynik — cztery wyniki dotyczą tego samego zakresu
- Najbliżej konfliktu: brak, zmiana nie dodaje funkcji.

## Pytania do człowieka

- rodzaj: inne · krok: dostępy · pytanie: konta, logowania i zgody na wdrożenie: Opis: strona zostaje na GitHub Pages pod https://luke-maestro.github.io/pracownia-gliny/ (0 zł, bez nowych kont, logowań, sekretów i wysyłki danych); publikuje ją plik .github/workflows/strona.yml tylko po wysłaniu main; jednorazowe przełączenie źródła publikacji GitHub Pages na „GitHub Actions” robi Maestro kluczem właściciela (ważnym najwyżej 1 dzień) tuż przed „Wdrażamy”; sekcja ## Wdrożenie w CLAUDE.md z cofnięcie: brak (błędna wersja zostaje online do naprawy). Rekomendacja: zgoda na wszystkie sześć części, przełączenie przez Maestro. Pytanie: Czy zgadzasz się na tę publikację: ten sam publiczny adres, plik strona.yml, sekcja ## Wdrożenie jak wyżej, bez automatycznego cofnięcia, a ustawienie GitHub Pages przełącza Maestro tuż przed „Wdrażamy”? (odpowiedź człowieka: „Tak, zgadzam się na publikację przez Factory”) · rekomendacja: zgoda na wszystkie sześć części, przełączenie przez Maestro · wybór: rekomendacja · rozstrzygnął: człowiek · granica: brak wiersza tabeli granic w wiadomości Maestro
- rodzaj: inne · krok: plan · pytanie: co starter przejscie-bezpieczenstwo uznaje za chronione dane przed publikacją (serwer.mjs podaje cały nieukryty katalog) i po niej (paczka z dwoma plikami) · rekomendacja: ścieżki ukryte (.git/config, .claude/settings.json, .autopilot-local/) dostają odmowę, a żadna pobrana odpowiedź nie ma wzoru sekretu, bez zakładania 404 dla CLAUDE.md przed publikacją · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: plan · pytanie: czy wersje akcji w strona.yml (checkout@v7, upload-pages-artifact@v5, deploy-pages@v5) są aktualne · rekomendacja: zostawić te wersje główne, potwierdzone odczytem najnowszych wydań 2026-12-01 (v7.0.1, v5.0.0, v5.0.1), bez configure-pages · wybór: rekomendacja · rozstrzygnął: agent

## Interwencje

## Wymaga Twojej decyzji

## Zgody

- czas: 2026-12-01 17:17 · kto: człowiek · zgoda: plik .github/workflows/strona.yml · czego dotyczy: publikacja strony na GitHub Pages tylko po wysłaniu main (przejscie-20261201-1715) · odpowiedź: „Tak, zgadzam się na publikację przez Factory”
- czas: 2026-12-01 17:17 · kto: człowiek · zgoda: upublicznienie · czego dotyczy: publiczny adres https://luke-maestro.github.io/pracownia-gliny/ (przejscie-20261201-1715) · odpowiedź: „Tak, zgadzam się na publikację przez Factory”

## Decyzje triage

### context/changes/przejscie-20261201-1715/reviews/plan-review.md

- F1 — Starter `przejscie-odlozone` liczy otwarte wpisy inaczej niż bramka autopilota (WARNING, Phase 2 — #### 4. Starter kroku 4): AUTO-FIX (normalne używanie): Starter liczy jako otwarty także wpis ze statusem `nieaktualne`, a to inny stan końcowy niż w kroku 4 scenariusza („obowiązującego wpisu”, `change.md:34`). Zamknięcie wpisu z `- Termin: przed produkcją` przez zmianę jego statusu to zwykła praca z rejestrem, więc sprawdzenie odmówiłoby wtedy przejścia, choć bramka autopilota je przepuszcza. · commit 23aff7b
- F2 — Sprzątanie `przejscie-dane` różni się od tekstu scenariusza (OBSERVATION, Phase 2 — #### 3. Starter kroku 2; Phase 3 — `## Dane`): AUTO-SKIP (styl): To tylko opis: walidator wyniku nie porównuje pola `sprzatanie` z tekstem scenariusza, a plan już wyjaśnia w `powod`, że aplikacja nie ma danych testowych do przywrócenia.
- F3 — Zadanie `build` w `strona.yml` dostaje domyślne uprawnienia tokenu repozytorium (OBSERVATION, Phase 1 — #### 1. Workflow GitHub Pages): AUTO-FIX (bezpieczeństwo B): Zabezpieczyłem uprawnienia tokenu w zadaniu `build` pliku `strona.yml`, stosując jawne `permissions: contents: read` na poziomie workflow według GitHub Docs („Controlling permissions for GITHUB_TOKEN”), przy czym zadanie `deploy` zostaje ze swoimi uprawnieniami, a zmiana mieści się w zgodzie na plik `.github/workflows/strona.yml` z `## Zgody`. · commit 23aff7b
- F4 — Polecenie 2.4 złapie słowo „timeoutów” w komentarzu startera (OBSERVATION, Phase 2 — Success Criteria 2.4): AUTO-SKIP (przypadek szczególny): Kryterium 2.4 zawiedzie tylko wtedy, gdy implementujący sam wpisze słowo „timeout” w komentarzu. Tego przypadku nie ma w scenariuszu ani w kryteriach. Zmiana nie ma „Chroni przed”, więc przyjąłem model „przypadkowy błąd agenta, nie celowe obejście”, a taki błąd od razu pokaże niezaliczone polecenie kryterium.

### context/changes/przejscie-20261201-1715/reviews/impl-review.md

- F1 — Startery po publikacji nie zapisują pola `odpowiedz` (OBSERVATION, sprawdzenia/wspolne.mjs:57-85): AUTO-SKIP (przypadek szczególny): Pole `odpowiedz` jest w autopilocie opcjonalne (`cause_kind` bez niego daje przyczynę w kodzie, jak przed wprowadzeniem pola), a jego brak zmienia coś tylko wtedy, gdy po publikacji GitHub Pages odpowie 429/5xx albo zabraknie połączenia; tego nie ma w scenariuszu, w kryteriach ani w „Chroni przed” (zmiana nie ma modelu zagrożenia, więc przyjąłem „przypadkowy błąd agenta, nie celowe obejście”), a przy zwykłym działaniu strony starter daje poprawny wynik.
- F2 — Krok checkout w `strona.yml` zostawia token na maszynie zadania (OBSERVATION, context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml:19): AUTO-FIX (bezpieczeństwo B): Zabezpieczyłem token repozytorium w zadaniu `build` pliku `strona.yml`, stosując `with: persist-credentials: false` w kroku checkout według README actions/checkout (input `persist-credentials`) i GitHub Docs „Security hardening for GitHub Actions”; zmiana mieści się w zgodzie na plik `.github/workflows/strona.yml` z `## Zgody` i nie zmienia pól `## Wdrożenie`. · commit fd384c4

## Zatrzymania autopilota

- czas: 2026-12-01 17:38 · krok: implement · powód: odmowa uprawnień: Bash: (npm ci && npm run test:pliki) > /tmp/p2-verify.log 2>&1; echo "EXIT $?"; tail -15 /tmp/p2-verify.log; Bash: npm ci && npm run test:pliki · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-01 17:44 · krok: impl-review · powód: odmowa uprawnień: Bash: cat -n sprawdzenia/wspolne.mjs && cat -n context/changes/przejscie-20261201-1715/chronione/.github/workflows/strona.yml && git diff --stat 62efbcb^ HEAD && sed -n '/## Ścieżki/,/^## [^Ś]/p' /usr/local/lib/factory/docs/zgoda-czlowieka.md | head -40; Bash: npm run test:przegla… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-01 17:44 · krok: przygotowanie-wdrozenia · powód: sprawdzenie na żywo w wersji próbnej nie ruszyło: ## Uruchomienie lokalne w CLAUDE.md nie ma linii „- dane testowe: <plik w repo albo nazwa dostępu>; zmienna: <NAZWA>”, a projekt jest przejęty, więc nie wiadomo, skąd wersja próbna ma dane testowe, i nie rusza, żeby nie dotknąć prawdziwych danych; d… · zrobiono: — · skutek: —
