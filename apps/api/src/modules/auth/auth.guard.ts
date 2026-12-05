import { CanActivate, ExecutionContext, Injectable, SetMetadata, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { parseCookies } from '../../common/http';
import { AuthService, SESSION_COOKIE } from './auth.service';

export const IS_PUBLIC = 'michi:public';
export const Public = () => SetMetadata(IS_PUBLIC, true);

/** Global guard: every route needs a session cookie unless marked @Public(). */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService, private readonly reflector: Reflector) {}

  async canActivate(ctx: ExecutionContext) {
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [ctx.getHandler(), ctx.getClass()])) return true;
    const req = ctx.switchToHttp().getRequest<Request & { user?: unknown }>();
    const user = await this.auth.userForToken(parseCookies(req.headers.cookie)[SESSION_COOKIE]);
    if (!user) throw new UnauthorizedException({ code: 'NOT_AUTHENTICATED', message: 'Entre na sua conta.' });
    req.user = user;
    return true;
  }
}
