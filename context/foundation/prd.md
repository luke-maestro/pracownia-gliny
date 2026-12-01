---
project: Pracownia Gliny
version: 1
status: draft
created: 2026-12-01
context_type: brownfield
product_type: web-app
target_scale: { users: medium, qps: "niskie (strona wizytówka)", data_volume: "brak danych — sama treść strony" }
---

# PRD: Pracownia Gliny (przejęcie)

## Current System Overview

See context/foundation/shape-notes.md, section ## Current System.

Przejęcie opisuje stan dzisiejszy: jednostronicowa strona z jednego pliku HTML i jednego pliku CSS, bez JavaScriptu, bez kroku budowania, bez zależności, bez testów i bez opisu uruchomienia w README.md; publikacja przez GitHub Pages z repozytorium właściciela. Zmiana treści, o którą prosi właściciel, nie wchodzi do przejęcia: idzie po przejęciu zwykłą drogą zmiany.

## Problem Statement & Motivation

See context/foundation/shape-notes.md, section ## Vision & Problem Statement.

## User & Persona

See context/foundation/shape-notes.md, section ## User & Persona.

## Success Criteria

See context/foundation/shape-notes.md, section ## Success Criteria.

### Scenariusz pierwszej wersji

Strona ma ekrany oglądane w przeglądarce; odwiedzający otwierają ją z telefonu albo z komputera. Każdy krok Factory sprawdza sama przed scaleniem każdego kawałka testem w przeglądarce na stronie podanej z plików repozytorium, na ekranie telefonu (szerokość 375 pikseli) i na ekranie komputera (szerokość 1280 pikseli). Strona nie korzysta z żadnej usługi z zewnątrz, więc żaden krok nie ma sprawdzenia na żywo ani wyjątku. Kroki opisują to, co strona pokazuje dziś.

1. Po otwarciu strony widać nagłówek „Pracownia Gliny” z podtytułem „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.”, a karta przeglądarki ma tytuł „Pracownia Gliny — zajęcia z ceramiki” (tak/nie). Sprawdzenie: test w przeglądarce na ekranie telefonu i na ekranie komputera odczytuje nagłówek, podtytuł i tytuł strony.
2. Sekcja „Zajęcia” pokazuje tabelę z kolumnami Dzień, Godzina, Zajęcia, Cena i dokładnie czterema wierszami: Wtorek, 18:00–20:00, Koło garncarskie — początkujący, 120 zł; Czwartek, 18:00–20:00, Lepienie ręczne, 100 zł; Piątek, 16:00–17:30, Zajęcia dla dzieci, 80 zł; Sobota, 10:00–13:00, Szkliwienie i wypał, 150 zł, a pod tabelą zdanie „Karnet na 4 zajęcia: 400 zł.” (tak/nie). Sprawdzenie: test w przeglądarce na ekranie telefonu i na ekranie komputera odczytuje nagłówki kolumn, każdą komórkę tabeli i zdanie o karnecie i porównuje je z tą listą.
3. Sekcja „Kontakt” pokazuje zapisy telefoniczne pod numerem 600 100 200, od poniedziałku do piątku, 10:00–16:00 (tak/nie). Sprawdzenie: test w przeglądarce na ekranie telefonu i na ekranie komputera odczytuje tekst sekcji „Kontakt”.
4. Sekcja „Kontakt” pokazuje adres „ul. Przykładowa 5, Kraków”, a stopka strony pokazuje „© Pracownia Gliny” (tak/nie). Sprawdzenie: test w przeglądarce na ekranie telefonu i na ekranie komputera odczytuje adres i stopkę.
5. Adres strony z dopiskiem „#zajecia” pokazuje sekcję „Zajęcia”, a z dopiskiem „#kontakt” sekcję „Kontakt”, tak jak linki, które ktoś już udostępnił (tak/nie). Sprawdzenie: test w przeglądarce otwiera stronę z każdym dopiskiem i sprawdza, że nagłówek właściwej sekcji jest w widocznej części ekranu.
6. Na ekranie telefonu cała treść mieści się w szerokości ekranu: strony nie trzeba przewijać w bok, a tabela zajęć jest widoczna w całości (tak/nie). Sprawdzenie: test w przeglądarce na ekranie telefonu porównuje szerokość treści strony i tabeli z szerokością ekranu.
7. Wygląd jest taki jak przed przejęciem: nagłówek ma brązowe tło (kolor #8a5a3b) i biały napis, tło strony jest jasnokremowe (kolor #faf6f1), a na ekranie komputera kolumna z treścią jest wyśrodkowana i ma najwyżej 760 pikseli szerokości (tak/nie). Sprawdzenie: test w przeglądarce na ekranie komputera odczytuje kolory nagłówka i tła oraz położenie i szerokość kolumny z treścią.
8. Strona jest w języku polskim i nie ma żadnego formularza, pola do wpisania danych ani logowania (tak/nie). Sprawdzenie: test w przeglądarce sprawdza zapisany język strony i to, że strona nie ma pól do wpisania danych ani formularzy.

## User Stories

See context/foundation/shape-notes.md, section ## User Stories.

## Scope of Change

See context/foundation/shape-notes.md, section ## Functional Requirements (FR-001…FR-005, wszystkie oznaczone jako zachowane).

- [preserved] FR-001: nazwa pracowni i krótki opis oferty w nagłówku strony.
- [modified] FR-001 (pozycja S-02 roadmapy): było — podtytuł „Zajęcia z ceramiki dla dorosłych w małych grupach.”; będzie — „Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.”, bo strona pokazuje też zajęcia dla dzieci.
- [preserved] FR-002: tabela zajęć z dniem, godziną, nazwą zajęć i ceną (trzy zajęcia).
- [preserved] FR-003: numer telefonu i godziny zapisów.
- [preserved] FR-004: adres pracowni.
- [preserved] FR-005: wygodne czytanie strony na telefonie.
- [new] Opis uruchomienia projektu w README.md (dopisany do dzisiejszego opisu, bez zmiany jego zdania).
- [new] Testy dzisiejszego zachowania strony (kroki z ### Scenariusz pierwszej wersji).
- [new] Skrypt testów i jego zależności.
- [modified] FR-002 (prośba właściciela z wiadomości przejęcia, pozycja S-02 roadmapy): było — tabela trzech zajęć dla dorosłych; będzie — także piątkowe zajęcia dla dzieci 16:00–17:30 za 80 zł i informacja o karnecie na 4 zajęcia za 400 zł; podtytuł „dla dorosłych” do przejrzenia w tej zmianie.
- [new] Pliki Factory: .factory-projekt, context/, mise.toml, .claude/ oraz linie dopisane na końcu CLAUDE.md i .gitignore.

## Constraints & Compatibility

Zachowanie, którego przejęcie nie może zepsuć:

- Publiczny adres https://luke-maestro.github.io/pracownia-gliny/ działa przez całe przejęcie i po nim pokazuje tę samą stronę co przed nim.
- Treść strony zostaje bez zmian poza zmianami zaakceptowanymi przez właściciela w kolejnych pozycjach roadmapy (S-02: podtytuł, piątkowe zajęcia dla dzieci i karnet): nagłówek z podtytułem, tabela zajęć z godzinami i cenami, zapisy telefoniczne pn–pt 10:00–16:00, adres w Krakowie, stopka.
- Wygląd strony zostaje bez zmian: kolory, układ, szerokość kolumny z treścią, czytelność na telefonie.
- Adresy sekcji „#zajecia” i „#kontakt” działają dalej.
- Strona pozostaje w języku polskim, tylko do odczytu: bez zbierania danych osobowych, bez formularzy i bez logowania.
- Pliki strony nie są zmieniane, przenoszone ani usuwane w ramach przejęcia; README.md, CLAUDE.md i .gitignore dostają tylko linie dopisane na końcu.
- Brak integracji, migracji danych i danych do przeniesienia.

Co Factory zawsze dokłada do repo (bez osobnego pytania; właściciel widzi tę listę w pytaniu przejęcia):

- opis uruchomienia projektu w README.md;
- testy dzisiejszego zachowania aplikacji;
- skrypt testów i jego zależności;
- pliki Factory (.factory-projekt, context/, mise.toml, .claude/ oraz linie dopisane na końcu CLAUDE.md i .gitignore).

Dołożone pliki nie zmieniają tego, co widzi odwiedzający pod publicznym adresem.

## Business Logic Changes

No domain logic change. Dziś strona niczego nie liczy ani nie rozstrzyga: pokazuje stałą treść grafiku, cen i kontaktu, którą wpisuje właściciel.

## Access Control Changes

No access control changes — current model preserved. Strona jest publiczna i tylko do odczytu, bez kont i logowania; treść zmienia wyłącznie właściciel w swoim repozytorium.

## Non-Goals

See context/foundation/shape-notes.md, section ## Non-Goals.

## Open Questions

1. **Ilu odwiedzających ma strona?** — rozstrzygnął agent założeniem „do około 100 osób” (strona lokalnej pracowni). Block: no (nie wpływa na przejęcie, tylko na przyszłe decyzje o miejscu publikacji).
   - Opis: Factory nie zna liczby odwiedzających stronę pracowni; przyjmuje, że to strona małej pracowni z Krakowa, więc dzisiejsze miejsce publikacji wystarczy i przejęcie niczego tu nie zmienia.
   - Rekomendacja: zostawić to założenie; wrócić do niego dopiero, gdy strona zacznie zbierać zapisy albo płatności.
   - Pytanie: Czy przyjąć, że stronę odwiedza niewiele osób i miejsce publikacji zostaje takie jak dziś? Odpowiedź do wklejenia: „Tak, zostaje jak dziś.”
2. **Jak dziś strona trafia na publiczny adres?** — rozstrzyga autopilot odczytem ustawień repozytorium przed pierwszym wdrożeniem. Block: no.
   - Opis: Repozytorium nie ma żadnego opisu publikacji, więc strona najpewniej publikuje się sama z gałęzi głównej; Factory musi to potwierdzić, zanim pierwsza zmiana treści trafi pod adres https://luke-maestro.github.io/pracownia-gliny/, żeby nie zepsuć działającej strony.
   - Rekomendacja: Factory sama sprawdza ustawienia repozytorium przed pierwszym wdrożeniem i zostawia publikację taką, jaka jest.
   - Pytanie: Czy Factory ma sama sprawdzić, jak strona się publikuje, i zostawić ten sposób bez zmian? Odpowiedź do wklejenia: „Tak, sprawdź i zostaw jak jest.”
