import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 300000,
  fullyParallel : true,
  reporter: 'html',
   retries: 2,
  use: {
    channel: 'chrome',
    headless: false,

    viewport: { width: 1280, height: 720 },
    launchOptions: {
      slowMo: 100,
    },
  },
});
