// Fora do Docker, lê o .env da raiz do monorepo. No container as variáveis já vêm do compose.
// Variáveis já definidas no ambiente têm prioridade.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const rootEnv = join(__dirname, '..', '..', '..', '..', '.env');
if (existsSync(rootEnv)) process.loadEnvFile(rootEnv);
