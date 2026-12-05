import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { ContractErrorFilter } from './common/http';
import { DbModule } from './db/db.module';
import { AnalyzerModule } from './modules/analyzer/analyzer.module';
import { AuthController } from './modules/auth/auth.controller';
import { AuthGuard } from './modules/auth/auth.guard';
import { AuthService } from './modules/auth/auth.service';
import { ContentService } from './modules/content/content.service';
import { HealthController } from './modules/health/health.controller';
import { MediaController } from './modules/media/media.controller';
import { AttemptsService } from './modules/study/attempts.service';
import { ExamsService } from './modules/study/exams.service';
import { SrsService } from './modules/study/srs.service';
import { StudyController } from './modules/study/study.controller';
import { StudyService } from './modules/study/study.service';
import { providersFromEnv } from './modules/tutor/providers';
import { TutorController } from './modules/tutor/tutor.controller';
import { TUTOR_PROVIDERS, TutorService } from './modules/tutor/tutor.service';

@Module({
  imports: [DbModule, AnalyzerModule],
  controllers: [HealthController, AuthController, StudyController, MediaController, TutorController],
  providers: [
    AuthService, ContentService, SrsService, StudyService, AttemptsService, ExamsService, TutorService,
    { provide: TUTOR_PROVIDERS, useFactory: providersFromEnv },
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_FILTER, useClass: ContractErrorFilter },
  ],
})
export class AppModule {}
