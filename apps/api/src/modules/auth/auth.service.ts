import { Inject, Injectable, OnApplicationBootstrap, UnauthorizedException, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { and, eq, gt, lt } from 'drizzle-orm';
import { createHash, randomBytes } from 'node:crypto';
import { DB, type Db } from '../../db/db.module';
import { sessions, users } from '../../db/schema';
import { hashPassword, verifyPassword } from './password';

export const SESSION_COOKIE = 'michi_session';
const SESSION_DAYS = 30;
const sha = (s: string) => createHash('sha256').update(s).digest('hex');

@Injectable()
export class AuthService implements OnApplicationBootstrap {
  private readonly log = new Logger('Auth');
  /** Failed logins per key (ip), for a simple limit: 5 failures in 10 minutes. */
  private failures = new Map<string, number[]>();

  constructor(@Inject(DB) private readonly db: Db) {}

  /** With no users and MICHI_ADMIN_EMAIL / MICHI_ADMIN_PASSWORD set, creates the single account. */
  async onApplicationBootstrap() {
    const email = process.env.MICHI_ADMIN_EMAIL;
    const pw = process.env.MICHI_ADMIN_PASSWORD;
    if (!email || !pw) return;
    const [any] = await this.db.select({ id: users.id }).from(users).limit(1);
    if (!any) {
      await this.createUser(email, pw);
      this.log.log('Conta inicial criada a partir das variáveis de ambiente.');
    }
  }

  async createUser(email: string, password: string) {
    if (password.length < 8) throw new Error('A senha precisa de pelo menos 8 caracteres.');
    const [u] = await this.db.insert(users).values({ email: email.toLowerCase().trim(), passwordHash: await hashPassword(password) }).returning();
    return u!;
  }

  async login(email: string, password: string, key: string) {
    const now = Date.now();
    const recent = (this.failures.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
    if (recent.length >= 5) throw new HttpException({ code: 'TOO_MANY_ATTEMPTS', message: 'Muitas tentativas. Espere alguns minutos.' }, HttpStatus.TOO_MANY_REQUESTS);
    const [u] = await this.db.select().from(users).where(eq(users.email, email.toLowerCase().trim()));
    if (!u || !(await verifyPassword(password, u.passwordHash))) {
      this.failures.set(key, [...recent, now]);
      throw new UnauthorizedException({ code: 'INVALID_LOGIN', message: 'E-mail ou senha incorretos.' });
    }
    this.failures.delete(key);
    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(now + SESSION_DAYS * 86_400_000);
    await this.db.insert(sessions).values({ tokenHash: sha(token), userId: u.id, expiresAt });
    await this.db.delete(sessions).where(and(eq(sessions.userId, u.id), lt(sessions.expiresAt, new Date())));
    return { token, expiresAt, user: { id: u.id, email: u.email } };
  }

  async userForToken(token: string | undefined) {
    if (!token) return null;
    const [row] = await this.db
      .select({ id: users.id, email: users.email })
      .from(sessions)
      .innerJoin(users, eq(users.id, sessions.userId))
      .where(and(eq(sessions.tokenHash, sha(token)), gt(sessions.expiresAt, new Date())));
    return row ?? null;
  }

  async logout(token: string | undefined) {
    if (token) await this.db.delete(sessions).where(eq(sessions.tokenHash, sha(token)));
  }

  cookie(token: string, expiresAt: Date) {
    const secure = process.env.COOKIE_SECURE === 'true' ? '; Secure' : '';
    return `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Lax; Path=/; Expires=${expiresAt.toUTCString()}${secure}`;
  }

  clearCookie() {
    return `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`;
  }
}
