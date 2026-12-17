import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const api = process.env.E2E_API_URL || 'http://127.0.0.1:8000/api';
const accounts = {
  admin: { email: 'test@example.com', home: '/admin', paths: ['/admin', '/admin/daily-sales', '/admin/inventory', '/admin/revenue-reports', '/admin/analytics', '/admin/staffs', '/admin/users'] },
  staff: { email: 'staff@example.com', home: '/staff', paths: ['/staff', '/staff/reservations', '/staff/billing', '/staff/menu', '/staff/inventory', '/staff/reports'] },
  kitchen: { email: 'kitchen@example.com', home: '/kitchen', paths: ['/kitchen', '/kitchen/live-orders'] },
  customer: { email: 'customer@example.com', home: '/home', paths: ['/home', '/menu', '/my-order', '/payment', '/feedback', '/user-profile'] },
};

async function signIn(page, request, role) {
  const response = await request.post(`${api}/login`, { data: { email: accounts[role].email, password: process.env.E2E_PASSWORD || 'password123' } });
  expect(response.status()).toBe(200);
  const session = await response.json();
  await page.addInitScript(value => {
    localStorage.setItem('token', value.token);
    localStorage.setItem('user', JSON.stringify(value.user));
    localStorage.setItem('restaurant', JSON.stringify({ id: value.user.restaurant_id }));
  }, session);
  await page.goto(accounts[role].home);
  await expect(page.locator(`.ws-shell[data-workspace="${role}"]`)).toBeVisible();
  await expect(page.locator('.ws-page-title')).toBeVisible();
  return session;
}

test.afterEach(async ({ page, request }) => {
  const token = await page.evaluate(() => localStorage.getItem('token')).catch(() => null);
  if (token) await request.post(`${api}/logout`, { headers: { Authorization: `Bearer ${token}` } });
});

for (const role of Object.keys(accounts)) for (const width of [1440, 390]) {
  test(`${role}: all workspace pages and navigation at ${width}px`, async ({ page, request }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await signIn(page, request, role);
    await page.evaluate(() => document.fonts.ready);
    mkdirSync('artifacts/workspaces', { recursive: true });
    await page.screenshot({ path: `artifacts/workspaces/${role}-${width}.png`, animations: 'disabled' });
    for (const path of accounts[role].paths) {
      if (width < 1100) await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      await page.locator(`nav[aria-label="Workspace navigation"] a[href="${path}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator('.ws-content').getByRole('heading').first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${role} ${path} should fit ${width}px`).toBe(true);
      if (width < 1100) {
        await expect(page.getByRole('button', { name: 'Open navigation', exact: true })).toBeFocused();
        await expect(page.locator('.ws-main')).not.toHaveAttribute('inert');
      }
    }
    if (width < 1100) {
      await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
      await page.getByRole('button', { name: 'Close navigation', exact: true }).press('Escape');
      await expect(page.getByRole('button', { name: 'Open navigation', exact: true })).toBeFocused();
    }
    expect(errors).toEqual([]);
  });
}

test('owner: inventory search, add, filtered edit, delete, and keyboard dialog close still work', async ({ page, request }) => {
  await signIn(page, request, 'admin');
  await page.locator('nav[aria-label="Workspace navigation"] a[href="/admin/inventory"]').click();
  await page.getByRole('button', { name: 'Add Item', exact: true }).click();
  const editor = page.getByRole('dialog', { name: 'Inventory editor' });
  await expect(editor).toBeVisible();
  await editor.getByPlaceholder('Item name', { exact: true }).fill('Studio Olive Oil');
  await editor.getByPlaceholder('Quantity', { exact: true }).fill('15');
  await editor.getByPlaceholder(/Price/).fill('25');
  await editor.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(editor).toHaveCount(0);
  await page.getByPlaceholder('Search item...').fill('Studio Olive Oil');
  const row = page.getByRole('row').filter({ hasText: 'Studio Olive Oil' });
  await expect(row).toHaveCount(1);
  await row.getByRole('button', { name: 'Edit item' }).click();
  await expect(editor.getByPlaceholder('Item name', { exact: true })).toHaveValue('Studio Olive Oil');
  await editor.getByPlaceholder('Quantity', { exact: true }).fill('22');
  await editor.getByRole('button', { name: 'Update', exact: true }).click();
  await expect(row.getByRole('cell', { name: '22', exact: true })).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await row.getByRole('button', { name: 'Delete item' }).click();
  await expect(row).toHaveCount(0);
  await page.getByRole('button', { name: 'Add Item', exact: true }).click();
  await editor.press('Escape');
  await expect(editor).toHaveCount(0);
});

test('floor: order status progression and invoice preview preserve their behavior', async ({ page, request }) => {
  await signIn(page, request, 'staff');
  const order = page.locator('.ws-order-card').filter({ hasText: 'ORD-001' });
  await order.getByRole('button', { name: 'Preparing', exact: true }).click();
  await order.getByRole('button', { name: 'Ready', exact: true }).click();
  await order.getByRole('button', { name: 'Served', exact: true }).click();
  await expect(order.getByRole('button')).toHaveCount(0);
  await page.locator('nav[aria-label="Workspace navigation"] a[href="/staff/billing"]').click();
  await page.locator('#customerName').fill('Tara Sen');
  await page.locator('#tableNumber').fill('7');
  await page.locator('#items').fill('Pizza, Iced tea');
  await page.locator('#subtotal').fill('120');
  await page.locator('#discount').fill('10');
  await page.locator('#paymentMode').selectOption('cash');
  await expect(page.getByText('$122.00', { exact: true })).toBeVisible();
  await expect(page.getByText('cash', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Generate Invoice' }).click();
  await expect(page.getByText('Invoice generated successfully! Total: $122.00')).toBeVisible();
});

test('kitchen: allergy notes remain readable and tickets progress from preparing to served', async ({ page, request }) => {
  await signIn(page, request, 'kitchen');
  await page.locator('nav[aria-label="Workspace navigation"] a[href="/kitchen/live-orders"]').click();
  const ticket = page.locator('.ws-kitchen-card').filter({ hasText: 'ORD-201' });
  await expect(ticket).toContainText('Allergy: peanuts');
  await ticket.getByRole('button', { name: 'Mark Ready', exact: true }).click();
  await ticket.getByRole('button', { name: 'Mark Served', exact: true }).click();
  await expect(ticket).toHaveCount(0);
  await page.getByRole('button', { name: 'SERVED', exact: true }).click();
  await expect(ticket).toBeVisible();
});

test('guest: menu filtering, cart quantities, checkout navigation, and account identity still work', async ({ page, request }) => {
  await signIn(page, request, 'customer');
  await page.getByRole('button', { name: 'Explore the menu', exact: true }).click();
  await page.getByPlaceholder('Search menu items...').fill('Smoked Meat');
  await page.getByRole('button', { name: 'Order Now', exact: true }).click();
  await expect(page.locator('.ws-cart-link > span')).toHaveText('1');
  await page.getByRole('button', { name: 'Add item', exact: true }).click();
  await expect(page.locator('.ws-cart-link > span')).toHaveText('2');
  await page.getByRole('button', { name: 'Reduce quantity', exact: true }).click();
  await expect(page.locator('.ws-cart-link > span')).toHaveText('1');
  await page.getByRole('button', { name: 'Confirm Order' }).click();
  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.locator('.ws-content')).toContainText('Smoked Meat Sandwich');
  await page.getByRole('button', { name: 'Open your profile' }).click();
  await expect(page).toHaveURL(/\/user-profile$/);
  await expect(page.getByRole('textbox', { name: 'Your email', exact: true })).toHaveValue('customer@example.com');
});
