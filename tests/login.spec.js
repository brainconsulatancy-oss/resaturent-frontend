import { test, expect } from '@playwright/test';

const password = process.env.E2E_PASSWORD || 'password123';
const api = process.env.E2E_API_URL || 'http://127.0.0.1:8000/api';
const accounts = [
  { email: 'test@example.com', role: 'admin', dashboard: '/admin' },
  { email: 'customer@example.com', role: 'customer', dashboard: '/home' },
  { email: 'staff@example.com', role: 'staff', dashboard: '/staff' },
  { email: 'kitchen@example.com', role: 'kitchen', dashboard: '/kitchen' },
];
const at = path => new RegExp(`${path}$`);
async function login(page, account, path = '/login') {
  await page.goto(path);
  await page.getByLabel('Email address', { exact: true }).fill(account.email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: path === '/restaurant/login' ? 'Login to Dashboard' : 'Login to Account', exact: true }).click();
  await expect(page).toHaveURL(at(account.dashboard));
  await expect(page.getByRole('button', { name: 'Log out', exact: true })).toBeVisible();
}

test.afterEach(async ({ page, request }) => {
  const token = await page.evaluate(() => localStorage.getItem('token')).catch(() => null);
  if (token) await request.post(`${api}/logout`, { headers: { Authorization: `Bearer ${token}` } });
});

for (const loginPath of ['/login', '/restaurant/login']) {
for (const account of accounts) test(`${loginPath} ${account.role}: correct dashboard, restored session and blocked foreign dashboards`, async ({ page }) => {
  const failedLogins = [];
  page.on('response', response => {
    if (response.url().startsWith(api) && response.url().endsWith('/login') && response.status() >= 400) failedLogins.push(response.status());
  });
  await login(page, account, loginPath);
  expect(failedLogins).toEqual([]);
  const user = await page.evaluate(() => JSON.parse(localStorage.getItem('user')));
  expect(user.dashboard_role).toBe(account.role);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Log out', exact: true })).toBeVisible();
  await expect(page).toHaveURL(at(account.dashboard));
  for (const other of accounts.filter(a => a.role !== account.role)) {
    await page.goto(other.dashboard);
    await expect(page).toHaveURL(at(account.dashboard));
    await expect(page.getByRole('button', { name: 'Log out', exact: true })).toBeVisible();
  }
  for (const publicPage of ['/login', '/restaurant/login', '/']) {
    await page.goto(publicPage);
    await expect(page).toHaveURL(at(account.dashboard));
  }
  await page.getByRole('button', { name: 'Log out', exact: true }).click();
  await expect(page).toHaveURL(at('/login'));
  expect(await page.evaluate(() => localStorage.getItem('token'))).toBeNull();
  await page.goto(account.dashboard);
  await expect(page).toHaveURL(at(account.role === 'admin' ? '/restaurant/login' : '/login'));
});
}

test('switching all accounts in the same browser replaces the session and restaurant', async ({ page }) => {
  for (const account of accounts) {
    await login(page, account, account.role === 'admin' ? '/restaurant/login' : '/login');
    const session = await page.evaluate(() => ({ user: JSON.parse(localStorage.getItem('user')), restaurant: JSON.parse(localStorage.getItem('restaurant')) }));
    expect(session.user.email).toBe(account.email);
    expect(session.restaurant.id).toBe(session.user.restaurant_id);
    if (account.role === 'admin') {
      await page.goto('/welcome');
      await expect(page.locator('#df-hero-heading')).toBeVisible();
      await page.locator('.df-header-actions').getByRole('link', { name: 'Sign in' }).click();
      await expect(page).toHaveURL(at(account.dashboard));
    }
    await page.getByRole('button', { name: 'Log out', exact: true }).click();
    await expect(page).toHaveURL(at('/login'));
    expect(await page.evaluate(() => localStorage.getItem('restaurant'))).toBeNull();
  }
});
