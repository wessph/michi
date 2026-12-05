// Aplica as migrações geradas pelo drizzle-kit (pasta drizzle/). Uso: pnpm db:migrate (depois do build).
import '../config/load-env';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { join } from 'node:path';
import { Pool } from 'pg';
import { loadConfig } from '../config/env';

export async function runMigrations(databaseUrl = loadConfig().databaseUrl) {
  const pool = new Pool({ connectionString: databaseUrl });
  try {
    await migrate(drizzle(pool), { migrationsFolder: join(__dirname, '..', '..', 'drizzle') });
  } finally {
    await pool.end();
  }
}

if (typeof require !== "undefined" && require.main === module) {
  runMigrations().then(
    () => console.log('Migrações aplicadas.'),
    (e) => {
      console.error(e);
      process.exit(1);
    },
  );
}
