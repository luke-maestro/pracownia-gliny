// Testy w przeglądarce: strona z plików repozytorium przez lokalny serwer
// na 127.0.0.1 (serwer.mjs), nigdy publiczny adres.
import { defineConfig, devices } from '@playwright/test';

const port = 8080;
const adres = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: 'testy/przegladarka',
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL: adres,
    browserName: 'chromium',
  },
  webServer: {
    command: 'node serwer.mjs',
    url: `${adres}/`,
    env: { PORT: String(port) },
    reuseExistingServer: false,
  },
  projects: [
    {
      // Krok 7 (kolory i kolumna) PRD nazywa tylko dla ekranu komputera.
      name: 'telefon',
      use: { ...devices['Desktop Chrome'], viewport: { width: 375, height: 667 } },
      grepInvert: /krok 7:/,
    },
    {
      // Krok 6 (przewijanie w bok) PRD nazywa tylko dla ekranu telefonu.
      name: 'komputer',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
      grepInvert: /krok 6:/,
    },
  ],
});
