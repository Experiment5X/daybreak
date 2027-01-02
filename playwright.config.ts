import { defineConfig } from '@playwright/test'

const CI_TEST_TIMEOUT = 90_000
const LOCAL_TEST_TIMEOUT = 30_000
const CI_EXPECT_TIMEOUT = 20_000
const LOCAL_EXPECT_TIMEOUT = 5_000
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  // CI draws the map without a GPU, which is several times slower.
  timeout: process.env.CI ? CI_TEST_TIMEOUT : LOCAL_TEST_TIMEOUT,
  expect: {
    timeout: process.env.CI ? CI_EXPECT_TIMEOUT : LOCAL_EXPECT_TIMEOUT,
  },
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
