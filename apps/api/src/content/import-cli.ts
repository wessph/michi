// pnpm content:import — importa content/ para o banco. Uso: node dist/content/import-cli.js [pasta]
import '../config/load-env';
import { drizzle } from 'drizzle-orm/node-postgres';
import { resolve } from 'node:path';
import { Pool } from 'pg';
import { loadConfig } from '../config/env';
import * as schema from '../db/schema';
import { ImportError, importContent } from './importer';

export const DEFAULT_CONTENT_DIR = process.env.CONTENT_DIR ?? resolve(__dirname, '..', '..', '..', '..', 'content');

async function main() {
  const dir = resolve(process.argv[2] ?? DEFAULT_CONTENT_DIR);
  const pool = new Pool({ connectionString: loadConfig().databaseUrl });
  try {
    const r = await importContent(drizzle(pool, { schema }), dir);
    console.log(`Conteúdo importado de ${dir}`);
    console.log(`  arquivos: ${r.files}`);
    console.log(`  fontes: ${r.sources.created} novas, ${r.sources.updated} atualizadas, ${r.sources.unchanged} iguais`);
    console.log(`  itens: ${r.items.created} novos, ${r.items.updated} atualizados, ${r.items.versioned} com versão nova, ${r.items.unchanged} iguais`);
  } catch (e) {
    console.error(e instanceof ImportError ? e.message : e);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
void main();
