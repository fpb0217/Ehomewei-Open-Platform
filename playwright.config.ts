import { defineConfig } from '@playwright/test'
const original = process.env.ORIGINAL === '1'
const port = original ? 4176 : 4173
const url = 'http://127.0.0.1:' + port
export default defineConfig({
  testDir: 'tests/e2e',
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: url,
    video: original || process.env.RECORD ? 'on' : 'retain-on-failure',
    viewport: { width: 1440, height: 900 },
  },
  outputDir: original ? 'artifacts/original-interactions' : 'test-results',
  webServer: { command: original ? 'node tools/baseline.mjs' : 'pnpm preview', url },
  projects: [
    { name: 'chromium', use: { channel: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
    ...(process.platform === 'win32' ? [{ name: 'edge', use: { channel: 'msedge' } }] : []),
  ],
})
