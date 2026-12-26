import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    baseURL: 'https://razminator-travel.netlify.app',
    browserName: 'chromium',
  },
});
