import { defineConfig } from "@playwright/test"
const baseURL = "http://127.0.0.1:3432"
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 3,
  timeout: 60000,
  expect: { timeout: 10000 },
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure", viewport: { width: 1440, height: 900 } },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3432",
    url: baseURL,
    timeout: 90000,
    reuseExistingServer: false,
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", testMatch: /browsers\.spec\.ts/, use: { browserName: "firefox" } },
    { name: "webkit", testMatch: /browsers\.spec\.ts/, use: { browserName: "webkit" } },
  ],
})
