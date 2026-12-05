// Cria o banco michi_test (no mesmo Postgres do docker compose) e aplica as migrações uma vez.
import { Client } from 'pg';
import { runMigrations } from '../../src/db/migrate';
import { TEST_DATABASE_URL } from './env';

export default async function setup() {
  const admin = new Client({ connectionString: TEST_DATABASE_URL.replace(/\/michi_test$/, '/michi') });
  await admin.connect();
  const { rowCount } = await admin.query("select 1 from pg_database where datname = 'michi_test'");
  if (!rowCount) await admin.query('create database michi_test');
  await admin.end();
  await runMigrations(TEST_DATABASE_URL);
}
