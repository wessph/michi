import { Body, Controller, Get, HttpCode, Post, Req } from '@nestjs/common';
import type { AuthedRequest } from '../../common/http';
import { TutorService, type AskBody } from './tutor.service';

@Controller('v1/tutor')
export class TutorController {
  constructor(private readonly tutor: TutorService) {}

  @Get('status') status() { return this.tutor.status(); }
  @Get('history') history(@Req() r: AuthedRequest) { return this.tutor.history(r.user.id); }
  @Post('ask') @HttpCode(200) ask(@Req() r: AuthedRequest, @Body() b: AskBody) { return this.tutor.ask(r.user.id, b); }
}
