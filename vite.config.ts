import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [react()],
    // Three.js is reached only through a dynamic import in HeroCanvas, so Rollup
    // already emits it as a separate chunk that never blocks first paint.
    build: {
      target: 'es2020',
      cssTarget: 'chrome100',
    },
  }
})
