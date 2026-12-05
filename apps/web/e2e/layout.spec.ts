// Phone and desktop: no horizontal scroll on the main screens; the phone menu opens as a drawer.
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { E2E_USER } from './user';

const lesson = JSON.parse(readFileSync(join(import.meta.dirname, '../../../content/mvp/lessons.json'), 'utf8'))[0];

test('no horizontal scroll; menu works', async ({ page, isMobile }) => {
  await page.goto('/');
  await page.getByLabel('E-mail').fill(E2E_USER.email);
  await page.getByLabel('Senha').fill(E2E_USER.password);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByRole('heading', { name: 'Seu plano de hoje' })).toBeVisible();
  for (const path of ['/', '/trilha', '/trilha/m0', '/trilha/m1', '/trilha/n5-complement', '/kana', '/progresso', '/revisao', `/licao/${lesson.id}`]) {
    await page.goto(path);
    await expect(page.locator('main h1').first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `horizontal scroll on ${path}`).toBeLessThanOrEqual(0);
  }
  if (isMobile) {
    const nav = page.getByRole('navigation', { name: 'Principal' });
    await expect(nav).toBeHidden();
    await page.getByRole('button', { name: 'Abrir ou fechar menu' }).click();
    await expect(nav).toBeVisible();
    await nav.getByRole('link', { name: 'Trilha' }).click();
    await expect(page.getByRole('heading', { name: 'Trilha' })).toBeVisible();
    await expect(nav).toBeHidden();
  }
  // desktop menu keeps the screen height and stays in place while the page scrolls
  if (!isMobile) {
    await page.goto('/trilha');
    await expect(page.locator('main h1').first()).toBeVisible();
    const side = page.locator('.side');
    const vh = page.viewportSize()!.height;
    expect(Math.round((await side.boundingBox())!.height)).toBe(vh);
    await page.mouse.wheel(0, 2000);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    expect(Math.abs((await side.boundingBox())!.y)).toBeLessThan(1);
    await expect(page.getByRole('link', { name: 'Hoje' })).toBeInViewport();
  }
  // palette switch keeps working
  if (!isMobile) {
    await page.getByRole('button', { name: 'Cores Sakura' }).click();
    await expect(page.locator('.app')).toHaveClass(/p-sakura/);
  }
});
