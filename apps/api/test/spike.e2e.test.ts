// Etapa 0: a API sobe com banco e kuromoji e corrige pelo contrato. Precisa do Postgres do docker compose.
import 'reflect-metadata';
import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module';



describe('esqueleto da API', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const mod = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = mod.createNestApplication();
    await app.init();
  });
  afterAll(async () => app?.close());

  it('health mostra banco, analisador e contrato', async () => {
    const r = await request(app.getHttpServer()).get('/v1/health').expect(200);
    expect(r.body).toMatchObject({ status: 'ok', database: 'ok', contract_version: '1.2.1' });
    expect(r.body.analyzer_profile).toBe('kuromoji@0.1.2+mecab-ipadic-2.7.0-20070801');
  });

  it.each([
    ['わたしはがくせいです。', 'EXACT_MATCH', true],
    ['わたしは がくせい です', 'EXACT_MATCH', true],
    ['がくせいです', 'VALID_VARIANT', true],
    ['わたしががくせいです。', 'PARTICLE_ERROR', false],
  ])('corrige %s → %s', async (raw, code, ok) => {
    const r = await request(app.getHttpServer()).post('/v1/_spike/correct').send({ raw_input: raw }).expect(201);
    expect(r.body.result_code).toBe(code);
    expect(r.body.is_correct).toBe(ok);
  });

  it('variante aceita traz o feedback com a forma de referência', async () => {
    const r = await request(app.getHttpServer()).post('/v1/_spike/correct').send({ raw_input: 'がくせいです' });
    expect(r.body.feedback_pt).toContain('Forma de referência:「わたしはがくせいです。」');
  });

  it('rejeita corpo sem texto', async () => {
    await request(app.getHttpServer()).post('/v1/_spike/correct').send({}).expect(400);
  });
});
