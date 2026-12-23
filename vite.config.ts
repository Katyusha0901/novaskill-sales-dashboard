import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/novaskill-sales-dashboard/',
  plugins: [react()],
  test: {
    pool: 'threads',
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.ts'],
  },
})
