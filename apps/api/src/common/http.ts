// Small HTTP helpers shared by the controllers.
import { ArgumentsHost, BadRequestException, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import type { Request, Response } from 'express';
import { CorrectionGateError, SrsRuleError, validate, type SchemaType } from '@michi/contract';

export function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of (header ?? '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

/** Validates a body against a contract schema; 400 with the first errors otherwise. */
export function contractBody<T>(type: SchemaType, body: unknown): T {
  const r = validate(type, body);
  if (!r.valid) {
    throw new BadRequestException({ code: 'INVALID_BODY', schema: type, errors: r.errors.slice(0, 5).map((e) => `${e.instancePath || '/'} ${e.message}`) });
  }
  return body as T;
}

export function requireString(v: unknown, name: string, max = 500): string {
  if (typeof v !== 'string' || !v.trim() || v.length > max) throw new BadRequestException({ code: 'INVALID_BODY', errors: [`${name} inválido`] });
  return v;
}

/** Contract rule errors become 422 with their code. */
@Catch(CorrectionGateError, SrsRuleError)
export class ContractErrorFilter implements ExceptionFilter {
  catch(e: CorrectionGateError | SrsRuleError, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();
    res.status(HttpStatus.UNPROCESSABLE_ENTITY).json({ statusCode: 422, code: e.code, message: e.message });
  }
}

export type AuthedRequest = Request & { user: { id: string; email: string } };

/** "YYYY-MM-DD" in the learner's time zone (Brasília). */
export function localDate(d = new Date(), tz = process.env.APP_TZ ?? 'America/Sao_Paulo'): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
