// Screenshots of every screen for side-by-side comparison with the approved design. Runs only with SCREENS=<dir>.
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { E2E_USER } from './user';

const DIR = process.env.SCREENS;
const read = (f: string) => JSON.parse(readFileSync(join(import.meta.dirname, '../../../content', f), 'utf8')) as any[];

test.skip(!DIR, 'set SCREENS=<dir> to take screenshots');

test('screens', async ({ page, isMobile }) => {
  test.setTimeout(240_000);
  const lessonM1 = read('mvp/lessons.json').find((l) => l.canonical_key === 'lesson-m1-01');
  const lessonM0 = read('m0-kana/lessons.json')[0];
  await page.goto('/');
  await page.getByLabel('E-mail').fill(E2E_USER.email);
  await page.getByLabel('Senha').fill(E2E_USER.password);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.locator('main#conteudo')).toBeVisible();
  // Some progress so screens show real states: the first two kana lessons done.
  for (const l of read('m0-kana/lessons.json').slice(0, 2)) await page.request.put(`/v1/lessons/${l.id}/progress`, { data: { step: 8, completed: true } });
  // The e2e API runs without LLM providers; show the tutor layout as when it is on.
  await page.route('**/v1/tutor/status', (r) => r.fulfill({ json: { enabled: true } }));
  const pals = (process.env.SCREENS_PALS ?? 'sumi').split(',');
  const routes: [string, string][] = (process.env.SCREENS_ROUTES?.split(',').map((r) => [r.replaceAll('/', '_').replace(/^_$/, 'hoje'), r] as [string, string])) ?? [
    ['hoje', '/'], ['trilha', '/trilha'], ['m0', '/trilha/m0'], ['m1', '/trilha/m1'], ['m3', '/trilha/m3'], ['n5c', '/trilha/n5-complement'],
    ['licao-m1', `/licao/${lessonM1.id}`], ['licao-m0', `/licao/${lessonM0.id}`],
    ['exercicios', '/exercicios'], ['kana', '/kana'], ['kanji', '/kanji'], ['revisao', '/revisao'], ['provas', '/provas'], ['treino', '/treino-jlpt'],
    ['pratica', '/pratica'], ['tutor', '/tutor'], ['biblioteca', '/biblioteca'], ['progresso', '/progresso'],
  ];
  for (const pal of pals) {
    await page.evaluate((p) => localStorage.setItem('michi-pal-v2', p), pal);
    for (const [name, path] of routes) {
      await page.goto(path);
      await expect(page.locator('main h1').first()).toBeVisible();
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `horizontal scroll on ${path}`).toBeLessThanOrEqual(0);
      await page.screenshot({ path: join(DIR!, `${name}-${pal}-${isMobile ? 'phone' : 'desk'}.png`), fullPage: true });
    }
  }
});
