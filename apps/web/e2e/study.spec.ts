// Kana lesson → exercises → correction → review → mini exam, through the real UI, API and corrector.
import { expect, test, type Page } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { E2E_USER } from './user';

const ROOT = join(import.meta.dirname, '../../..');
const read = (f: string) => JSON.parse(readFileSync(join(ROOT, 'content', f), 'utf8')) as any[];
const EXERCISES = new Map([...read('m0-kana/exercises.json'), ...read('mvp/exercises.json')].map((e) => [e.id, e]));
const psql = (sql: string) => execFileSync('docker', ['compose', 'exec', '-T', 'db', 'psql', '-U', 'michi', '-d', 'michi_e2e', '-c', sql], { cwd: ROOT, stdio: 'pipe' });

async function login(page: Page) {
  await page.goto('/');
  await page.getByLabel('E-mail').fill(E2E_USER.email);
  await page.getByLabel('Senha').fill(E2E_USER.password);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByRole('heading', { name: 'Seu plano de hoje' })).toBeVisible();
}

/** Answers the exercise on screen with the content's own answer key (or a wrong answer). */
async function answer(page: Page, id: string, correct = true) {
  const ex = EXERCISES.get(id)!;
  const card = page.getByRole('region', { name: 'Exercício' });
  if (ex.input_modes.includes('IME_JAPANESE') || ex.input_modes.includes('TEXT_LATIN_ALLOWED')) {
    await card.getByLabel('Sua resposta').fill(correct ? ex.canonical_answer : 'ぬ');
    await card.getByLabel('Sua resposta').press('Enter');
  } else if (ex.options) {
    const opt = ex.options.find((o: any) => o.is_correct === correct)!;
    await card.getByRole('button', { name: opt.text, exact: true }).click();
  } else {
    const order: string[] = correct ? ex.order_tokens : [...ex.order_tokens].reverse();
    for (const t of order) await card.getByRole('button', { name: t, exact: true }).and(page.locator(':enabled')).first().click();
    await card.getByRole('button', { name: 'Verificar' }).click();
  }
}

/** Records the id of every exercise the screen loads. */
function trackExercises(page: Page) {
  const ids: string[] = [];
  page.on('response', (r) => {
    const m = r.url().match(/\/v1\/exercises\/([0-9a-f-]{36})$/);
    if (m && r.request().method() === 'GET') ids.push(m[1]!);
  });
  return ids;
}

test.describe.configure({ mode: 'serial' });

test('wrong password shows an error', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('E-mail').fill(E2E_USER.email);
  await page.getByLabel('Senha').fill('senha-errada');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.getByRole('alert')).toHaveText('E-mail ou senha incorretos.');
});

test('kana lesson: 9 steps, every exercise corrected, lesson completed', async ({ page }) => {
  test.setTimeout(240_000);
  const ids = trackExercises(page);
  await login(page);
  await page.getByRole('link', { name: /^Lição nova:/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hiragana');
  await expect(page.getByRole('navigation', { name: 'Passos da lição' }).getByRole('button')).toHaveCount(9);

  const START = /^(Começar os guiados|Começar os exercícios|Começar a produção|Fazer o mini-teste)$/;
  let answered = 0;
  for (let guard = 0; guard < 2000; guard++) {
    const card = page.getByRole('region', { name: 'Exercício' });
    const start = page.getByRole('button', { name: START });
    if (await card.isVisible()) {
      await expect.poll(() => ids.length).toBeGreaterThan(answered);
      const id = ids[ids.length - 1]!;
      const wrong = answered === 1; // one deliberate mistake
      await answer(page, id, !wrong);
      const status = card.getByRole('status');
      await expect(status).toBeVisible();
      if (wrong) {
        await expect(status).toContainText('✗');
        await expect(status.getByRole('button', { name: 'Minha resposta também está certa' })).toBeVisible();
      } else await expect(status).toContainText('✓');
      answered++;
      await status.getByRole('button', { name: /^(Próxima|Terminar)$/ }).click();
      await expect(card.or(page.getByText(/Você terminou os/)).first()).toBeVisible();
      continue;
    }
    if (await start.isVisible()) {
      await start.click();
      await expect(card).toBeVisible();
      continue;
    }
    const finish = page.getByRole('button', { name: 'Concluir lição' });
    if (await finish.isVisible()) { await finish.click(); break; }
    const steps = page.getByRole('navigation', { name: 'Passos da lição' });
    const before = await steps.locator('[aria-current="step"]').textContent();
    await page.getByRole('button', { name: 'Próximo passo' }).click();
    await expect(steps.locator('[aria-current="step"]')).not.toHaveText(before!);
  }
  await expect(page.getByText(/lição concluída/)).toBeVisible();
  await expect(page.getByText(/itens entraram na sua revisão/)).toBeVisible();
  expect(answered).toBeGreaterThan(5);
});

test('Japanese field: Enter while composing does not submit', async ({ page }) => {
  const ids = trackExercises(page);
  await login(page);
  // An IME exercise from the first kana lesson (word reading).
  const lesson = read('m0-kana/lessons.json')[0];
  const imeId = lesson.exercise_ids.find((id: string) => EXERCISES.get(id).input_modes.includes('IME_JAPANESE'));
  test.skip(!imeId, 'no IME exercise in the first lesson');
  const ex = EXERCISES.get(imeId)!;
  await page.goto(`/licao/${lesson.id}`);
  ids.length = 0; // Today's warm-up exercise is not part of the lesson
  // jump to the step that holds this exercise
  const stage = ex.canonical_key.match(/-(guiado|livre|producao|avaliacao)-/)[1];
  await page.getByRole('navigation', { name: 'Passos da lição' }).getByRole('button', { name: new RegExp(`^${['guiado', 'livre', 'producao', 'avaliacao'].indexOf(stage) + 6}\\.`) }).click();
  await page.getByRole('button', { name: /^(Começar os guiados|Começar os exercícios|Começar a produção|Fazer o mini-teste)$/ }).click();
  const field = page.getByLabel('Sua resposta');
  for (let seen = 0, i = 0; i < 40; i++) {
    await expect.poll(() => ids.length).toBeGreaterThan(seen);
    seen = ids.length;
    if (ids.at(-1) === imeId) break;
    await answer(page, ids.at(-1)!, true);
    await page.getByRole('button', { name: /^(Próxima|Terminar)$/ }).click();
  }
  await field.focus();
  await field.dispatchEvent('compositionstart', { data: '' });
  await field.fill(ex.canonical_answer.slice(0, 1));
  await field.press('Enter'); // confirming a candidate: must not submit
  await expect(page.getByRole('region', { name: 'Exercício' }).getByRole('status')).toHaveCount(0);
  await field.dispatchEvent('compositionend', { data: ex.canonical_answer.slice(0, 1) });
  await field.fill(ex.canonical_answer);
  await field.press('Enter');
  await expect(page.getByRole('region', { name: 'Exercício' }).getByRole('status')).toContainText('✓');
});

test('review: due cards can be studied', async ({ page }) => {
  psql("update srs_cards set due_at = now() - interval '1 minute'");
  const ids = trackExercises(page);
  await login(page);
  await page.getByRole('link', { name: 'Revisão' }).click();
  await expect(page.getByText(/restantes/)).toBeVisible();
  const card = page.getByRole('region', { name: 'Exercício' });
  if (await card.isVisible()) {
    await expect.poll(() => ids.length).toBeGreaterThan(0);
    await answer(page, ids.at(-1)!, true);
    await expect(card.getByRole('status')).toContainText('✓');
    await card.getByRole('button', { name: 'Próximo' }).click();
  } else {
    await page.getByRole('button', { name: 'Mostrar resposta' }).click();
    await page.getByRole('button', { name: 'Bom' }).click();
  }
});

test('mini exam: timer, answers saved, result per section with answer key', async ({ page }) => {
  // Unlock: all lessons done and the katakana exam passed.
  for (const l of [...read('m0-kana/lessons.json'), ...read('mvp/lessons.json')]) {
    psql(`insert into lesson_progress (user_id, lesson_id, current_step, completed_at) select id, '${l.id}', 8, now() from users on conflict do nothing`);
  }
  const kata = read('m0-kana/exams.json').find((e) => e.canonical_key === 'exam-m0-katakana');
  psql(`insert into exam_attempts (user_id, exam_id, exam_version, deadline_at, submitted_at, result) select id, '${kata.id}', 1, now(), now(), '{"passed_internal": true, "overall_internal_percent": 1}' from users`);
  const mini = read('mvp/exams.json')[0];

  await login(page);
  await page.getByRole('link', { name: 'Trilha' }).click();
  await page.getByRole('link', { name: /Completar o N5/ }).click();
  await page.locator('.passo', { hasText: 'Miniprova' }).getByRole('link', { name: 'Abrir prova' }).click();
  const started = page.waitForResponse((r) => r.url().endsWith('/start'));
  await page.getByRole('button', { name: 'Começar a prova' }).click();
  await (await started).json();
  await expect(page.getByRole('timer')).toBeVisible();

  const first = mini.sections[0].exercise_ids[0];
  await answer(page, first, true);
  await expect(page.getByText('Resposta salva')).toBeVisible();
  await expect(page.getByText('Resposta de referência')).toHaveCount(0); // no correction during the exam
  await page.getByRole('button', { name: 'Entregar agora' }).click();
  const result = page.getByRole('status').first();
  await expect(result).toContainText('Ainda não');
  await expect(page.getByRole('heading', { name: 'Gabarito comentado' })).toBeVisible();
  await expect(page.getByText('(em branco)').first()).toBeVisible();
});

test('tutor off: clear message, the rest of the app works', async ({ page }) => {
  await login(page);
  await page.getByRole('link', { name: 'Tutor IA' }).click();
  await expect(page.getByText('O tutor está desligado nesta instalação.')).toBeVisible();
  await page.getByRole('link', { name: 'Trilha' }).click();
  await expect(page.getByRole('heading', { name: 'Trilha' })).toBeVisible();
});
