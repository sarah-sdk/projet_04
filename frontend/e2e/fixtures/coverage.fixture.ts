import { test as base, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    await use(page);

    const coverage = await page
      .evaluate(() => (window as any).__coverage__ ?? null)
      .catch(() => null);

    if (coverage) {
      const file = testInfo.outputPath("coverage.json");

      mkdirSync(dirname(file), { recursive: true });

      writeFileSync(file, JSON.stringify(coverage));
    }
  },
});

export { expect };
