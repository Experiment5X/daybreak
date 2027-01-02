import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  // CI draws the map without a GPU, which is several times slower.
  timeout: process.env.CI ? 90_000 : 30_000,
  expect: { timeout: process.env.CI ? 20_000 : 5_000 },
  use: {
    baseURL: 'http://127.0.0.1:3160',
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      // Draw the map on the GPU where one is sure to exist.
      args: process.platform === 'darwin' ? ['--use-angle=metal'] : [],
    },
  },
  webServer: {
    command: 'bun run start --hostname 127.0.0.1 --port 3160',
    url: 'http://127.0.0.1:3160',
  },
  projects: [
    { name: 'desktop' },
    {
      name: 'mobile',
      use: {
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
})
