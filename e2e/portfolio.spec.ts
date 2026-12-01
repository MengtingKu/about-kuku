import { expect, test } from '@playwright/test';

test.describe('Kuku Personal Portfolio E2E', () => {
  test('renders visual split Hero with loaded photos, skill bars, dark/light mode, and zero overflow', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    });
    page.on('pageerror', (error) => {
      pageErrors.push(error.message);
    });

    await page.goto('/');

    // Verify Hero headline & concise metrics
    await expect(
      page.getByRole('heading', { level: 1, name: /Kuku/ }),
    ).toBeVisible();
    await expect(page.getByText(/研發加速 200%/)).toBeVisible();

    // Verify VueConf stage photo & Q-avatar actually loaded cleanly (including lazy images upon scroll)
    const imagesCount = await page.locator('section img').count();
    expect(imagesCount).toBeGreaterThanOrEqual(4);

    for (let index = 0; index < imagesCount; index += 1) {
      const targetImage = page.locator('section img').nth(index);
      await targetImage.evaluate((element) => {
        element.scrollIntoView({ behavior: 'instant', block: 'center' });
      });
      await expect
        .poll(
          async () =>
            targetImage.evaluate(
              (element) =>
                (element as HTMLImageElement).complete &&
                (element as HTMLImageElement).naturalWidth > 0,
            ),
          { timeout: 5000 },
        )
        .toBe(true);
    }

    await page.evaluate(() => window.scrollTo(0, 0));

    // Verify visual skill progress bars render with accessible progressbar role
    await expect(page.getByRole('progressbar').first()).toBeVisible();

    // Dark / Light mode toggle check
    const themeToggle = page.getByTestId('theme-toggle-button');
    const wasDarkInitially = await page.evaluate(() =>
      document.documentElement.classList.contains('dark'),
    );
    await themeToggle.click();
    const isDarkAfterToggle = await page.evaluate(() =>
      document.documentElement.classList.contains('dark'),
    );
    expect(isDarkAfterToggle).toBe(!wasDarkInitially);

    // Verify responsive career roadmap geometry:
    // Desktop (>=1024px): 2026 NOW is rightmost (x > 2008 AUO x)
    // Mobile (<1024px): 2026 NOW is topmost (y < 2008 AUO y)
    const nowCardBox = await page.locator('[data-exp-id="exp-mask"]').boundingBox();
    const oldestCardBox = await page.locator('[data-exp-id="exp-auo"]').boundingBox();
    expect(nowCardBox).not.toBeNull();
    expect(oldestCardBox).not.toBeNull();

    const viewportWidth = page.viewportSize()?.width ?? 1440;
    if (viewportWidth >= 1024) {
      expect(nowCardBox!.x).toBeGreaterThan(oldestCardBox!.x);
    } else {
      expect(nowCardBox!.y).toBeLessThan(oldestCardBox!.y);
    }

    // Zero horizontal overflow check (desktop & mobile)
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(hasHorizontalOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test('navigates to dedicated IT Ironman page and supports search, filter, and reset', async ({
    page,
  }) => {
    await page.goto('/');

    // Test Celadon 5-stave accordion interaction on homepage before navigating
    const staves = page.getByTestId('ironman-stave');
    await expect(staves).toHaveCount(5);
    await expect(staves.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await staves.nth(0).click();
    await expect(staves.nth(0)).toHaveAttribute('aria-expanded', 'true');

    await page.getByTestId('home-to-ironman-cta').click();
    await expect(
      page.getByRole('heading', { level: 1, name: /iThome 鐵人賽 4 屆・5 主題全紀錄/ }),
    ).toBeVisible();
    await expect(page.getByTestId('ironman-series-item')).toHaveCount(5);

    await page.getByTestId('ironman-search-input').fill('Vue3.6');
    await expect(page.getByTestId('ironman-series-item')).toHaveCount(1);
    await expect(page.getByTestId('ironman-series-item').first()).toContainText(
      'Vue.js 組冠軍',
    );

    await page.getByRole('button', { name: '重設篩選' }).click();
    await expect(page.getByTestId('ironman-series-item')).toHaveCount(5);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test('navigates to Projects archive and filters by category', async ({ page }) => {
    await page.goto('/#/projects');

    await expect(
      page.getByRole('heading', { level: 1, name: /專案實績與技術作品集/ }),
    ).toBeVisible();

    await page.getByRole('button', { name: '企業級 B2B 實戰' }).click();
    await expect(page.getByText(/B2B 遊戲全平台/)).toBeVisible();
    await expect(page.getByText(/PieZza/)).toHaveCount(0);

    await page.getByRole('button', { name: '全部實績' }).click();
    await expect(page.getByText(/PieZza/)).toBeVisible();
  });

  test('supports keyboard Tab navigation including skip-to-content link', async ({
    page,
  }) => {
    await page.goto('/');

    await page.keyboard.press('Tab');
    const focusedText = await page.evaluate(() =>
      document.activeElement?.textContent?.trim(),
    );
    expect(focusedText).toContain('跳至主要內容');
  });
});
