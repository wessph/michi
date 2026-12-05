// pnpm user:create <email> — password from MICHI_PASSWORD or typed (hidden is not available; use the env var in scripts).
import '../../config/load-env';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { createInterface } from 'node:readline/promises';
import { loadConfig } from '../../config/env';
import * as schema from '../../db/schema';
import { AuthService } from './auth.service';

async function main() {
  const email = process.argv[2];
  if (!email) throw new Error('Uso: create-user <email>');
  let pw = process.env.MICHI_PASSWORD;
  if (!pw) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    pw = await rl.question('Senha (mínimo 8 caracteres): ');
    rl.close();
  }
  const pool = new Pool({ connectionString: loadConfig().databaseUrl });
  try {
    const u = await new AuthService(drizzle(pool, { schema }) as never).createUser(email, pw);
    console.log(`Conta criada: ${u.email}`);
  } finally {
    await pool.end();
  }
}
main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
