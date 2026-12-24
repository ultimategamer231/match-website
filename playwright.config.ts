import { defineConfig, devices } from "@playwright/test";

const PORT = 3200;
/** A second copy of the site whose form delivery always fails, to test the error message. */
export const FAIL_PORT = 3201;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  webServer: [
    {
      command: `npx next start -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: false,
      timeout: 60_000,
      env: { FORM_RATE_LIMIT: "1000" },
    },
    {
      command: `npx next start -p ${FAIL_PORT}`,
      url: `http://localhost:${FAIL_PORT}`,
      reuseExistingServer: false,
      timeout: 60_000,
      env: { FORM_DELIVERY: "fail", FORM_RATE_LIMIT: "1000" },
    },
  ],
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
