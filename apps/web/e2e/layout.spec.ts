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
  // palette switch keeps working
  if (!isMobile) {
    await page.getByRole('button', { name: 'Cores Sakura' }).click();
    await expect(page.locator('.app')).toHaveClass(/p-sakura/);
  }
});
