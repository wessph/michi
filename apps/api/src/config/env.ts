// Leitura e validação mínima do .env. Falha cedo se algo obrigatório faltar.
import type { PublicationEnvironment } from '@michi/contract';

const ENVS: PublicationEnvironment[] = ['PRIVATE_PROTOTYPE', 'EDUCATIONAL_INTERNAL', 'PUBLIC_DISTRIBUTION'];

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  return v;
}

export interface AppConfig {
  port: number;
  databaseUrl: string;
  appEnv: PublicationEnvironment;
}

export function loadConfig(): AppConfig {
  const appEnv = (process.env.APP_ENV ?? 'PRIVATE_PROTOTYPE') as PublicationEnvironment;
  if (!ENVS.includes(appEnv)) throw new Error(`APP_ENV inválido: ${appEnv}`);
  return { port: Number(process.env.PORT ?? 3100), databaseUrl: required('DATABASE_URL'), appEnv };
}
