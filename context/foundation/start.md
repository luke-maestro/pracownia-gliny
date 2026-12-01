# Start projektu: pracownia-gliny

## Zgody

## Opis właściciela

Repozytorium: https://github.com/luke-maestro/pracownia-gliny

> „To strona mojej pracowni ceramiki, działa pod https://luke-maestro.github.io/pracownia-gliny/. Chcę dodać na stronie piątkowe zajęcia dla dzieci, 16:00–17:30, 80 zł, i informację o karnecie na 4 zajęcia za 400 zł.”

## Pytania do człowieka

- rodzaj: zakres · krok: prd · pytanie: Czy PRD przejęcia ma opisać piątkowe zajęcia dla dzieci (16:00–17:30, 80 zł) i karnet na 4 zajęcia za 400 zł z prośby właściciela? · rekomendacja: nie; PRD opisuje stronę w dzisiejszym stanie, a ta zmiana treści idzie po przejęciu zwykłą drogą zmiany · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: prd · pytanie: Na jakich urządzeniach Factory sprawdza kroki scenariusza pierwszej wersji? · rekomendacja: na ekranie telefonu (375 pikseli) i na ekranie komputera (1280 pikseli), bo odwiedzający otwierają stronę z telefonu albo komputera · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: prd · pytanie: Czy scenariusz ma krok sprawdzany na żywo pod publicznym adresem strony? · rekomendacja: nie; strona nie korzysta z usług z zewnątrz, a wersja kawałka przed scaleniem nie jest jeszcze pod publicznym adresem, więc wszystkie kroki sprawdza test w przeglądarce na plikach repozytorium · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: kryterium · krok: prd · pytanie: Jak scenariusz sprawdza, że wygląd strony się nie zmienił? · rekomendacja: odczytem stałych cech wyglądu (kolory nagłówka i tła, wyśrodkowana kolumna do 760 pikseli, brak przewijania w bok na telefonie) zamiast porównania zrzutów ekranu, które psuje się przy innej czcionce systemu · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: Jaką wersję Node zapisać w mise.toml, skoro strona nie ma języka programu ani menedżera pakietów i nie przypina żadnej wersji? · rekomendacja: node 26.14.0, wersja z mise latest node@lts, bo testy pierwszego kawałka przejęcia uruchamia Node; bez osobnego menedżera pakietów (npm przychodzi z Node) · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: Czy publikacja przez GitHub Pages z gałęzi main bez pliku workflow w repo to wdrożenie projektu? · rekomendacja: tak; publiczny adres https://luke-maestro.github.io/pracownia-gliny/ jest na koncie właściciela repozytorium z origin (luke-maestro), odpowiada kodem 200 z serwera GitHub i pokazuje treść równą index.html z main, więc linia wdrożenia opisuje tę usługę, a pliki wdrożenia zostają bez zmian · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: Jak ocenić bramki technologii dla strony z samego HTML i CSS? · rekomendacja: bramka typów nie dotyczy (brak kodu programu), konwencje częściowo (brak frameworku i opisu układu, kompensacja w stack-assessment.md), popularność i dokumentacja przechodzą; werdykt ready-with-compensation · wybór: rekomendacja · rozstrzygnął: agent
- rodzaj: inne · krok: technologia · pytanie: Czy dodać plik .nojekyll, żeby GitHub Pages nie przetwarzał plików Factory Jekyllem? · rekomendacja: nie w tym kroku, bo przed zgodą przejęcia krok tylko czyta; sprawa zapisana jako D-001 w context/foundation/limitations.md z powrotem przed pierwszą wysyłką plików Factory na main · wybór: rekomendacja · rozstrzygnął: agent

## Decyzje bez podstawy

## Wymagania komputera

- git (zabezpieczenia projektu, praca z repo) · sprawdzone: git --version → 2.53.0 · wynik: spełnione
- python3 (zabezpieczenia projektu; też prosty serwer plików do obejrzenia strony lokalnie) · sprawdzone: python3 --version → 3.14.4 · wynik: spełnione
- gitleaks (zabezpieczenia projektu, szukanie sekretów) · sprawdzone: gitleaks version → 8.30.1 · wynik: spełnione
- mise (instaluje wersje narzędzi z mise.toml bez roota) · sprawdzone: mise --version → 2026.11.4 · wynik: spełnione
- node 26.14.0 z mise.toml (testy pierwszego kawałka przejęcia; npm w zestawie) · sprawdzone: command -v node → brak; mise registry node → core:node (wbudowana droga mise, bez roota); mise latest node@lts → 26.14.0 · wynik: do instalacji po akceptacji
- jedyny plik ustawień mise to mise.toml · sprawdzone: ls -a w katalogu głównym → brak .tool-versions, .mise.toml, .nvmrc, .node-version, .python-version · wynik: spełnione
- program kontenerów bez roota do testów w przeglądarce (PRD: ekran telefonu 375 px i komputera 1280 px) · sprawdzone: docker info → serwer 29.10.1, tryb rootless, odpowiada kontu factory · wynik: spełnione
- usługi, które muszą działać: brak (strona statyczna, bez bazy danych i usług z zewnątrz) · sprawdzone: odczyt index.html i katalogu głównego → brak .env.example, kluczy i wywołań sieci · wynik: spełnione
- wolny port lokalny do podania strony testom i podglądowi (np. 8000) · sprawdzone: ss -ltn → zajęte tylko 22, 53 i 127.0.0.1:42769 · wynik: spełnione
- pamięć (kontener przeglądarki testów potrzebuje około 1–2 GB) · sprawdzone: free -m → 7935 MB razem, 6482 MB dostępne, bez swap · wynik: spełnione
- dysk (Node około 0,2 GB, obraz przeglądarki testów około 2 GB) · sprawdzone: df -h /home/factory → 83 GB wolne z 96 GB · wynik: spełnione
- dostęp do publicznego adresu strony (sprawdzenie publikacji) · sprawdzone: pobranie https://luke-maestro.github.io/pracownia-gliny/ → kod 200, treść równa index.html z main · wynik: spełnione

## Sprawdzalność scenariusza

## Sprawdzenia przed posiedzeniem

## Do decyzji na posiedzeniu

## Wdrożenie projektu

- GitHub Pages publikuje gałąź main repozytorium luke-maestro/pracownia-gliny (ustawienie repozytorium, bez pliku workflow w repo), uruchamiane wysłaniem na gałąź główną; strona https://luke-maestro.github.io/pracownia-gliny/ odpowiada i pokazuje index.html z main

## Akceptacja

## Zatrzymania autopilota

## Koszty kroków

| Krok | Sesja | Początek | Czas (s) | Model | Wejście | Wyjście | Odczyt cache | Zapis cache | Największy kontekst | Koszt USD | Czas modelu (s) | Czas narzędzi (s) | Testy | Pełne testy | Czas testów (s) | Pierwszy kontekst | Obroty | Pomocnicy | Poziom |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| prd | 4af38cff-ce74-4acc-b085-6023a718a18b | 2026-12-01T15:51:30+00:00 | 126 | claude-opus-5-5 | 23 | 13644 | 598678 | 62337 | 70414 | 0.8914 | 120 | 5 | 0 | 0 | 0 | 27907 | 12 | 0 | high |
| technologia | d48f6f27-a25a-43e9-85b2-2f374bdada8d | 2026-12-01T15:53:46+00:00 | 154 | claude-opus-5-5 | 43 | 15980 | 1513746 | 89220 | 99207 | 1.3363 | 143 | 11 | 0 | 0 | 0 | 29916 | 27 | 0 | high |

## Pierwszy kawałek

## Przystosowanie

- nie do przystosowania: integracja · usługa luke-maestro publikuje z repo, a Factory nie ma sposobu, żeby sprawdzić, że jej publikacja gałęzi jest wyłączona
