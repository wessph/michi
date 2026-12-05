import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

// SWC para os decorators e metadados do Nest (o esbuild padrão do Vitest não emite metadados).
// Os arquivos rodam um de cada vez porque compartilham o banco michi_test.
export default defineConfig({
  plugins: [swc.vite({ module: { type: 'es6' } })],
  test: {
    include: ['test/**/*.test.ts'],
    globalSetup: ['test/support/global-setup.ts'],
    setupFiles: ['test/support/setup-env.ts'],
    fileParallelism: false,
    testTimeout: 30000,
    hookTimeout: 240000, // importing the whole content (about 10 000 items) takes over a minute
  },
});
