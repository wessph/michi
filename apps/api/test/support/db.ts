import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '../../src/db/schema';
import { TEST_DATABASE_URL } from './env';

export function testDb() {
  const pool = new Pool({ connectionString: TEST_DATABASE_URL, max: 4 });
  return { pool, db: drizzle(pool, { schema }) };
}

/** Esvazia todas as tabelas (menos o controle de migração). */
export async function truncateAll(db: ReturnType<typeof testDb>['db']) {
  await db.execute(sql`
    do $$ declare r record; begin
      for r in select tablename from pg_tables where schemaname = 'public' loop
        execute 'truncate table ' || quote_ident(r.tablename) || ' restart identity cascade';
      end loop;
    end $$;`);
}
