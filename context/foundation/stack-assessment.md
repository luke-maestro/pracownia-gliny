---
project: pracownia-gliny
agent_readiness: ready-with-compensation
---

## Stack Components

- Język i środowisko: statyczny HTML5 (`index.html`, `<!doctype html>`, `lang="pl"`) i CSS (`styl.css`); bez JavaScriptu, bez języka programu po stronie serwera (brak `package.json`, `pyproject.toml` i innych plików znacznikowych).
- Framework: brak (`index.html` i `styl.css` w katalogu głównym, podawane tak, jak są).
- Baza danych: brak (strona pokazuje stałą treść z `index.html`).
- Narzędzie budowania: brak (żadnego pliku ustawień budowania; GitHub Pages podaje pliki z gałęzi `main`).
- Testy: brak (żadnego pliku testów ani ustawień narzędzia testów).
- Menedżer pakietów: brak (brak pliku zależności i pliku blokady).
- Wersje narzędzi: `mise.toml` dopisany w tym kroku z `node = "26.14.0"` (`mise latest node@lts`), bo testy pierwszego kawałka przejęcia uruchamia Node; projekt sam nie przypina żadnej wersji (brak `.nvmrc`, `.tool-versions`, `.mise.toml`).
- CI: brak (brak `.github/workflows/`, `.gitlab-ci.yml` i innych plików CI).
- Wdrożenie: GitHub Pages, publikacja z gałęzi `main` ustawieniem repozytorium `luke-maestro/pracownia-gliny` (brak pliku workflow, `CNAME`, `_config.yml` i `.nojekyll`); adres https://luke-maestro.github.io/pracownia-gliny/ odpowiada kodem 200, nagłówek `server: GitHub.com`, a treść jest równa `index.html` z `main` (sprawdzone pobraniem publicznego adresu, 2026-12-01).
- Usługi zewnętrzne: brak (brak `.env.example`, kluczy i wywołań sieci w `index.html`).
- Pliki instrukcji: `CLAUDE.md` (tylko wpisy Factory), `README.md` (jedno zdanie opisu, bez opisu uruchomienia).

## Quality Gate Assessment

| Gate | Result | Evidence |
|---|---|---|
| Typed | nie dotyczy | projekt nie ma kodu programu: tylko `index.html` (znaczniki) i `styl.css` (style); brak plików `.js`/`.ts` |
| Convention-based | partial | brak frameworku; układ wynika z konwencji GitHub Pages (`index.html` w katalogu głównym jako `/`, `styl.css` dołączony `<link rel="stylesheet" href="styl.css">`), ale nic go nie opisuje w pliku instrukcji (`CLAUDE.md` ma tylko wpisy Factory) |
| Popular in training data | pass | HTML i CSS to najczęstsze formaty sieci; `index.html` używa samych podstawowych znaczników (`header`, `main`, `section`, `table`, `footer`) |
| Well-documented | pass | aktualne, wersjonowane źródła: specyfikacja HTML WHATWG (https://html.spec.whatwg.org/), MDN (https://developer.mozilla.org/), dokumentacja GitHub Pages (https://docs.github.com/pages) |

## Recommended Instruction File Additions

Te wpisy zostają tutaj; krok oceny nie zmienia `CLAUDE.md`.

**Convention-based (partial).** Projekt nie ma frameworku, który narzuca układ plików, a nic nie opisuje, gdzie co leży i czego nie wolno zmienić. Agent bez tej wiedzy mógłby przenieść plik, zmienić `id` sekcji (zepsute udostępnione linki `#zajecia` i `#kontakt`) albo dodać krok budowania, którego GitHub Pages nie uruchomi.

```markdown
## Układ strony

- Strona to dwa pliki w katalogu głównym: `index.html` (cała treść) i `styl.css` (cały wygląd). GitHub Pages publikuje gałąź `main` z katalogu głównego bez kroku budowania, więc `index.html` musi zostać w katalogu głównym pod tą nazwą, a każda ścieżka w nim jest względna (`href="styl.css"`).
- Bez JavaScriptu, bez kroku budowania i bez zależności po stronie strony: zmiana treści to edycja `index.html`, zmiana wyglądu to edycja `styl.css`. Narzędzia testów (Node z `mise.toml`) nie trafiają na stronę.
- Sekcje mają stałe `id`: `zajecia` i `kontakt`. Nie zmieniaj ich ani nie usuwaj, bo ludzie udostępnili linki z `#zajecia` i `#kontakt`. Nowa sekcja dostaje własne `id` małymi literami bez polskich znaków.
- Grafik zajęć to jedna tabela w `<section id="zajecia">` z kolumnami Dzień, Godzina, Zajęcia, Cena; nowe zajęcia to nowy wiersz `<tr>` w `<tbody>` w kolejności dni tygodnia. Godziny zapisuj z półpauzą (`18:00–20:00`), ceny jako `<liczba> zł`.
- Strona jest po polsku (`<html lang="pl">`), w UTF-8 (`<meta charset="utf-8">`), z `<meta name="viewport" content="width=device-width, initial-scale=1">`; nie usuwaj tych znaczników.
- Wygląd do zachowania: nagłówek `#8a5a3b` z białym napisem, tło `#faf6f1`, kolumna treści `main { max-width: 760px; margin: 0 auto; }`. Nowe kolory i odstępy bierz z tych, które `styl.css` już ma.
- Strona nie zbiera danych: bez formularzy, pól do wpisania, logowania i skryptów stron trzecich.
```

**Well-documented — zachowanie GitHub Pages (uwaga do pass).** Bramka przechodzi, ale publikacja z gałęzi bez `.nojekyll` przepuszcza repozytorium przez Jekyll, czego agent łatwo nie zauważy (sprawa odłożona w `context/foundation/limitations.md`, D-001).

```markdown
## Publikacja na GitHub Pages

- GitHub Pages publikuje gałąź `main` ustawieniem repozytorium, bez pliku workflow; każde wysłanie na `main` to publikacja pod https://luke-maestro.github.io/pracownia-gliny/.
- Repozytorium nie ma `.nojekyll`, więc Pages przetwarza je Jekyllem: pliki `.md` bez nagłówka YAML mogą stać się publicznymi stronami, a znaczniki szablonu Jekylla (podwójny nawias klamrowy albo nawias klamrowy z procentem) w dowolnym pliku `.md` mogą przerwać publikację. Nie wpisuj tych znaczników do plików `.md` (także w `context/`), dopóki D-001 w `context/foundation/limitations.md` jest otwarte.
- Dokumentacja: https://docs.github.com/pages (publikacja z gałęzi, Jekyll i `.nojekyll`).
```

## Summary

Werdykt: ready-with-compensation. Mocne strony: strona to dwa proste pliki w HTML i CSS, najlepiej opisanych formatach sieci, bez zależności, usług zewnętrznych i kroku budowania, a publiczny adres pokazuje dokładnie `index.html` z `main`. Luki: brak frameworku i opisu układu (stałe `id` sekcji, miejsce plików, wygląd do zachowania) oraz ukryte przetwarzanie Jekyllem przez GitHub Pages; oba wypełniają wpisy wyżej.
