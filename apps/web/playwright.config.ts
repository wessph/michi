// End-to-end: a separate database (michi_e2e), the API on 3101 and Vite on 5174, so dev data is never touched.
import { defineConfig, devices } from '@playwright/test';

const DB = 'postgres://michi:michi_dev@127.0.0.1:5434/michi_e2e';

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:5174', locale: 'pt-BR', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] }, testMatch: /(layout|screens)\.spec/ },
  ],
  webServer: [
    {
      command: 'node e2e/prepare-db.mjs && node ../api/dist/main.js',
      url: 'http://localhost:3101/v1/health',
      env: { DATABASE_URL: DB, PORT: '3101', APP_ENV: 'PRIVATE_PROTOTYPE', CONTENT_DIR: '../../content', TUTOR_PROVIDERS: '' },
      reuseExistingServer: false,
      timeout: 240_000,
    },
    { command: 'npx vite', url: 'http://localhost:5174', env: { WEB_PORT: '5174', MICHI_API: 'http://localhost:3101' }, reuseExistingServer: false },
  ],
});
