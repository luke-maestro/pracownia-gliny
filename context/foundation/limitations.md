# Rejestr ograniczeń aplikacji

## D-001 Ograniczenie: GitHub Pages przetwarza repozytorium Jekyllem

- Co odłożone: strona publikuje się z gałęzi `main` bez pliku `.nojekyll`, więc GitHub Pages przepuszcza całe repozytorium przez Jekyll. Gdy pliki Factory (`context/`, `CLAUDE.md`, `README.md` z opisem uruchomienia) trafią na `main`, ich treść może stać się osobnymi stronami pod adresem strony (repozytorium jest publiczne, więc nie ujawnia nic nowego), a znacznik `{{ … }}` albo `{% … %}` w dowolnym pliku `.md` może przerwać publikację i zatrzymać aktualizacje strony pod https://luke-maestro.github.io/pracownia-gliny/. Krok oceny technologii tylko czyta, więc nie dodał `.nojekyll`.
- Kiedy wrócić: przed pierwszą wysyłką plików Factory na gałąź `main` (przełączenie publikacji albo pierwszy kawałek roadmapy); wtedy sprawdzić, czy publikacja po wysyłce się udała, i rozważyć dodanie pustego `.nojekyll` w katalogu głównym.
