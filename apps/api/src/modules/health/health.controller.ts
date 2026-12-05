import { Controller, Get, Inject } from '@nestjs/common';
import { sql } from 'drizzle-orm';
import { CONTRACT_VERSION } from '@michi/contract';
import { loadConfig } from '../../config/env';
import { DB, type Db } from '../../db/db.module';
import { ANALYZER, type Analyzer } from '../analyzer/analyzer.module';
import { Public } from '../auth/auth.guard';

@Controller('v1/health')
export class HealthController {
  constructor(@Inject(DB) private readonly db: Db, @Inject(ANALYZER) private readonly analyzer: Analyzer) {}

  @Public()
  @Get()
  async health() {
    let database = 'ok';
    try {
      await this.db.execute(sql`select 1`);
    } catch {
      database = 'indisponível';
    }
    return {
      status: database === 'ok' ? 'ok' : 'degradado',
      database,
      analyzer_profile: this.analyzer.profile,
      contract_version: CONTRACT_VERSION,
      app_env: loadConfig().appEnv,
      memory_mb: Math.round(process.memoryUsage().rss / 1048576),
    };
  }
}
