// Roda antes de cada arquivo de teste: a API e o importador passam a usar o banco de teste.
import { TEST_DATABASE_URL } from './env';

process.env.DATABASE_URL = TEST_DATABASE_URL;
process.env.APP_ENV = 'PRIVATE_PROTOTYPE';
process.env.TUTOR_PROVIDERS = '';
