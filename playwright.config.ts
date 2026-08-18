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

const envName = process.env.FHUB_ENV?.toLowerCase();

if (envName == null || !Object.hasOwn(envMap, envName)) {
  throw new Error(`Invalid FHUB_ENV: ${JSON.stringify(envName ?? null)}`);
}

export default defineConfig({
  testDir: "./tests",
  timeout: 5_000,
  retries: 2,
  use: {
    baseURL: envMap[envName],
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
  ],
});
