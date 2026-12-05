import { Global, Module } from '@nestjs/common';
import { createAnalyzer, type Analyzer } from '@michi/contract';

export const ANALYZER = Symbol('ANALYZER');
export type { Analyzer };

/** O dicionário do kuromoji é carregado uma vez, na subida da aplicação. */
@Global()
@Module({
  providers: [{ provide: ANALYZER, useFactory: () => createAnalyzer() }],
  exports: [ANALYZER],
})
export class AnalyzerModule {}
