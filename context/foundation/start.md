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

## Decyzje bez podstawy

## Wymagania komputera

## Sprawdzalność scenariusza

## Sprawdzenia przed posiedzeniem

## Do decyzji na posiedzeniu

## Wdrożenie projektu

## Akceptacja

## Zatrzymania autopilota

## Koszty kroków

| Krok | Sesja | Początek | Czas (s) | Model | Wejście | Wyjście | Odczyt cache | Zapis cache | Największy kontekst | Koszt USD | Czas modelu (s) | Czas narzędzi (s) | Testy | Pełne testy | Czas testów (s) | Pierwszy kontekst | Obroty | Pomocnicy | Poziom |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| prd | 4af38cff-ce74-4acc-b085-6023a718a18b | 2026-12-01T15:51:30+00:00 | 126 | claude-opus-5-5 | 23 | 13644 | 598678 | 62337 | 70414 | 0.8914 | 120 | 5 | 0 | 0 | 0 | 27907 | 12 | 0 | high |

## Pierwszy kawałek
