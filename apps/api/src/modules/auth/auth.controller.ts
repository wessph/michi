import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { parseCookies, requireString, type AuthedRequest } from '../../common/http';
import { Public } from './auth.guard';
import { AuthService, SESSION_COOKIE } from './auth.service';

@Controller('v1')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('auth/login')
  @HttpCode(200)
  async login(@Body() body: { email?: unknown; password?: unknown }, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const r = await this.auth.login(requireString(body?.email, 'email', 200), requireString(body?.password, 'password', 200), req.ip ?? 'local');
    res.setHeader('Set-Cookie', this.auth.cookie(r.token, r.expiresAt));
    return { user: r.user };
  }

  @Post('auth/logout')
  @HttpCode(200)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(parseCookies(req.headers.cookie)[SESSION_COOKIE]);
    res.setHeader('Set-Cookie', this.auth.clearCookie());
    return { ok: true };
  }

  @Get('me')
  me(@Req() req: AuthedRequest) {
    return { user: req.user };
  }
}
