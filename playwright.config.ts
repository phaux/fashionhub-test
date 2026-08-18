import { defineConfig, devices } from "@playwright/test";
import { loadEnvFile } from "node:process";

try {
  loadEnvFile();
} catch {
  // .env file not found, continuing with default values
}

const envMap: Record<string, string> = {
  local: "http://127.0.0.1:4000/fashionhub/",
  staging: "https://staging-env/fashionhub/",
  production: "https://pocketaces2.github.io/fashionhub/",
};

const envName = process.env.FHUB_ENV?.toLowerCase() ?? "production";

const baseURL =
  process.env.FHUB_BASE_URL ?? envMap[envName] ?? envMap.production;

export default defineConfig({
  testDir: "./tests",
  timeout: 5_000,
  retries: 2,
  use: { baseURL },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  ],
});
