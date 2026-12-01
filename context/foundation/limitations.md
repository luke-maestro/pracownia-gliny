# Rejestr ograniczeń aplikacji

## D-001 Ograniczenie: GitHub Pages przetwarza repozytorium Jekyllem

- Co odłożone: strona publikuje się z gałęzi `main` bez pliku `.nojekyll`, więc GitHub Pages przepuszcza całe repozytorium przez Jekyll. Gdy pliki Factory (`context/`, `CLAUDE.md`, `README.md` z opisem uruchomienia) trafią na `main`, ich treść może stać się osobnymi stronami pod adresem strony (repozytorium jest publiczne, więc nie ujawnia nic nowego), a znacznik `{{ … }}` albo `{% … %}` w dowolnym pliku `.md` może przerwać publikację i zatrzymać aktualizacje strony pod https://luke-maestro.github.io/pracownia-gliny/. Krok oceny technologii tylko czyta, więc nie dodał `.nojekyll`.
- Kiedy wrócić: przed pierwszą wysyłką plików Factory na gałąź `main` (przełączenie publikacji albo pierwszy kawałek roadmapy); wtedy sprawdzić, czy publikacja po wysyłce się udała, i rozważyć dodanie pustego `.nojekyll` w katalogu głównym. Odczyt w kroku roadmapy (2026-12-01): znaczniki szablonu są dziś w opisie tego wpisu i w `context/foundation/stack-assessment.md`, a GitHub Pages przetwarza też pliki `.md` bez nagłówka YAML, więc wysyłka tych plików na `main` bez zmiany opisów prawdopodobnie przerwie publikację (strona zostaje w poprzedniej wersji, kolejne zmiany nie wchodzą); warunek wpisany w Prerequisites S-01 w `context/foundation/roadmap.md`.

## D-002 Ograniczenie: brak prywatnego podglądu strony w trakcie budowy

- Co odłożone: komputer Factory nie ma Tailscale (prywatny podgląd niespełniony w ## Sprawdzenia przed posiedzeniem w start.md), a przejęcie z linią `nie do przystosowania: integracja` idzie tylko bez przystosowania, więc `CLAUDE.md` nie dostaje linii danych testowych w `## Uruchomienie lokalne` i podgląd przejętego projektu nie rusza. Skutek: właściciel nie obejrzy nowej wersji strony przed publikacją na swoim telefonie; zmiany sprawdzają tylko testy w przeglądarce przed scaleniem.
- Kiedy wrócić: gdy sposób publikacji strony da się przestawić (sekcja ## Przystosowanie w start.md bez linii `nie do przystosowania`) albo gdy właściciel poprosi o podgląd; wtedy posiedzenie dostępów zakłada prywatną sieć według punktu „Jak będziesz oglądać stronę w trakcie budowy”.
