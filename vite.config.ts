import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    // In local dev, forward /photos requests to the live server (set PHOTOS_ORIGIN in .env.local).
    server: env.PHOTOS_ORIGIN
      ? { proxy: { '/photos': { target: env.PHOTOS_ORIGIN, changeOrigin: true } } }
      : undefined,
  };
});
