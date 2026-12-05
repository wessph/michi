import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import './config/load-env';
import { loadConfig } from './config/env';

async function bootstrap() {
  const config = loadConfig();
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { logger: ['error', 'warn', 'log'] });
  // Behind Caddy (prod) the client IP comes in X-Forwarded-For; trust only local/private proxies,
  // so the login rate limit counts per client and not per proxy.
  app.set('trust proxy', 'loopback, uniquelocal');
  app.enableShutdownHooks();
  // No desenvolvimento o Vite chama a API por proxy; CORS só para o endereço local do Vite.
  app.enableCors({ origin: ['http://localhost:5173'], credentials: true });
  await app.listen(config.port, '0.0.0.0');
  console.log(`Michi API em http://localhost:${config.port} (APP_ENV=${config.appEnv})`);
}
void bootstrap();
