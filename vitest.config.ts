import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // 컨테이너 환경에서 localhost DNS 가 없을 때도 127.0.0.1 로 동작하게 한다.
  server: { host: '127.0.0.1' },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
