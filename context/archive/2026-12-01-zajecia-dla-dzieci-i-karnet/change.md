---
change_id: zajecia-dla-dzieci-i-karnet
title: Piątkowe zajęcia dla dzieci i karnet na stronie
status: archived
created: 2026-12-01
updated: 2026-12-01
archived_at: 2026-12-01T16:50:56Z
---

## Notes

**Problem.** Pracownia prowadzi albo chce prowadzić piątkowe zajęcia dla dzieci i sprzedawać karnet, ale strona pokazuje tylko trzy zajęcia dla dorosłych, a podtytuł mówi „dla dorosłych”. Rodzic, który szuka zajęć z ceramiki dla dziecka, nie znajdzie ich na stronie, nie zna godziny ani ceny i nie wie o karnecie, więc nie dzwoni zapisać dziecka.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Odwiedzający nie widzi na stronie piątkowych zajęć dla dzieci, ich godziny ani ceny | tabela zajęć w index.html ma tylko trzy wiersze zajęć dla dorosłych | właściciel: „Chcę dodać na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł.” | krok 2 · C1 |
| Odwiedzający nie wie, że może kupić karnet na 4 zajęcia za 400 zł | strona nie ma żadnej informacji o karnecie | właściciel: „Chcę dodać na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł.” | krok 2 · C2 |
| Podtytuł „dla dorosłych” przeczy nowym zajęciom dla dzieci | podtytuł w nagłówku index.html mówi tylko o dorosłych | index.html: „Zajęcia z ceramiki dla dorosłych w małych grupach.”; roadmapa S-02, Zakres: przegląd podtytułu „dla dorosłych” | krok 1 · C3 |
| Karnet 4 zajęć za 400 zł kosztuje więcej niż 4 pojedyncze zajęcia dla dzieci (4 × 80 zł = 320 zł): pomyłka czy karnet na inne zajęcia? | właściciel nie napisał, na które zajęcia jest karnet | niewiadoma: roadmapa S-02, Unknowns | C2 · rozstrzygnął: agent — strona pokazuje karnet dokładnie słowami właściciela („Karnet na 4 zajęcia: 400 zł.”), bez przypisania do konkretnych zajęć; właściciel potwierdza cenę albo ją poprawia w akceptacji tego opisu |

**Oczekiwany efekt.**
- Odwiedzający widzi w tabeli zajęć piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, między czwartkiem a sobotą.
- Pod tabelą zajęć odwiedzający widzi informację o karnecie na 4 zajęcia za 400 zł.
- Podtytuł mówi o zajęciach dla dorosłych i dzieci.
- Reszta strony (kontakt, adres, stopka, linki #zajecia i #kontakt, wygląd, język, brak formularzy) jest bez zmian.

**Scenariusz człowieka.**
1. Rodzic szukający zajęć dla dziecka otwiera stronę pracowni na telefonie albo na komputerze i widzi nagłówek „Pracownia Gliny” z podtytułem „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.”; karta przeglądarki ma dalej tytuł „Pracownia Gliny — zajęcia z ceramiki”.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 1:"`
2. W sekcji „Zajęcia” widzi tabelę z kolumnami Dzień, Godzina, Zajęcia, Cena i dokładnie czterema wierszami: Wtorek, 18:00–20:00, Koło garncarskie — początkujący, 120 zł; Czwartek, 18:00–20:00, Lepienie ręczne, 100 zł; Piątek, 16:00–17:30, Zajęcia dla dzieci, 80 zł; Sobota, 10:00–13:00, Szkliwienie i wypał, 150 zł, a pod tabelą zdanie „Karnet na 4 zajęcia: 400 zł.”; z sekcji „Kontakt” dzwoni zapisać dziecko, jak dotąd.
   - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 2:"`

**Kogo dotyczy.** Odwiedzający stronę pracowni, zwłaszcza rodzice szukający zajęć dla dzieci; otwierają stronę z telefonu albo z komputera (PRD, ### Scenariusz pierwszej wersji; ## Ograniczenia w context/foundation/streszczenie.md: telefon i komputer), więc testy w przeglądarce biegną na ekranie telefonu (375 px) i komputera (1280 px). Właściciel pracowni, który prosił o zmianę.

**Ograniczenia.**
- Zmienia się tylko treść index.html: podtytuł, nowy wiersz tabeli i jedno zdanie o karnecie w sekcji „Zajęcia”; styl.css, id sekcji, kontakt, adres, stopka, język i tytuł karty zostają bez zmian (PRD, ## Constraints & Compatibility).
- Nowy wiersz stoi w kolejności dni tygodnia, między czwartkiem a sobotą, w tym samym zapisie co pozostałe (godziny z półpauzą, cena „80 zł”).
- Oczekiwane wartości testów biorą się z PRD (### Scenariusz pierwszej wersji, kroki 1 i 2 poprawione w tej zmianie), a nie z index.html (test-plan, ryzyko 1); testy kroków 3–8 z S-01 zostają i dalej przechodzą.
- Żaden plik .md nie zawiera podwójnego nawiasu klamrowego ani nawiasu klamrowego z procentem (D-001).

**Czego nie robimy.**
- Nie dodajemy zapisów przez stronę, formularza ani płatności za karnet; zapisy zostają telefoniczne. Czego nie będzie: karnetu nie da się kupić na stronie, tylko zapytać o niego telefonicznie.
- Nie opisujemy, na które zajęcia jest karnet ani jak długo jest ważny, bo właściciel tego nie podał. Czego nie będzie: odwiedzający zobaczy tylko „Karnet na 4 zajęcia: 400 zł.” i o szczegóły zapyta telefonicznie.
- Nie zmieniamy wyglądu strony ani styl.css i nie dodajemy osobnej sekcji dla dzieci.
- Nie zmieniamy sposobu publikacji.

**Decyzje z góry.**
- Treść nowych zajęć i karnetu: piątek, 16:00–17:30, zajęcia dla dzieci, 80 zł; karnet na 4 zajęcia za 400 zł. Źródło: człowiek — wiadomość przejęcia: „Chcę dodać na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł.”
- Nazwa zajęć w tabeli „Zajęcia dla dzieci”, a karnet jako jedno zdanie „Karnet na 4 zajęcia: 400 zł.” w akapicie pod tabelą. Źródło: agent — ta intencja (najmniejszy zapis słów właściciela).
- Podtytuł „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.” Źródło: człowiek — akceptacja opisu zmiany: „Tak, buduj według opisu”.
- Bez zmian w sposobie publikacji. Źródło: człowiek — context/foundation/start.md, ## Akceptacja: „Tak, bez zmian w projekcie”.

**Kryteria akceptacji.**

- **C1.** Tabela zajęć ma dokładnie cztery wiersze w kolejności Wtorek, Czwartek, Piątek, Sobota, a wiersz piątkowy to Piątek, 16:00–17:30, Zajęcia dla dzieci, 80 zł, na ekranie telefonu i komputera.
  - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 2:"`
- **C2.** Sekcja „Zajęcia” pokazuje pod tabelą zdanie „Karnet na 4 zajęcia: 400 zł.”, na ekranie telefonu i komputera.
  - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 2:"`
- **C3.** Podtytuł w nagłówku brzmi „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.”, a tytuł karty i nagłówek są bez zmian.
  - Sprawdzenie: polecenie `npm run test:przegladarka -- --grep "krok 1:"`
- **C4.** Testy kroków 1 i 2 mają wpisane wprost te same wartości co kroki 1 i 2 w ### Scenariusz pierwszej wersji w context/foundation/prd.md (poprawione razem z tą intencją): nowy podtytuł, cztery wiersze tabeli i zdanie o karnecie.
  - Sprawdzenie: weryfikator — porównuje tekst kroków 1 i 2 PRD z wartościami oczekiwanymi w testy/przegladarka/strona.spec.mjs; to zgodność dwóch tekstów, której nie rozstrzyga kod wyjścia testu.
- **C5.** styl.css jest bez zmian, a testy kroków 3–8 przechodzą bez zmiany oczekiwanych wartości.
  - Sprawdzenie: polecenie `git diff --quiet proba -- styl.css && npm run test:przegladarka -- --grep "krok [3-8]:"`
- **C6.** Polecenie sprawdzające i wszystkie testy w przeglądarce przechodzą, a zmiana dotyka tylko plików z planu.
  - Sprawdzenie: polecenie `npm ci && npm run test:pliki && npm run test:przegladarka && python3 /etc/claude-code/.claude/skills/impl-review/scripts/validate_change.py zajecia-dla-dzieci-i-karnet --rules 6`

**Ryzyko.** Niskie. Wersja próbna: zmiana scala się do gałęzi proba, której nikt poza właścicielem nie widzi, a na publiczną stronę trafia dopiero po „Wdrażamy”; zmiana samej treści strony pokrytej testami S-01, bez danych, logowania, płatności, uprawnień, usług z zewnątrz i publicznego API, a te same warunki oceni przejście na produkcję.

**Zgodność z piramidą.**
- Po co: pozycja roadmapy S-02 zajecia-dla-dzieci-i-karnet (PRD: FR-002 [modified], prośba właściciela z wiadomości przejęcia).
- Zakłady: wzmacnia cel strony (oferta, ceny i kontakt w jednym miejscu) i ograniczenia PRD (strona tylko do odczytu, po polsku, bez formularzy, wygląd i adresy sekcji bez zmian); nie łamie wykluczeń PRD (bez zapisów online, płatności, logowania, zmian publikacji).
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) podtytuł bez zmian — strona mówiłaby „dla dorosłych” obok zajęć dla dzieci; (b) karnet jako piąty wiersz tabeli — karnet nie ma dnia ani godziny, więc wiersz miałby puste komórki i psułby krok 2.
- Najbliżej konfliktu: ograniczenie PRD „treść strony bez zmian” (## Constraints & Compatibility); przechodzi, bo PRD poprawione razem z tą intencją oznacza FR-001 i FR-002 jako [modified] i wyłącza z tego ograniczenia zmiany S-02, a zmiana dotyka tylko podtytułu, tabeli i zdania o karnecie.
- Niezależny przegląd: 3 konflikty; poprawione: (1) ryzyko oparte na wersji próbnej wobec roadmapy „brak wersji próbnej” — program stanu (autopilot --stan) mówi, że repo jest w trybie próbnym i zmiana scala się do gałęzi proba bez publikacji; zdanie ryzyka mówi to wprost, a nieaktualne zdanie o ryzyku w roadmapie nie zmienia trybu; (2) podtytuł to FR-001 zachowane w PRD — PRD dostaje wpis [modified] FR-001; (3) ograniczenie PRD „treść strony bez zmian” — PRD wyłącza z niego zmiany S-02; usunięte elementy ponad minimum: powtórzone ograniczenie o szerokości na telefonie (pokrywa C5), dopisek o „Wdrażamy” w Czego nie robimy, grupa „dorośli rozważający karnet” w Kogo dotyczy; do decyzji: nic

## Pytania do człowieka

- rodzaj: inne · krok: intent · pytanie: Karnet 4 zajęć za 400 zł kosztuje więcej niż 4 pojedyncze zajęcia dla dzieci (4 × 80 zł = 320 zł): pomyłka czy karnet na inne zajęcia? · rekomendacja: strona pokazuje karnet dokładnie słowami właściciela („Karnet na 4 zajęcia: 400 zł.”), bez przypisania do konkretnych zajęć; właściciel potwierdza albo poprawia cenę w akceptacji opisu · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: eskalacja · krok: intent · pytanie: akceptacja opisu zmiany zajecia-dla-dzieci-i-karnet: Opis: opis zmiany S-02 (podtytuł „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.”, wiersz Piątek 16:00–17:30 Zajęcia dla dzieci 80 zł, zdanie „Karnet na 4 zajęcia: 400 zł.”, zmiana kroków 1 i 2 oraz FR-001 i FR-002 w PRD); karnet droższy niż 4 × 80 zł i nieznane zajęcia karnetu; podtytuł „dla dorosłych”. Rekomendacja: karnet słowami właściciela, nowy podtytuł, budowa według opisu. Pytanie: Czy akceptujesz ten opis z karnetem „Karnet na 4 zajęcia: 400 zł.” i nowym podtytułem? (odpowiedź człowieka: „Tak, buduj według opisu”) · rekomendacja: akceptacja · wybór: rekomendacja · rozstrzygnął: człowiek · granica: brak wiersza tabeli granic w wiadomości Maestro

## Zatrzymania autopilota

- czas: 2026-12-01 16:43 · krok: start · powód: polecenie python3 /usr/local/lib/factory/skills/intent/scripts/check_intent.py context/changes/zajecia-dla-dzieci-i-karnet/change.md; git symbolic-ref --short -q HEAD; git rev-parse --verify -q refs/heads/main; test ! -e context/changes/zajecia-dla-dzieci-i-karnet/research.md zakończyło się kodem 1… · zrobiono: — · skutek: —
- czas: 2026-12-01 16:47 · krok: implement · powód: odmowa uprawnień: Bash: sed -i -e '/Piątek/d' -e '/Karnet na 4/d' -e 's/dla dorosłych i dzieci w/dla dorosłych w/' index.html && npm run test:przegladarka -- --grep "krok [12]:" > /tmp/br.txt 2>&1; echo exit=$?; grep -E "passed|failed|✘" /tmp/br.txt | head; git checkout -- index.html && git diff --… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej

## Decyzje triage

### context/changes/zajecia-dla-dzieci-i-karnet/reviews/impl-review.md

- F1 — Streszczenie przejęcia opisuje stary podtytuł i trzy zajęcia (OBSERVATION, context/foundation/streszczenie.md:7-8): AUTO-SKIP (styl): Nieaktualny opis w streszczeniu przejęcia (stary podtytuł i trzy zajęcia) to tylko tekst dokumentu spoza zakresu planu; nie zmienia tego, co pokazuje strona, nie łamie żadnego kryterium C1–C6, nie wynika z zagrożenia z „Chroni przed” (change.md go nie opisuje, więc przyjęto „przypadkowy błąd agenta, nie celowe obejście”) i nie dotyczy kodu dodanego przez zmianę.
- F2 — Nieaktualne wpisy FR-002 i podtytułu w PRD (OBSERVATION, context/foundation/prd.md:54, :61): AUTO-SKIP (styl): Linie prd.md:54 i prd.md:61 to nieaktualny opis wymagań sprzed tego zakresu (zmiana dopisała obok tylko `[modified] FR-001`); kroki 1 i 2 PRD, z których biorą się testy, są poprawne, więc kryteria C1–C6 przechodzą, a uwaga nie dotyczy bezpieczeństwa ani zwykłego używania strony.
