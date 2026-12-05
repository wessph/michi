import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module';
import { AnalyzerModule } from './modules/analyzer/analyzer.module';
import { HealthController } from './modules/health/health.controller';
import { SpikeController } from './modules/spike/spike.controller';

@Module({
  imports: [DbModule, AnalyzerModule],
  controllers: [HealthController, SpikeController],
})
export class AppModule {}
