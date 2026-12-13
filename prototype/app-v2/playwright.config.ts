import { defineConfig } from "@playwright/test";
const hostedURL = process.env.PLAYWRIGHT_BASE_URL;
export default defineConfig({
  testDir: "./tests/browser",
  workers: 1,
  timeout: 90000,
  use: {
    baseURL: hostedURL || "http://127.0.0.1:3200",
    headless: true,
    channel: "msedge",
    viewport: { width: 390, height: 844 },
  },
  reporter: "list",
  webServer: hostedURL ? undefined : {
    command:
      "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3200",
    url: "http://127.0.0.1:3200",
    reuseExistingServer: true,
    timeout: 120000,
  },
});
