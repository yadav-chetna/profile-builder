import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    // Playwright's tests in e2e/ end in .spec.ts and run separately.
    include: ["**/*.test.ts"],
  },
});
