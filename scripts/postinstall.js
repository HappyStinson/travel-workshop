// Downloads the browser that Playwright uses for tests.
// Skipped on Netlify's build servers and in CI, which don't run the tests.
import { execSync } from 'node:child_process';

if (!process.env.NETLIFY && !process.env.CI) {
  execSync('bunx playwright install chromium', { stdio: 'inherit' });
}
