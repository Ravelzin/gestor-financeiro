import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 12001,
    allowedHosts: [
      'work-2-phiihgqezwghabca.prod-runtime.all-hands.dev',
      'localhost',
      '.all-hands.dev'
    ],
    cors: true,
    hmr: {
      host: 'work-2-phiihgqezwghabca.prod-runtime.all-hands.dev'
    }
  }
});
