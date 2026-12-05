// Fresh michi_e2e database before the API starts: drop/create through the compose db container,
// migrate, import content, create the account.
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const psql = (sql) => execFileSync('docker', ['compose', 'exec', '-T', 'db', 'psql', '-U', 'michi', '-d', 'michi', '-c', sql], { cwd: root, stdio: 'pipe' });
psql('drop database if exists michi_e2e with (force)');
psql('create database michi_e2e');
const env = { ...process.env, DATABASE_URL: 'postgres://michi:michi_dev@127.0.0.1:5434/michi_e2e', CONTENT_DIR: join(root, 'content'), MICHI_PASSWORD: 'senha-e2e-123' };
const api = join(root, 'apps/api');
for (const args of [['dist/db/migrate.js'], ['dist/content/import-cli.js'], ['dist/modules/auth/create-user.js', 'aluna@example.com']]) {
  execFileSync('node', args, { cwd: api, env, stdio: 'pipe' });
}
console.log('michi_e2e pronto');
