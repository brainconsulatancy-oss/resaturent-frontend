import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';

test('landing: workspace previews support pointer and keyboard; both registration paths work', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#df-hero-heading')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Log out', exact: true })).toHaveCount(0);
  await page.getByRole('tab', { name: /A kitchen in rhythm/ }).click();
  await expect(page.getByRole('tabpanel')).toContainText('On the pass');
  await page.getByRole('tab', { name: /A kitchen in rhythm/ }).press('ArrowDown');
  await expect(page.getByRole('tabpanel')).toContainText('Behind the service');
  await page.getByRole('tab', { name: /The bigger picture/ }).press('End');
  await expect(page.getByRole('tabpanel')).toContainText('A seat at the table');
  await page.getByRole('tab', { name: /Guests feel at home/ }).press('Home');
  await expect(page.getByRole('tabpanel')).toContainText('Floor overview');
  await page.getByRole('link', { name: 'Start your restaurant', exact: true }).click();
  await expect(page).toHaveURL(/\/restaurant\/register$/);
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await page.goto('/');
  await page.getByRole('link', { name: /Just here for the food/ }).click();
  await expect(page).toHaveURL(/\/register$/);
  await expect(page.locator('input[name="email"]')).toBeVisible();
  expect(errors).toEqual([]);
});

for (const size of [{ width: 1440, height: 1000 }, { width: 768, height: 1024 }, { width: 390, height: 844 }, { width: 320, height: 740 }]) {
  test(`landing: ${size.width}px has no horizontal overflow and usable navigation`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/');
    await expect(page.locator('#df-hero-heading')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('.df-hero-image img')).toHaveJSProperty('complete', true);
    expect(await page.locator('.df-hero-image img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    if (size.width < 900) {
      await page.getByRole('button', { name: 'Open menu' }).click();
      await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
      await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'How it works' }).click();
      await expect(page.locator('#service')).toBeInViewport();
      await page.getByRole('button', { name: 'Open menu' }).click();
      await page.getByRole('button', { name: 'Close menu' }).press('Escape');
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
    }
    for (const section of ['#platform', '#service', '#team', '.df-neighborhood', '.df-invitation']) {
      await page.locator(section).scrollIntoViewIfNeeded();
    }
    await expect(page.locator('.df-invitation-copy')).toHaveCSS('opacity', '1');
    await expect(page.locator('.df-invitation-image img')).toHaveJSProperty('complete', true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Pause motion' }).click();
    await expect(page.locator('html')).not.toHaveClass(/df-smooth/);
    mkdirSync('artifacts', { recursive: true });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `artifacts/landing-${size.width}.png`, fullPage: true, animations: 'disabled' });
  });
}

test('landing: reduced-motion preference disables animation, custom cursor, and inertial scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('#df-hero-heading')).toBeVisible();
  await expect(page.locator('.df-hero-line > span').first()).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.df-marquee-track')).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.df-custom-cursor')).toBeHidden();
  await expect(page.locator('html')).not.toHaveClass(/df-smooth/);
  await page.getByRole('tab', { name: /A kitchen in rhythm/ }).click();
  await expect(page.getByRole('tabpanel')).toContainText('On the pass');
  await page.locator('.df-header-actions').getByRole('link', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.locator('html')).not.toHaveClass(/df-smooth/);
});
