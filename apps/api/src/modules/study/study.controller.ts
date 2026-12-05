import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Put, Req } from '@nestjs/common';
import type { ExerciseDefinition } from '@michi/contract';
import type { AuthedRequest } from '../../common/http';
import { ContentService, stageOf } from '../content/content.service';
import { AttemptsService, type AttemptBody } from './attempts.service';
import { ExamsService } from './exams.service';
import { SrsService } from './srs.service';
import { StudyService } from './study.service';

const Id = (name: string) => Param(name, new ParseUUIDPipe());

@Controller('v1')
export class StudyController {
  constructor(
    private readonly study: StudyService,
    private readonly srs: SrsService,
    private readonly attempts: AttemptsService,
    private readonly exams: ExamsService,
    private readonly content: ContentService,
  ) {}

  @Get('today') today(@Req() r: AuthedRequest) { return this.study.today(r.user.id); }
  @Get('trail') trail(@Req() r: AuthedRequest) { return this.study.trail(r.user.id); }
  @Get('lessons/:id') lesson(@Req() r: AuthedRequest, @Id('id') id: string) { return this.study.lesson(r.user.id, id); }
  @Put('lessons/:id/progress') progress(@Req() r: AuthedRequest, @Id('id') id: string, @Body() b: { step?: unknown; completed?: unknown }) {
    return this.study.saveProgress(r.user.id, id, b);
  }

  /** Learner view of an exercise (no answers). Exam questions are only served inside an exam attempt. */
  @Get('exercises/:id') exercise(@Id('id') id: string) {
    const ex = this.content.get<ExerciseDefinition>(id, 'EXERCISE');
    if (stageOf(ex.canonical_key) === 'prova') return { ...this.content.exerciseDTO(ex), exam_only: true };
    return this.content.exerciseDTO(ex);
  }
  @Post('exercises/:id/hints') @HttpCode(200) hint(@Req() r: AuthedRequest, @Id('id') id: string, @Body() b: { exercise_session_id?: unknown; hint_index?: unknown }) {
    return this.attempts.openHint(r.user.id, id, b);
  }
  @Post('attempts') @HttpCode(200) attempt(@Req() r: AuthedRequest, @Body() b: AttemptBody) { return this.attempts.submit(r.user.id, b); }
  @Post('attempts/:id/flags') flag(@Req() r: AuthedRequest, @Id('id') id: string, @Body() b: { kind?: unknown; note?: unknown }) {
    return this.attempts.flag(r.user.id, id, b);
  }

  @Get('reviews') reviews(@Req() r: AuthedRequest) { return this.srs.queue(r.user.id); }
  @Post('reviews/self') @HttpCode(200) selfReview(@Req() r: AuthedRequest, @Body() b: Record<string, unknown>) { return this.srs.selfReview(r.user.id, b); }

  @Get('practice') practice(@Req() r: AuthedRequest) { return this.study.practice(r.user.id); }
  @Get('jlpt-practice') jlpt(@Req() r: AuthedRequest) { return this.study.jlptPractice(r.user.id); }
  @Get('kanji') kanji(@Req() r: AuthedRequest) { return this.study.kanjiGroups(r.user.id); }
  @Get('kanji/groups/:id') kanjiGroup(@Req() r: AuthedRequest, @Id('id') id: string) { return this.study.kanjiGroup(r.user.id, id); }
  @Get('library') library(@Req() r: AuthedRequest) { return this.study.library(r.user.id); }

  @Put('settings/goal') goal(@Req() r: AuthedRequest, @Body() b: { daily_goal_minutes?: unknown }) { return this.study.setGoal(r.user.id, b); }
  @Get('progress') progressView(@Req() r: AuthedRequest) { return this.study.progress(r.user.id); }
  @Get('review-queue') reviewQueue(@Req() r: AuthedRequest) { return this.study.reviewQueue(r.user.id); }
  @Get('export') export(@Req() r: AuthedRequest) { return this.study.export(r.user.id); }

  @Get('exams/:id') exam(@Id('id') id: string) { return this.exams.overview(id); }
  @Post('exams/:id/start') @HttpCode(200) startExam(@Req() r: AuthedRequest, @Id('id') id: string) { return this.exams.start(r.user.id, id); }
  @Get('exam-attempts/:id') examAttempt(@Req() r: AuthedRequest, @Id('id') id: string) { return this.exams.view(r.user.id, id); }
  @Post('exam-attempts/:id/submit') @HttpCode(200) submitExam(@Req() r: AuthedRequest, @Id('id') id: string) { return this.exams.submit(r.user.id, id); }

  /** Rereads content from the database after `pnpm content:import`. */
  @Post('content/reload') @HttpCode(200) reload() { return this.content.reload(); }
}
