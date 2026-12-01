# Streszczenie: Pracownia Gliny (przejęcie strony)

## Jak to działa na przykładzie

Ania z Krakowa szuka zajęć z ceramiki. Koleżanka wysyła jej link do Twojej strony z dopiskiem „#zajecia”.

1. Ania stuka w link na telefonie. Po chwili (strona jest mała, otwiera się w mniej niż sekundę) widzi brązowy nagłówek „Pracownia Gliny” z podtytułem „Zajęcia z ceramiki dla dorosłych w małych grupach.”, a strona od razu przewija się do sekcji „Zajęcia”.
2. Widzi tabelę: Wtorek 18:00–20:00, Koło garncarskie — początkujący, 120 zł; Czwartek 18:00–20:00, Lepienie ręczne, 100 zł; Sobota 10:00–13:00, Szkliwienie i wypał, 150 zł. Tabela mieści się w szerokości telefonu, nic nie trzeba przewijać w bok.
3. Przewija niżej do sekcji „Kontakt”: zapisy telefonicznie 600 100 200, od poniedziałku do piątku, 10:00–16:00, adres ul. Przykładowa 5, Kraków, a na dole „© Pracownia Gliny”.
4. Wieczorem otwiera tę samą stronę na laptopie: treść stoi w wyśrodkowanej kolumnie na jasnokremowym tle, tak jak dziś. Następnego dnia o 11:00 dzwoni i zapisuje się na wtorek.

Strona niczego nie zbiera: nie ma formularzy ani logowania. Po przejęciu dokładnie te kroki stają się testami, które Factory uruchamia przed każdą zmianą strony, na ekranie telefonu i komputera.

## Pod spodem

- Strona to jedna strona z treścią wpisaną na stałe i jednym plikiem z wyglądem. Działa dziś pod adresem https://luke-maestro.github.io/pracownia-gliny/: publikuje ją darmowa usługa stron Twojego konta, na którym trzymasz kod, prosto z głównej wersji Twojego repozytorium. Factory sprawdziła, że ten adres działa i pokazuje to samo, co jest w repozytorium. Ten sposób publikacji zostaje taki, jaki jest.
- Strona nie bierze danych z żadnego miejsca i nie korzysta z żadnych usług z zewnątrz.
- Co Factory zawsze dopisze do Twojego repozytorium, żeby każda zmiana strony była sprawdzona, zanim trafi do odwiedzających:
  - opis uruchomienia projektu w README.md (dopisany pod Twoim zdaniem, które zostaje) — każdy, także Ty, wie, jak obejrzeć stronę na swoim komputerze;
  - testy dzisiejszego zachowania strony (nagłówek, tabela zajęć, kontakt, adres, linki „#zajecia” i „#kontakt”, wygląd na telefonie i komputerze) — gdy zmiana coś przypadkiem zepsuje, Factory zobaczy to przed publikacją;
  - skrypt testów i jego zależności — jedno polecenie uruchamia wszystkie testy;
  - pliki Factory (.factory-projekt, context/, mise.toml, .claude/ oraz linie dopisane na końcu CLAUDE.md i .gitignore) — notatki, plan i zabezpieczenia, z których Factory korzysta przy każdej zmianie; nie zmieniają tego, co odwiedzający widzą na Twojej stronie (o możliwych dodatkowych podstronach mówi część „Czego nie wiemy”).
- Co Factory zainstaluje na swoim komputerze po Twojej zgodzie, bez uprawnień administratora: program, który uruchamia testy, w jednej stałej wersji. Gotowy pakiet z przeglądarką do testów jest już na tym komputerze i działa bez administratora.
- Zmiany sposobu publikacji:
  - integracja: Factory nie zmieni tego, jak Twoja strona trafia pod publiczny adres, i nie zrobi osobnej wersji próbnej strony przed publikacją · po co: dziś strona publikuje się prosto z Twojego repozytorium, a Factory nie ma sposobu, żeby potwierdzić, że po przestawieniu ta publikacja byłaby wyłączona, więc nie rusza czegoś, czego nie potrafi sprawdzić · skutek: przejęcie idzie tylko odpowiedzią „Tak, bez zmian w projekcie”; publikacja strony zostaje taka jak dziś, a nowej wersji strony nie zobaczysz wcześniej w wersji próbnej ani w podglądzie · dostęp: nie trzeba

## Ograniczenia

- Strona jest tylko po polsku, tak jak dziś: odpadają odwiedzający, którzy nie czytają po polsku.
- Factory sprawdza stronę na dwóch rozmiarach ekranu: telefonu i komputera. Nikt nie odpada, bo strona działa w każdej przeglądarce, ale widok na tablecie albo bardzo małym telefonie nie jest sprawdzany osobno.
- Zapisy są tylko telefoniczne, od poniedziałku do piątku w godzinach 10:00–16:00, tak jak dziś: odpadają osoby, które chciałyby zapisać się przez stronę albo poza tymi godzinami. Przejęcie tego nie zmienia.

## Czego nie wiemy

- Ilu odwiedzających ma strona: Factory przyjęła, że niewielu (strona małej pracowni), bez Twojego potwierdzenia. Przejęcie niczego od tego nie uzależnia; pytanie o to dostajesz razem z tym streszczeniem.
- Pliki Factory w Twoim repozytorium a publikacja: usługa, która publikuje Twoją stronę, przerabia pliki z repozytorium na podstrony. Gdy pliki Factory (opisy i notatki) trafią do repozytorium, mogą pojawić się jako dodatkowe podstrony pod adresem strony (repozytorium jest publiczne, więc nie zdradzą niczego nowego), a niektóre znaki w tych plikach mogłyby zatrzymać aktualizacje strony. Factory wraca do tego przed pierwszą wysyłką swoich plików i sprawdza wtedy, czy publikacja się udała.
- Wygląd strony testy sprawdzają po stałych cechach (kolory nagłówka i tła, wyśrodkowana kolumna, brak przewijania w bok na telefonie), a nie porównaniem obrazków: drobna zmiana wyglądu poza tymi cechami (np. inna czcionka) nie zatrzyma zmiany.
- Testy sprawdzają stronę z plików w repozytorium przed scaleniem, a nie pod publicznym adresem.
- Podglądu strony w trakcie budowy nie będzie: Factory nie przestawia sposobu publikacji, więc nie ma wersji próbnej do pokazania (punkt „Jak będziesz oglądać stronę w trakcie budowy”).
- Factory dotąd tylko czytała kod strony: to, czy nowe testy przechodzą, sprawdzi po Twojej zgodzie.
- Sprawdzenie na żywo: brak — strona nie korzysta z żadnej usługi z zewnątrz, więc żadne dane nigdzie nie trafiają, a sprawdzenia na żywo całej roadmapy kosztują 0 zł.
- Kroki, których Factory nie sprawdzi sama: brak.

## Koszt

- Publikacja strony: dzisiejsza darmowa publikacja stron z Twojego publicznego repozytorium, bez zmian — 0 zł miesięcznie (limit usługi: strona do 1 GB i około 100 GB ruchu miesięcznie; Twoja strona waży kilka kilobajtów).
- Inne płatne usługi: brak.
- Dodatkowy koszt testów: testy przed scaleniem każdego kawałka biegną na komputerze Factory, a nie w płatnych minutach usługi z zewnątrz, więc 0 zł za minuty (gdyby kiedyś biegły w usłudze Twojego repozytorium, dla publicznego repozytorium są darmowe). Każdy krok budowy kawałka wydłuży się o około 1–3 minuty na każde uruchomienie testów w przeglądarce (8 kroków na dwóch rozmiarach ekranu).
- Sprawdzenia na żywo: 0 zł (brak).

## Dodatek: technologia

- Strona: statyczny HTML5 (`index.html`, `lang="pl"`) i CSS (`styl.css`), bez JavaScriptu, bez frameworku, bez bazy danych, bez kroku budowania, bez menedżera pakietów i bez testów.
- Wdrożenie: GitHub Pages publikuje gałąź `main` repozytorium luke-maestro/pracownia-gliny z katalogu głównego (ustawienie repozytorium, bez pliku workflow, bez `.nojekyll`); adres https://luke-maestro.github.io/pracownia-gliny/ odpowiada kodem 200 z treścią równą `index.html` z `main`.
- CI: brak; usługi zewnętrzne: brak.
- Wersje narzędzi: `mise.toml` z `node = "26.14.0"` (Node.js LTS) tylko dla testów; na stronę nie trafia.
- Ocena gotowości dla agenta: ready-with-compensation — bramka typów nie dotyczy (brak kodu programu), konwencje częściowo (brak frameworku i opisu układu; kompensacja: wpisy „Układ strony” i „Publikacja na GitHub Pages” w `stack-assessment.md`), popularność i dokumentacja przechodzą (WHATWG HTML, MDN, dokumentacja GitHub Pages).
- Testy w przeglądarce: Playwright 1.65.0 na Node, w kontenerze `mcr.microsoft.com/playwright:v1.65.0-noble`.

## Komputer, na którym Factory buduje

- zainstaluję: node (Node.js) 26.14.0 z `mise.toml`, z npm w zestawie (bez administratora); zależności projektu z jego pliku blokady: projekt dziś nie ma pliku blokady ani zależności, więc z niego nic; biblioteka testów (Playwright 1.65.0) wejdzie z pierwszym kawałkiem razem z nowym plikiem blokady.
- testy w przeglądarce: Playwright 1.65.0, obraz kontenera mcr.microsoft.com/playwright:v1.65.0-noble (3,63 GB na dysku, już pobrany na tym komputerze), program kontenerów Docker 29.10.1 w trybie bez roota — działa bez administratora.
- polecenie administratora: nie trzeba. Jedyne możliwe polecenie (instalacja i logowanie Tailscale do prywatnego podglądu) wchodzi tylko wtedy, gdy wbrew rekomendacji wybierzesz prywatną sieć; podałoby je posiedzenie dostępów.
- wyniki sprawdzeń: git 2.53.0, python3 3.14.4, gitleaks 8.30.1 i mise 2026.11.4 są i działają; node jeszcze nie ma (do instalacji po akceptacji, przez mise bez roota); jedyny plik wersji narzędzi to `mise.toml`; usługi, które muszą działać: brak; wolny port lokalny jest; pamięć: 6,5 GB dostępne z 7,9 GB; dysk: 83 GB wolne z 96 GB; publiczny adres strony odpowiada.
- zapora komputera: włączona, ruch przychodzący domyślnie blokowany — spełnione.
- prywatny podgląd: brak Tailscale na komputerze — niespełnione; rekomendacja: nie zakładać teraz (punkt „Jak będziesz oglądać stronę w trakcie budowy”).
- próba poleceń wdrożenia: brak (wdrożenie zostaje takie jak dziś, Factory nie dodaje poleceń na serwerze).
