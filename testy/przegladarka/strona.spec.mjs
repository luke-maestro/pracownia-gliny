// Osiem kroków scenariusza pierwszej wersji z PRD
// (context/foundation/prd.md, ### Scenariusz pierwszej wersji).
// Wartości oczekiwane są wpisane wprost według PRD, nie odczytane z index.html.
import { test, expect } from '@playwright/test';

async function otworz(page, adres = '/') {
  const odpowiedz = await page.goto(adres);
  expect(odpowiedz, `strona ${adres} nie odpowiedziała`).not.toBeNull();
  expect(odpowiedz.status(), `strona ${adres} nie wczytała się`).toBe(200);
}

test('krok 1: nagłówek, podtytuł i tytuł karty', async ({ page }) => {
  await otworz(page);
  await expect(page, 'tytuł karty przeglądarki').toHaveTitle('Pracownia Gliny — zajęcia z ceramiki');
  const naglowek = page.locator('header');
  await expect(naglowek.getByRole('heading', { level: 1 }), 'nagłówek strony').toHaveText('Pracownia Gliny');
  await expect(naglowek.getByText('Zajęcia z ceramiki dla dorosłych i dzieci w małych grupach.', { exact: true }), 'podtytuł').toBeVisible();
});

test('krok 2: tabela zajęć z czterema wierszami i karnet', async ({ page }) => {
  await otworz(page);
  const sekcja = page.locator('section', { has: page.getByRole('heading', { name: 'Zajęcia', exact: true }) });
  const tabela = sekcja.locator('table');
  await expect(tabela, 'tabela zajęć').toBeVisible();
  await expect(tabela.locator('thead th'), 'kolumny tabeli').toHaveText(['Dzień', 'Godzina', 'Zajęcia', 'Cena']);
  const oczekiwane = [
    ['Wtorek', '18:00–20:00', 'Koło garncarskie — początkujący', '120 zł'],
    ['Czwartek', '18:00–20:00', 'Lepienie ręczne', '100 zł'],
    ['Piątek', '16:00–17:30', 'Zajęcia dla dzieci', '80 zł'],
    ['Sobota', '10:00–13:00', 'Szkliwienie i wypał', '150 zł'],
  ];
  const wiersze = tabela.locator('tbody tr');
  await expect(wiersze, 'liczba wierszy tabeli zajęć').toHaveCount(oczekiwane.length);
  for (const [i, komorki] of oczekiwane.entries()) {
    await expect(wiersze.nth(i).locator('td'), `wiersz ${i + 1} tabeli zajęć`).toHaveText(komorki);
  }
  const karnet = sekcja.locator('table ~ p').getByText('Karnet na 4 zajęcia: 400 zł.', { exact: true });
  await expect(karnet, 'zdanie o karnecie pod tabelą').toBeVisible();
});

test('krok 3: zapisy telefoniczne w sekcji Kontakt', async ({ page }) => {
  await otworz(page);
  const kontakt = page.locator('section', { has: page.getByRole('heading', { name: 'Kontakt', exact: true }) });
  await expect(kontakt.getByText('Zapisy telefonicznie: 600 100 200, od poniedziałku do piątku, 10:00–16:00.', { exact: true }), 'zapisy telefoniczne').toBeVisible();
});

test('krok 4: adres i stopka', async ({ page }) => {
  await otworz(page);
  const kontakt = page.locator('section', { has: page.getByRole('heading', { name: 'Kontakt', exact: true }) });
  await expect(kontakt.getByText('ul. Przykładowa 5, Kraków', { exact: true }), 'adres pracowni').toBeVisible();
  await expect(page.locator('footer'), 'stopka').toHaveText('© Pracownia Gliny');
});

for (const [dopisek, nazwa] of [['zajecia', 'Zajęcia'], ['kontakt', 'Kontakt']]) {
  test(`krok 5: adres z dopiskiem #${dopisek} pokazuje sekcję ${nazwa}`, async ({ page }) => {
    await otworz(page, `/#${dopisek}`);
    const cel = page.locator('section:target');
    await expect(cel, `sekcja o id ${dopisek} jako cel adresu`).toHaveCount(1);
    await expect(cel, `cel adresu #${dopisek}`).toHaveAttribute('id', dopisek);
    const naglowek = cel.getByRole('heading', { level: 2 });
    await expect(naglowek, `nagłówek sekcji z #${dopisek}`).toHaveText(nazwa);
    await expect(naglowek, `nagłówek sekcji ${nazwa} w widocznej części ekranu`).toBeInViewport();
  });
}

test('krok 6: treść mieści się w szerokości ekranu telefonu', async ({ page }) => {
  await otworz(page);
  const szerokosci = await page.evaluate(() => ({
    ekran: window.innerWidth,
    tresc: document.documentElement.scrollWidth,
  }));
  expect(szerokosci.ekran, 'szerokość ekranu telefonu').toBe(375);
  expect(szerokosci.tresc, 'szerokość treści strony (przewijanie w bok)').toBeLessThanOrEqual(szerokosci.ekran);
  const tabela = await page.locator('#zajecia table').boundingBox();
  expect(tabela, 'tabela zajęć na ekranie').not.toBeNull();
  expect(tabela.x, 'lewa krawędź tabeli zajęć').toBeGreaterThanOrEqual(0);
  expect(tabela.x + tabela.width, 'prawa krawędź tabeli zajęć').toBeLessThanOrEqual(szerokosci.ekran);
});

test('krok 7: kolory i wyśrodkowana kolumna na ekranie komputera', async ({ page }) => {
  await otworz(page);
  await expect(page.locator('header'), 'brązowe tło nagłówka #8a5a3b').toHaveCSS('background-color', 'rgb(138, 90, 59)');
  await expect(page.locator('header'), 'biały napis nagłówka').toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.locator('body'), 'jasnokremowe tło strony #faf6f1').toHaveCSS('background-color', 'rgb(250, 246, 241)');
  const kolumna = await page.locator('main').evaluate((element) => {
    const ramka = element.getBoundingClientRect();
    return {
      szerokosc: parseFloat(getComputedStyle(element).width),
      lewa: ramka.left,
      prawa: window.innerWidth - ramka.right,
      ekran: window.innerWidth,
    };
  });
  expect(kolumna.ekran, 'szerokość ekranu komputera').toBe(1280);
  expect(kolumna.szerokosc, 'szerokość kolumny z treścią').toBeLessThanOrEqual(760);
  expect(kolumna.szerokosc, 'kolumna z treścią ma szerokość').toBeGreaterThan(0);
  expect(Math.abs(kolumna.lewa - kolumna.prawa), 'wyśrodkowanie kolumny z treścią').toBeLessThanOrEqual(1);
});

test('krok 8: język polski, bez formularzy, pól i logowania', async ({ page }) => {
  await otworz(page);
  await expect(page.locator('html'), 'zapisany język strony').toHaveAttribute('lang', 'pl');
  await expect(page.locator('form'), 'formularze na stronie').toHaveCount(0);
  await expect(page.locator('input, textarea, select, [contenteditable]:not([contenteditable="false"])'), 'pola do wpisania danych').toHaveCount(0);
  await expect(page.getByRole('textbox'), 'pola tekstowe').toHaveCount(0);
});
