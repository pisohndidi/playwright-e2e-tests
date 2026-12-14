const { test, expect } = require('@playwright/test');

test.describe('Тестирование веб-сервиса playwright.dev', () => {
  test('Проверка текста, работы формы поиска и перехода между страницами', async ({ page }) => {
    // Открываем главную страницу
    await page.goto('https://playwright.dev');

    // Шаг 1: Проверяем наличие определённых текстов на странице
    await expect(page).toHaveTitle(/Playwright/);
    const heroTitle = page.locator('h1.hero__title');
    await expect(heroTitle).toBeVisible();
    await expect(heroTitle).toContainText('Playwright enables reliable web automation for testing, scripting, and AI agents.');

    // Шаг 2: Работаем с интерактивным элементом и формой поиска
    const searchButton = page.getByRole('button', { name: 'Search' });
    await searchButton.click();

    const searchInput = page.getByPlaceholder('Search docs');
    await expect(searchInput).toBeVisible();
    await searchInput.fill('locator');

    // Проверяем, что в форме поиска появились результаты по запросу
    const searchHits = page.locator('.DocSearch-Hits').first();
    await expect(searchHits).toBeVisible();
    await expect(searchHits).toContainText('Locator');

    // Закрываем модальное окно поиска клавишей Escape
    await page.keyboard.press('Escape');

    // Шаг 3: Осуществляем переход на другую страницу сайта
    const getStartedLink = page.getByRole('link', { name: 'Get started' });
    await getStartedLink.click();

    // Проверяем, что URL изменился и загрузилась страница документации
    await expect(page).toHaveURL(/.*docs\/intro/);
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });
});
