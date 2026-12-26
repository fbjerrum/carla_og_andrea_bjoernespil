import { defineConfig } from '@playwright/test'

const url = 'http://127.0.0.1:4173/carla_og_andrea_bjoernespil/'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  use: { baseURL: url },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --base /carla_og_andrea_bjoernespil/',
    url,
  },
})
