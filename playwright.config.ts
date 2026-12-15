import { defineConfig, devices } from "@playwright/test";

// Not 3000: that port belongs to the dev server.
const E2E_PORT = 3100;
const BASE_URL = `http://localhost:${E2E_PORT}`;
const MS_PER_SECOND = 1000;
const TEST_TIMEOUT_MS = 30 * MS_PER_SECOND;
const EXPECT_TIMEOUT_MS = 10 * MS_PER_SECOND;
const SERVER_START_TIMEOUT_MS = 60 * MS_PER_SECOND;
const CI_RETRIES = 2;

export default defineConfig({
  testDir: "./e2e",
  timeout: TEST_TIMEOUT_MS,
  expect: { timeout: EXPECT_TIMEOUT_MS },
  fullyParallel: true,
  retries: CI_RETRIES,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm exec next start --port ${E2E_PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: SERVER_START_TIMEOUT_MS,
  },
});
